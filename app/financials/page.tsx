"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Download, Filter } from "lucide-react"

// Mock financial data
const incomeStatementData = [
  { year: "2019", revenue: 28286, cogs: 11234, grossProfit: 17052, opex: 12456, ebit: 4596, netIncome: 3639 },
  { year: "2020", revenue: 20402, cogs: 8234, grossProfit: 12168, opex: 10123, ebit: 2045, netIncome: 1106 },
  { year: "2021", revenue: 27716, cogs: 10987, grossProfit: 16729, opex: 11234, ebit: 5495, netIncome: 3243 },
  { year: "2022", revenue: 32569, cogs: 12876, grossProfit: 19693, opex: 13456, ebit: 6237, netIncome: 4138 },
  { year: "2023", revenue: 35947, cogs: 14234, grossProfit: 21713, opex: 14567, ebit: 7146, netIncome: 5381 },
  { year: "2024", revenue: 29700, cogs: 11880, grossProfit: 17820, opex: 12340, ebit: 5480, netIncome: 4100 },
]

const balanceSheetData = [
  { year: "2019", assets: 24384, liabilities: 10234, equity: 14150, cash: 6234, inventory: 3456 },
  { year: "2020", assets: 25123, liabilities: 11456, equity: 13667, cash: 8456, inventory: 2987 },
  { year: "2021", assets: 27456, liabilities: 12234, equity: 15222, cash: 7234, inventory: 3234 },
  { year: "2022", assets: 29876, liabilities: 13456, equity: 16420, cash: 6789, inventory: 3678 },
  { year: "2023", assets: 32456, liabilities: 14234, equity: 18222, cash: 7456, inventory: 3987 },
  { year: "2024", assets: 34567, liabilities: 15123, equity: 19444, cash: 8234, inventory: 4123 },
]

const cashFlowData = [
  { year: "2019", operating: 4234, investing: -1234, financing: -987, netCash: 2013 },
  { year: "2020", operating: 3456, investing: -876, financing: -1234, netCash: 1346 },
  { year: "2021", operating: 5234, investing: -1456, financing: -1123, netCash: 2655 },
  { year: "2022", operating: 6123, investing: -1678, financing: -1345, netCash: 3100 },
  { year: "2023", operating: 7234, investing: -1876, financing: -1456, netCash: 3902 },
  { year: "2024", operating: 5890, investing: -1234, financing: -1567, netCash: 3089 },
]

const ratiosData = [
  { year: "2019", roe: 25.7, roa: 14.9, currentRatio: 1.8, debtToEquity: 0.72, grossMargin: 60.3 },
  { year: "2020", roe: 8.1, roa: 4.4, currentRatio: 1.6, debtToEquity: 0.84, grossMargin: 59.6 },
  { year: "2021", roe: 21.3, roa: 11.8, currentRatio: 1.7, debtToEquity: 0.8, grossMargin: 60.4 },
  { year: "2022", roe: 25.2, roa: 13.9, currentRatio: 1.9, debtToEquity: 0.82, grossMargin: 60.5 },
  { year: "2023", roe: 29.5, roa: 16.6, currentRatio: 2.0, debtToEquity: 0.78, grossMargin: 60.4 },
  { year: "2024", roe: 21.1, roa: 11.9, currentRatio: 1.8, debtToEquity: 0.78, grossMargin: 60.0 },
]

