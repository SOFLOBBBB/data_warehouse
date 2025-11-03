"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Database, Filter, Download, RefreshCw, TrendingUp, TrendingDown } from "lucide-react"

// Mock OLAP cube data
const salesCubeData = [
  {
    brand: "Zara",
    region: "Europe",
    quarter: "Q1",
    year: 2024,
    sales: 12500,
    units: 45000,
    margin: 62.3,
    growth: 8.5,
  },
  {
    brand: "Zara",
    region: "Europe",
    quarter: "Q2",
    year: 2024,
    sales: 13200,
    units: 47000,
    margin: 61.8,
    growth: 9.2,
  },
  {
    brand: "Zara",
    region: "Asia",
    quarter: "Q1",
    year: 2024,
    sales: 8900,
    units: 32000,
    margin: 58.5,
    growth: 15.3,
  },
  {
    brand: "Zara",
    region: "Asia",
    quarter: "Q2",
    year: 2024,
    sales: 9400,
    units: 34000,
    margin: 59.1,
    growth: 16.8,
  },
  {
    brand: "Pull&Bear",
    region: "Europe",
    quarter: "Q1",
    year: 2024,
    sales: 4200,
    units: 18000,
    margin: 55.2,
    growth: 5.1,
  },
  {
    brand: "Pull&Bear",
    region: "Europe",
    quarter: "Q2",
    year: 2024,
    sales: 4500,
    units: 19000,
    margin: 54.8,
    growth: 6.3,
  },
  {
    brand: "Massimo Dutti",
    region: "Europe",
    quarter: "Q1",
    year: 2024,
    sales: 3800,
    units: 12000,
    margin: 68.5,
    growth: 3.2,
  },
  {
    brand: "Massimo Dutti",
    region: "Americas",
    quarter: "Q1",
    year: 2024,
    sales: 2100,
    units: 7000,
    margin: 67.2,
    growth: 4.5,
  },
  {
    brand: "Bershka",
    region: "Europe",
    quarter: "Q1",
    year: 2024,
    sales: 5600,
    units: 24000,
    margin: 57.8,
    growth: 7.8,
  },
  {
    brand: "Bershka",
    region: "Asia",
    quarter: "Q1",
    year: 2024,
    sales: 3200,
    units: 14000,
    margin: 56.5,
    growth: 12.4,
  },
]

const dimensionHierarchy = {
  time: ["Year", "Quarter", "Month", "Week"],
  geography: ["Region", "Country", "City", "Store"],
  product: ["Category", "Brand", "Collection", "SKU"],
  customer: ["Segment", "Age Group", "Gender", "Loyalty Tier"],
}

const aggregatedByBrand = [
  { brand: "Zara", totalSales: 45000, avgMargin: 60.4, growth: 12.5, units: 158000 },
  { brand: "Pull&Bear", totalSales: 18000, avgMargin: 55.0, growth: 8.3, units: 74000 },
  { brand: "Massimo Dutti", totalSales: 15000, avgMargin: 67.9, growth: 6.7, units: 47000 },
  { brand: "Bershka", totalSales: 22000, avgMargin: 57.2, growth: 10.2, units: 95000 },
  { brand: "Stradivarius", totalSales: 16000, avgMargin: 56.1, growth: 7.8, units: 68000 },
  { brand: "Oysho", totalSales: 12000, avgMargin: 63.5, growth: 5.4, units: 42000 },
]

const aggregatedByRegion = [
  { region: "Europe", totalSales: 52000, avgMargin: 60.2, growth: 8.5, share: 42 },
  { region: "Asia", totalSales: 35000, avgMargin: 58.8, growth: 14.2, share: 28 },
  { region: "Americas", totalSales: 25000, avgMargin: 61.5, growth: 6.8, share: 20 },
  { region: "Otros", totalSales: 12000, avgMargin: 59.3, growth: 9.1, share: 10 },
]

const drillDownData = {
  Zara: {
    Europe: [
      { country: "Spain", sales: 4200, margin: 62.1, growth: 8.2 },
      { country: "France", sales: 3100, margin: 61.8, growth: 9.5 },
      { country: "Germany", sales: 2800, margin: 60.9, growth: 7.8 },
      { country: "Italy", sales: 2400, margin: 62.5, growth: 8.9 },
    ],
    Asia: [
      { country: "China", sales: 5200, margin: 58.2, growth: 16.5 },
      { country: "Japan", sales: 2100, margin: 59.1, growth: 14.2 },
      { country: "South Korea", sales: 1600, margin: 58.8, growth: 15.8 },
    ],
  },
}

