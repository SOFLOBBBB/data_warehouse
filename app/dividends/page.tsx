"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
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
import { TrendingUp, Calendar, DollarSign, Percent, Download } from "lucide-react"

// Mock dividend data
const dividendHistory = [
  {
    year: 2019,
    q1: { amount: 0.22, exDate: "2019-05-03", payDate: "2019-05-08", yield: 3.1 },
    q2: { amount: 0.22, exDate: "2019-11-04", payDate: "2019-11-08", yield: 3.2 },
    annual: 0.88,
    annualYield: 3.2,
    payout: 54.2,
  },
  {
    year: 2020,
    q1: { amount: 0.35, exDate: "2020-11-02", payDate: "2020-11-06", yield: 1.8 },
    q2: null,
    annual: 0.35,
    annualYield: 1.8,
    payout: 31.6,
  },
  {
    year: 2021,
    q1: { amount: 0.35, exDate: "2021-05-03", payDate: "2021-05-07", yield: 2.3 },
    q2: { amount: 0.35, exDate: "2021-11-02", payDate: "2021-11-05", yield: 2.7 },
    annual: 0.7,
    annualYield: 2.5,
    payout: 43.5,
  },
  {
    year: 2022,
    q1: { amount: 0.465, exDate: "2022-05-02", payDate: "2022-05-06", yield: 3.2 },
    q2: { amount: 0.465, exDate: "2022-11-02", payDate: "2022-11-07", yield: 3.6 },
    annual: 0.93,
    annualYield: 3.4,
    payout: 44.8,
  },
  {
    year: 2023,
    q1: { amount: 0.58, exDate: "2023-05-02", payDate: "2023-05-05", yield: 3.6 },
    q2: { amount: 0.58, exDate: "2023-11-02", payDate: "2023-11-07", yield: 4.0 },
    annual: 1.16,
    annualYield: 3.8,
    payout: 43.2,
  },
  {
    year: 2024,
    q1: { amount: 0.77, exDate: "2024-05-02", payDate: "2024-05-07", yield: 4.1 },
    q2: { amount: 0.77, exDate: "2024-11-04", payDate: "2024-11-08", yield: 4.3 },
    annual: 1.54,
    annualYield: 4.2,
    payout: 37.6,
  },
]

const dividendGrowth = dividendHistory.map((item, index) => ({
  year: item.year.toString(),
  dividend: item.annual,
  yield: item.annualYield,
  growth: index > 0 ? ((item.annual - dividendHistory[index - 1].annual) / dividendHistory[index - 1].annual) * 100 : 0,
  payout: item.payout,
}))

const upcomingDividends = [
  {
    date: "2025-05-02",
    exDate: "2025-05-02",
    payDate: "2025-05-07",
    amount: 0.85,
    type: "Interim",
    status: "Projected",
  },
  { date: "2025-11-03", exDate: "2025-11-03", payDate: "2025-11-07", amount: 0.85, type: "Final", status: "Projected" },
]