export default function FinancialsPage() {
  const [selectedYear, setSelectedYear] = useState("2024")
  const [comparisonYear, setComparisonYear] = useState("2023")

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Explorador Financiero</h1>
            <p className="text-muted-foreground">Estados financieros completos y análisis detallado</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filtrar
            </Button>
            <Button className="gap-2 bg-forest-600 hover:bg-forest-700">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-forest-200">
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="year">Año Principal</Label>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger id="year">
                      <SelectValue placeholder="Seleccionar año" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                      <SelectItem value="2020">2020</SelectItem>
                      <SelectItem value="2019">2019</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 space-y-2">
                  <Label htmlFor="comparison">Año de Comparación</Label>
                  <Select value={comparisonYear} onValueChange={setComparisonYear}>
                    <SelectTrigger id="comparison">
                      <SelectValue placeholder="Seleccionar año" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                      <SelectItem value="2020">2020</SelectItem>
                      <SelectItem value="2019">2019</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="income" className="space-y-4">
            <TabsList className="bg-muted">
              <TabsTrigger value="income">Estado de Resultados</TabsTrigger>
              <TabsTrigger value="balance">Balance General</TabsTrigger>
              <TabsTrigger value="cashflow">Flujo de Caja</TabsTrigger>
              <TabsTrigger value="ratios">Ratios Financieros</TabsTrigger>
            </TabsList>

            <TabsContent value="income" className="space-y-4">
              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Tendencias del Estado de Resultados</CardTitle>
                  <CardDescription>
                    Recaudación, gastos y rentabilidad a lo largo del tiempo (en millones €)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={incomeStatementData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#235347" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#235347" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        fill="url(#colorRevenue)"
                        stroke="#235347"
                        name="Recaudación"
                      />
                      <Bar dataKey="grossProfit" fill="#3a8470" name="Ganancia Bruta" />
                      <Line
                        type="monotone"
                        dataKey="netIncome"
                        stroke="#5a9d88"
                        strokeWidth={3}
                        name="Beneficio Neto"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Estado de Resultados Detallado</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableHead key={item.year} className="text-right">
                            {item.year}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Recaudación</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.revenue.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Costo de Venta de Mercancías</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.cogs.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Ganancia Bruta</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right font-semibold">
                            €{item.grossProfit.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Gastos de Operación</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.opex.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">EBIT</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right font-semibold">
                            €{item.ebit.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Beneficio Neto</TableCell>
                        {incomeStatementData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right font-bold text-forest-600">
                            €{item.netIncome.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="balance" className="space-y-4">
              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Composición del Balance General</CardTitle>
                  <CardDescription>Tendencias de activos, pasivos y patrimonio neto (en millones €)</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={balanceSheetData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="assets" fill="#235347" name="Activos Totales" />
                      <Bar dataKey="liabilities" fill="#5a9d88" name="Pasivos Totales" />
                      <Bar dataKey="equity" fill="#8eb69b" name="Capital Social" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Balance General Detallado</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableHead key={item.year} className="text-right">
                            {item.year}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Efectivo y Equivalentes</TableCell>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.cash.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Inventario</TableCell>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.inventory.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Activos Totales</TableCell>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right font-bold text-forest-600">
                            €{item.assets.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Pasivos Totales</TableCell>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            €{item.liabilities.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Capital Social</TableCell>
                        {balanceSheetData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right font-bold text-forest-600">
                            €{item.equity.toLocaleString()}M
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="cashflow" className="space-y-4">
              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Análisis de Flujo de Caja</CardTitle>
                  <CardDescription>
                    Actividades de operación, inversión y financiamiento (en millones €)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={cashFlowData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="operating" fill="#235347" name="Flujo de Caja de Operación" />
                      <Bar dataKey="investing" fill="#5a9d88" name="Flujo de Caja de Inversión" />
                      <Bar dataKey="financing" fill="#8eb69b" name="Flujo de Caja de Financiamiento" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="ratios" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Ratios de Rentabilidad</CardTitle>
                    <CardDescription>Tendencias de ROE y ROA a lo largo del tiempo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={ratiosData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="year" stroke="#6b7280" />
                        <YAxis stroke="#6b7280" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="roe" stroke="#235347" strokeWidth={3} name="ROE (%)" />
                        <Line type="monotone" dataKey="roa" stroke="#5a9d88" strokeWidth={3} name="ROA (%)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Liquidez y Endeudamiento</CardTitle>
                    <CardDescription>Tendencias de la proporción corriente y el endeudamiento</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={ratiosData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="year" stroke="#6b7280" />
                        <YAxis stroke="#6b7280" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="currentRatio"
                          stroke="#235347"
                          strokeWidth={3}
                          name="Proporción Corriente"
                        />
                        <Line
                          type="monotone"
                          dataKey="debtToEquity"
                          stroke="#5a9d88"
                          strokeWidth={3}
                          name="Deuda/Equidad"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Ratios Financieros Clave</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ratio</TableHead>
                        {ratiosData.slice(-3).map((item) => (
                          <TableHead key={item.year} className="text-right">
                            {item.year}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Return on Equity (ROE)</TableCell>
                        {ratiosData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            {item.roe}%
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Return on Assets (ROA)</TableCell>
                        {ratiosData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            {item.roa}%
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Proporción Corriente</TableCell>
                        {ratiosData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            {item.currentRatio}
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Deuda/Equidad</TableCell>
                        {ratiosData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            {item.debtToEquity}
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Margen Bruto</TableCell>
                        {ratiosData.slice(-3).map((item) => (
                          <TableCell key={item.year} className="text-right">
                            {item.grossMargin}%
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