export default function OLAPPage() {
  const [selectedDimension1, setSelectedDimension1] = useState("brand")
  const [selectedDimension2, setSelectedDimension2] = useState("region")
  const [selectedMeasure, setSelectedMeasure] = useState("sales")
  const [drillDownLevel, setDrillDownLevel] = useState<string | null>(null)
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)

  const handleDrillDown = (brand: string) => {
    setSelectedBrand(brand)
    setDrillDownLevel("country")
  }

  const handleRollUp = () => {
    setDrillDownLevel(null)
    setSelectedBrand(null)
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Análisis OLAP</h1>
            <p className="text-muted-foreground">Análisis de datos multidimensionales e inteligencia empresarial</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button className="gap-2 bg-forest-600 hover:bg-forest-700">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Dimension Selector */}
        <Card className="border-forest-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-forest-600" />
              Cube Configuration
            </CardTitle>
            <CardDescription>Seleccionar dimensiones y medidas para el análisis multidimensional</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="dimension1">Dimensión primaria</Label>
                <Select value={selectedDimension1} onValueChange={setSelectedDimension1}>
                  <SelectTrigger id="dimension1">
                    <SelectValue placeholder="Select dimension" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="brand">Marca</SelectItem>
                    <SelectItem value="region">Región</SelectItem>
                    <SelectItem value="quarter">Trimestre</SelectItem>
                    <SelectItem value="category">Categoría</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dimension2">Dimensión secundaria</Label>
                <Select value={selectedDimension2} onValueChange={setSelectedDimension2}>
                  <SelectTrigger id="dimension2">
                    <SelectValue placeholder="Select dimension" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="region">Región</SelectItem>
                    <SelectItem value="quarter">Trimestre</SelectItem>
                    <SelectItem value="brand">Marca</SelectItem>
                    <SelectItem value="segment">Segmento de clientes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="measure">Medida</Label>
                <Select value={selectedMeasure} onValueChange={setSelectedMeasure}>
                  <SelectTrigger id="measure">
                    <SelectValue placeholder="Select measure" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Ingresos por ventas</SelectItem>
                    <SelectItem value="units">Unidades vendidas</SelectItem>
                    <SelectItem value="margin">Margen de beneficio</SelectItem>
                    <SelectItem value="growth">Índice de crecimiento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="w-full gap-2 bg-forest-600 hover:bg-forest-700">
                  <Filter className="h-4 w-4" />
                  Apply
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Analysis Tabs */}
        <Tabs defaultValue="pivot" className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="pivot">Pivot Table</TabsTrigger>
            <TabsTrigger value="drilldown">Drill Down/Up</TabsTrigger>
            <TabsTrigger value="slice">Slice & Dice</TabsTrigger>
            <TabsTrigger value="rollup">Roll-Up Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="pivot" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Pivot Table Analysis</CardTitle>
                <CardDescription>Tabulación cruzada de datos de ventas por marca y región</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-bold">Marca / Región</TableHead>
                        <TableHead className="text-right">Europa</TableHead>
                        <TableHead className="text-right">Asia</TableHead>
                        <TableHead className="text-right">America</TableHead>
                        <TableHead className="text-right">Otros</TableHead>
                        <TableHead className="text-right font-bold">Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Zara</TableCell>
                        <TableCell className="text-right">€25.7M</TableCell>
                        <TableCell className="text-right">€18.3M</TableCell>
                        <TableCell className="text-right">€8.2M</TableCell>
                        <TableCell className="text-right">€2.8M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€45.0M</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Pull&Bear</TableCell>
                        <TableCell className="text-right">€8.7M</TableCell>
                        <TableCell className="text-right">€5.2M</TableCell>
                        <TableCell className="text-right">€3.1M</TableCell>
                        <TableCell className="text-right">€1.0M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€18.0M</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Massimo Dutti</TableCell>
                        <TableCell className="text-right">€6.8M</TableCell>
                        <TableCell className="text-right">€3.2M</TableCell>
                        <TableCell className="text-right">€4.1M</TableCell>
                        <TableCell className="text-right">€0.9M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€15.0M</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Bershka</TableCell>
                        <TableCell className="text-right">€10.8M</TableCell>
                        <TableCell className="text-right">€7.2M</TableCell>
                        <TableCell className="text-right">€3.2M</TableCell>
                        <TableCell className="text-right">€0.8M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€22.0M</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Stradivarius</TableCell>
                        <TableCell className="text-right">€7.2M</TableCell>
                        <TableCell className="text-right">€5.1M</TableCell>
                        <TableCell className="text-right">€2.8M</TableCell>
                        <TableCell className="text-right">€0.9M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€16.0M</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Oysho</TableCell>
                        <TableCell className="text-right">€5.8M</TableCell>
                        <TableCell className="text-right">€3.0M</TableCell>
                        <TableCell className="text-right">€2.6M</TableCell>
                        <TableCell className="text-right">€0.6M</TableCell>
                        <TableCell className="text-right font-bold text-forest-600">€12.0M</TableCell>
                      </TableRow>
                      <TableRow className="bg-forest-50">
                        <TableCell className="font-bold">Total</TableCell>
                        <TableCell className="text-right font-bold">€65.0M</TableCell>
                        <TableCell className="text-right font-bold">€42.0M</TableCell>
                        <TableCell className="text-right font-bold">€24.0M</TableCell>
                        <TableCell className="text-right font-bold">€7.0M</TableCell>
                        <TableCell className="text-right font-bold text-forest-700">€138.0M</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Ventas por marca</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={aggregatedByBrand}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="brand" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="totalSales" fill="#235347" name="Sales (M€)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Regional Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={aggregatedByRegion}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="region" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="totalSales" fill="#3a8470" name="Sales (M€)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="drilldown" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Análisis detallado</CardTitle>
                <CardDescription>
                  {drillDownLevel
                    ? `Viewing country-level data for ${selectedBrand}`
                    : "Click on a brand to drill down to country level"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {drillDownLevel && selectedBrand ? (
                  <>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" onClick={handleRollUp} className="gap-2 bg-transparent">
                        <TrendingUp className="h-4 w-4 rotate-180" />
                        Roll Up to Brand Level
                      </Button>
                      <Badge className="bg-forest-600">Nivel actual: País ({selectedBrand})</Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      {Object.entries(drillDownData[selectedBrand as keyof typeof drillDownData] || {}).map(
                        ([region, countries]) => (
                          <Card key={region} className="border-forest-200">
                            <CardHeader>
                              <CardTitle className="text-base">{region}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Country</TableHead>
                                    <TableHead className="text-right">Sales</TableHead>
                                    <TableHead className="text-right">Margin</TableHead>
                                    <TableHead className="text-right">Growth</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {countries.map((country: any) => (
                                    <TableRow key={country.country}>
                                      <TableCell className="font-medium">{country.country}</TableCell>
                                      <TableCell className="text-right">€{country.sales}M</TableCell>
                                      <TableCell className="text-right">{country.margin}%</TableCell>
                                      <TableCell className="text-right">
                                        <span className="flex items-center justify-end gap-1 text-forest-600">
                                          <TrendingUp className="h-3 w-3" />
                                          {country.growth}%
                                        </span>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </CardContent>
                          </Card>
                        ),
                      )}
                    </div>
                  </>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Brand</TableHead>
                        <TableHead className="text-right">Ventas totales</TableHead>
                        <TableHead className="text-right">Margen promedio</TableHead>
                        <TableHead className="text-right">Crecimiento</TableHead>
                        <TableHead className="text-right">Unidades</TableHead>
                        <TableHead>Acción</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {aggregatedByBrand.map((brand) => (
                        <TableRow key={brand.brand}>
                          <TableCell className="font-medium">{brand.brand}</TableCell>
                          <TableCell className="text-right">€{brand.totalSales.toLocaleString()}M</TableCell>
                          <TableCell className="text-right">{brand.avgMargin}%</TableCell>
                          <TableCell className="text-right">
                            <span className="flex items-center justify-end gap-1 text-forest-600">
                              <TrendingUp className="h-3 w-3" />
                              {brand.growth}%
                            </span>
                          </TableCell>
                          <TableCell className="text-right">{brand.units.toLocaleString()}</TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDrillDown(brand.brand)}
                              className="gap-1"
                            >
                              <TrendingDown className="h-3 w-3" />
                              Drill Down
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="slice" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Slice & Dice Analysis</CardTitle>
                <CardDescription>Filter and analyze specific data slices</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Time Slice</Label>
                    <Select defaultValue="q1-2024">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="q1-2024">Q1 2024</SelectItem>
                        <SelectItem value="q2-2024">Q2 2024</SelectItem>
                        <SelectItem value="h1-2024">H1 2024</SelectItem>
                        <SelectItem value="fy-2024">FY 2024</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Sector de región</Label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas las regiones</SelectItem>
                        <SelectItem value="europe">Europa</SelectItem>
                        <SelectItem value="asia">Asia</SelectItem>
                        <SelectItem value="americas">America</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Rebanada de marca</Label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas las marcas</SelectItem>
                        <SelectItem value="zara">Zara</SelectItem>
                        <SelectItem value="pullbear">Pull&Bear</SelectItem>
                        <SelectItem value="massimo">Massimo Dutti</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="rounded-lg border border-forest-200 p-4">
                  <h4 className="mb-4 font-semibold">Resultados filtrados: T1 2024 - Todas las regiones - Todas las marcas</h4>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Marca</TableHead>
                        <TableHead>Región</TableHead>
                        <TableHead className="text-right">Ventas</TableHead>
                        <TableHead className="text-right">Unidades</TableHead>
                        <TableHead className="text-right">Margen</TableHead>
                        <TableHead className="text-right">Crecimiento</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {salesCubeData
                        .filter((d) => d.quarter === "Q1")
                        .map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.brand}</TableCell>
                            <TableCell>{item.region}</TableCell>
                            <TableCell className="text-right">€{item.sales.toLocaleString()}M</TableCell>
                            <TableCell className="text-right">{item.units.toLocaleString()}</TableCell>
                            <TableCell className="text-right">{item.margin}%</TableCell>
                            <TableCell className="text-right">
                              <span className="flex items-center justify-end gap-1 text-forest-600">
                                <TrendingUp className="h-3 w-3" />
                                {item.growth}%
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rollup" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Roll-Up Analysis</CardTitle>
                <CardDescription>Datos agregados en diferentes niveles de jerarquía</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3 font-semibold text-foreground">Jerarquías de dimensiones</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      {Object.entries(dimensionHierarchy).map(([dimension, levels]) => (
                        <div key={dimension} className="rounded-lg border border-forest-200 p-4">
                          <h5 className="mb-2 font-medium capitalize text-foreground">{dimension}</h5>
                          <div className="flex flex-wrap gap-2">
                            {levels.map((level, index) => (
                              <Badge key={level} variant="outline" className="border-forest-300">
                                {index + 1}. {level}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-foreground">Métricas agregadas por región</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={aggregatedByRegion}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="region" stroke="#6b7280" />
                        <YAxis yAxisId="left" stroke="#6b7280" />
                        <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="totalSales"
                          stroke="#235347"
                          strokeWidth={3}
                          name="Sales (M€)"
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="growth"
                          stroke="#5a9d88"
                          strokeWidth={3}
                          name="Growth (%)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-foreground">Estadísticas resumidas</h4>
                    <div className="grid gap-4 md:grid-cols-4">
                      <Card className="border-forest-200">
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-foreground">€138M</div>
                          <p className="text-sm text-muted-foreground">Ventas totales</p>
                        </CardContent>
                      </Card>
                      <Card className="border-forest-200">
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-foreground">59.8%</div>
                          <p className="text-sm text-muted-foreground">Margen promedio</p>
                        </CardContent>
                      </Card>
                      <Card className="border-forest-200">
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-foreground">9.7%</div>
                          <p className="text-sm text-muted-foreground">Crecimiento promedio</p>
                        </CardContent>
                      </Card>
                      <Card className="border-forest-200">
                        <CardContent className="pt-6">
                          <div className="text-2xl font-bold text-foreground">484K</div>
                          <p className="text-sm text-muted-foreground">Unidades totales</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