export default function DividendsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("all")

  const currentYield = 4.2
  const fiveYearCAGR = 11.8
  const avgPayoutRatio = 42.5

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Explorador de dividendos</h1>
            <p className="text-muted-foreground">Datos históricos de dividendos y rentabilidad para los accionistas</p>
          </div>
          <Button className="gap-2 bg-forest-600 hover:bg-forest-700">
            <Download className="h-4 w-4" />
            Informe de exportación
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-forest-200 bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rendimiento actual de dividendos</CardTitle>
              <Percent className="h-4 w-4 text-forest-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{currentYield}%</div>
              <p className="flex items-center text-xs text-muted-foreground">
                <TrendingUp className="mr-1 h-3 w-3 text-forest-600" />
                <span className="text-forest-600">Por encima del promedio de la industria</span>
              </p>
            </CardContent>
          </Card>

          <Card className="border-forest-200 bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CAGR de dividendos a 5 años</CardTitle>
              <TrendingUp className="h-4 w-4 text-forest-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{fiveYearCAGR}%</div>
              <p className="text-xs text-muted-foreground">Tasa de crecimiento anual compuesta</p>
            </CardContent>
          </Card>

          <Card className="border-forest-200 bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Proporción de pago promedio</CardTitle>
              <DollarSign className="h-4 w-4 text-forest-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{avgPayoutRatio}%</div>
              <p className="text-xs text-muted-foreground">Política de dividendos sostenible</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="history" className="space-y-4">
          <TabsList className="bg-muted">
            <TabsTrigger value="history">Historial de dividendos</TabsTrigger>
            <TabsTrigger value="analysis">Análisis de crecimiento</TabsTrigger>
            <TabsTrigger value="upcoming">Próximos pagos</TabsTrigger>
            <TabsTrigger value="calculator">Calculadora de rendimiento</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Historial de pago de dividendos</CardTitle>
                <CardDescription>Pagos de dividendos anuales y semestrales por acción (€)</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={dividendGrowth}>
                    <defs>
                      <linearGradient id="colorDividend" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#235347" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#235347" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="year" stroke="#6b7280" />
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
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="dividend"
                      fill="url(#colorDividend)"
                      stroke="#235347"
                      strokeWidth={2}
                      name="Dividend (€)"
                    />
                    <Bar yAxisId="left" dataKey="payout" fill="#8eb69b" name="Payout Ratio (%)" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="yield"
                      stroke="#5a9d88"
                      strokeWidth={3}
                      name="Yield (%)"
                      dot={{ fill: "#5a9d88", r: 5 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Historial de pagos detallado</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Año</TableHead>
                      <TableHead>Pago del primer trimestre</TableHead>
                      <TableHead>Pago del segundo trimestre</TableHead>
                      <TableHead>Total Anual</TableHead>
                      <TableHead>Producir</TableHead>
                      <TableHead>Proporción de pago</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dividendHistory.reverse().map((item) => (
                      <TableRow key={item.year}>
                        <TableCell className="font-medium">{item.year}</TableCell>
                        <TableCell>€{item.q1.amount.toFixed(2)}</TableCell>
                        <TableCell>{item.q2 ? `€${item.q2.amount.toFixed(2)}` : "—"}</TableCell>
                        <TableCell className="font-semibold">€{item.annual.toFixed(2)}</TableCell>
                        <TableCell>{item.annualYield}%</TableCell>
                        <TableCell>{item.payout}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Tasa de crecimiento de dividendos</CardTitle>
                  <CardDescription>Porcentaje de crecimiento de dividendos interanual</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dividendGrowth.filter((d) => d.growth !== 0)}>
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
                      <Bar dataKey="growth" fill="#235347" name="Growth (%)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-forest-200">
                <CardHeader>
                  <CardTitle>Tendencia de la tasa de pago</CardTitle>
                  <CardDescription>Porcentaje de ganancias pagadas como dividendos</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dividendGrowth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="year" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" domain={[0, 60]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="payout"
                        stroke="#235347"
                        strokeWidth={3}
                        name="Payout Ratio (%)"
                        dot={{ fill: "#235347", r: 5 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Análisis de sostenibilidad de dividendos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Fortalezas</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <TrendingUp className="mt-0.5 h-4 w-4 text-forest-600" />
                        <span>Crecimiento constante de dividendos durante 5 años (11,8 % CAGR)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <TrendingUp className="mt-0.5 h-4 w-4 text-forest-600" />
                        <span>Tasa de pago sostenible promedio del 42,5%</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <TrendingUp className="mt-0.5 h-4 w-4 text-forest-600" />
                        <span>La fuerte generación de flujo de caja respalda los dividendos</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-foreground">Consideraciones</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <Calendar className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <span>Recorte de dividendos de 2020 debido al impacto de la pandemia</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Calendar className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <span>Calendario de pagos semestrales (mayo y noviembre)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Calendar className="mt-0.5 h-4 w-4 text-muted-foreground" />
                        <span>Sujeto a la aprobación del directorio y a las condiciones del mercado.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Próximos pagos de dividendos</CardTitle>
                <CardDescription>Calendario de dividendos proyectado para el próximo año fiscal</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha ex dividendo</TableHead>
                      <TableHead>Fecha de pago</TableHead>
                      <TableHead>Monto por acción</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {upcomingDividends.map((dividend, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{dividend.exDate}</TableCell>
                        <TableCell>{dividend.payDate}</TableCell>
                        <TableCell className="font-semibold">€{dividend.amount.toFixed(2)}</TableCell>
                        <TableCell>{dividend.type}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="border-forest-300 text-forest-700">
                            {dividend.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="mt-4 text-sm text-muted-foreground">
                  * Los dividendos proyectados son estimaciones basadas en patrones históricos y están sujetos a la aprobación de la junta.
                </p>
              </CardContent>
            </Card>

            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Fechas Importantes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-5 w-5 text-forest-600" />
                  <div>
                    <p className="font-medium text-foreground">Fecha ex dividendo</p>
                    <p className="text-sm text-muted-foreground">
                    Debes poseer acciones antes de esta fecha para recibir el dividendo.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-5 w-5 text-forest-600" />
                  <div>
                    <p className="font-medium text-foreground">Fecha de registro</p>
                    <p className="text-sm text-muted-foreground">
                    La fecha en la que la empresa revisa sus registros para determinar los accionistas elegibles
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-5 w-5 text-forest-600" />
                  <div>
                    <p className="font-medium text-foreground">Fecha de pago</p>
                    <p className="text-sm text-muted-foreground">La fecha en que se pagan los dividendos a los accionistas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calculator" className="space-y-4">
            <Card className="border-forest-200">
              <CardHeader>
                <CardTitle>Calculadora de rendimiento de dividendos</CardTitle>
                <CardDescription>Calcule los ingresos potenciales por dividendos en función de su inversión</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="shares" className="text-sm font-medium">
                      Número de acciones
                      </label>
                      <input
                        id="shares"
                        type="number"
                        placeholder="1000"
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="price" className="text-sm font-medium">
                      Precio de compra por acción (€)
                      </label>
                      <input
                        id="price"
                        type="number"
                        placeholder="36.50"
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                      />
                    </div>
                  </div>
                  <Button className="w-full bg-forest-600 hover:bg-forest-700">Calcular devoluciones</Button>
                  <div className="mt-6 space-y-3 rounded-lg border border-forest-200 bg-forest-50 p-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Inversión Total</span>
                      <span className="font-semibold">€36,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Ingresos anuales por dividendos</span>
                      <span className="font-semibold text-forest-600">€1,540</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Rendimiento de dividendos</span>
                      <span className="font-semibold text-forest-600">4.2%</span>
                    </div>
                    <div className="flex justify-between border-t border-forest-200 pt-3">
                      <span className="text-sm text-muted-foreground">Pago trimestral</span>
                      <span className="font-semibold">€770</span>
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
