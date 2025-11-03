"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const revenueData = [
  { month: "Ene", revenue: 2450, profit: 420, expenses: 2030 },
  { month: "Feb", revenue: 2380, profit: 390, expenses: 1990 },
  { month: "Mar", revenue: 2680, profit: 510, expenses: 2170 },
  { month: "Abr", revenue: 2520, profit: 445, expenses: 2075 },
  { month: "May", revenue: 2750, profit: 530, expenses: 2220 },
  { month: "Jun", revenue: 2890, profit: 580, expenses: 2310 },
  { month: "Jul", revenue: 2650, profit: 485, expenses: 2165 },
  { month: "Ago", revenue: 2420, profit: 410, expenses: 2010 },
  { month: "Sep", revenue: 2780, profit: 545, expenses: 2235 },
  { month: "Oct", revenue: 2920, profit: 595, expenses: 2325 },
  { month: "Nov", revenue: 3100, profit: 670, expenses: 2430 },
  { month: "Dic", revenue: 3250, profit: 720, expenses: 2530 },
]

const brandPerformance = [
  { brand: "Zara", sales: 18500, growth: 12.5 },
  { brand: "Pull&Bear", sales: 3200, growth: 8.3 },
  { brand: "Massimo Dutti", sales: 2800, growth: 6.7 },
  { brand: "Bershka", sales: 2900, growth: 10.2 },
  { brand: "Stradivarius", sales: 1800, growth: 7.8 },
  { brand: "Oysho", sales: 1500, growth: 5.4 },
]

const regionData = [
  { name: "Europa", value: 42, color: "#235347" },
  { name: "Asia", value: 28, color: "#3a8470" },
  { name: "América", value: 20, color: "#5a9d88" },
  { name: "Otros", value: 10, color: "#8eb69b" },
]

const dividendHistory = [
  { year: "2019", dividend: 0.88, yield: 3.2 },
  { year: "2020", dividend: 0.35, yield: 1.8 },
  { year: "2021", dividend: 0.7, yield: 2.5 },
  { year: "2022", dividend: 0.93, yield: 3.4 },
  { year: "2023", dividend: 1.16, yield: 3.8 },
  { year: "2024", dividend: 1.54, yield: 4.2 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

const cardHoverVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Panel de Análisis Inditex</h1>
          <p className="text-muted-foreground">Análisis financiero integral e inteligencia de negocio</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
                  <DollarSign className="h-4 w-4 text-forest-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">€32.6B</div>
                  <p className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="mr-1 h-3 w-3 text-forest-600" />
                    <span className="text-forest-600">+12.5%</span>
                    <span className="ml-1">vs año anterior</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Beneficio Neto</CardTitle>
                  <TrendingUp className="h-4 w-4 text-forest-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">€5.4B</div>
                  <p className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="mr-1 h-3 w-3 text-forest-600" />
                    <span className="text-forest-600">+18.2%</span>
                    <span className="ml-1">vs año anterior</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Número de Tiendas</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-forest-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">5,815</div>
                  <p className="flex items-center text-xs text-muted-foreground">
                    <TrendingDown className="mr-1 h-3 w-3 text-destructive" />
                    <span className="text-destructive">-2.3%</span>
                    <span className="ml-1">estrategia de optimización</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 bg-card shadow-sm transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ventas Online</CardTitle>
                  <Package className="h-4 w-4 text-forest-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">27.5%</div>
                  <p className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="mr-1 h-3 w-3 text-forest-600" />
                    <span className="text-forest-600">+5.2pp</span>
                    <span className="ml-1">del total de ventas</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs defaultValue="revenue" className="space-y-4">
            <TabsList className="bg-muted">
              <TabsTrigger value="revenue">Ingresos y Beneficios</TabsTrigger>
              <TabsTrigger value="brands">Rendimiento por Marca</TabsTrigger>
              <TabsTrigger value="regions">Distribución Regional</TabsTrigger>
              <TabsTrigger value="dividends">Historial de Dividendos</TabsTrigger>
            </TabsList>

            <TabsContent value="revenue" className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Tendencias de Ingresos y Beneficios</CardTitle>
                    <CardDescription>Ingresos, beneficios y gastos mensuales del año fiscal actual</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#235347" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#235347" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3a8470" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#3a8470" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#6b7280" />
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
                          stroke="#235347"
                          fillOpacity={1}
                          fill="url(#colorRevenue)"
                          name="Ingresos (M€)"
                        />
                        <Area
                          type="monotone"
                          dataKey="profit"
                          stroke="#3a8470"
                          fillOpacity={1}
                          fill="url(#colorProfit)"
                          name="Beneficio (M€)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="brands" className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Comparación de Rendimiento por Marca</CardTitle>
                    <CardDescription>
                      Rendimiento de ventas y tasas de crecimiento de las marcas Inditex
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={brandPerformance}>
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
                        <Legend />
                        <Bar dataKey="sales" fill="#235347" name="Ventas (M€)" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="growth" fill="#5a9d88" name="Crecimiento (%)" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="regions" className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Distribución de Ventas por Región</CardTitle>
                    <CardDescription>Desglose de ventas por región geográfica</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center justify-center gap-8 md:flex-row">
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={regionData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, value }) => `${name}: ${value}%`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {regionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="space-y-2">
                        {regionData.map((region) => (
                          <div key={region.name} className="flex items-center gap-2">
                            <div className="h-4 w-4 rounded" style={{ backgroundColor: region.color }} />
                            <span className="text-sm font-medium">{region.name}</span>
                            <span className="text-sm text-muted-foreground">({region.value}%)</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="dividends" className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-forest-200">
                  <CardHeader>
                    <CardTitle>Historial de Dividendos y Rentabilidad</CardTitle>
                    <CardDescription>Pagos históricos de dividendos y tendencias de rentabilidad</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={dividendHistory}>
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
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="dividend"
                          stroke="#235347"
                          strokeWidth={3}
                          name="Dividendo (€)"
                          dot={{ fill: "#235347", r: 5 }}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="yield"
                          stroke="#5a9d88"
                          strokeWidth={3}
                          name="Rentabilidad (%)"
                          dot={{ fill: "#5a9d88", r: 5 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-4 md:grid-cols-3"
        >
          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-base">Capitalización de Mercado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">€98.5B</div>
                  <p className="text-sm text-muted-foreground">Al último día de negociación</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-base">Ratio P/E</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">18.2</div>
                  <p className="text-sm text-muted-foreground">Promedio del sector: 22.5</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} whileHover="hover" initial="rest">
            <motion.div variants={cardHoverVariants}>
              <Card className="border-forest-200 shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle className="text-base">ROE</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">24.8%</div>
                  <p className="text-sm text-muted-foreground">Retorno sobre el patrimonio</p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
