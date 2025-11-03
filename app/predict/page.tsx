"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp } from "lucide-react"
import {
  LineChart as RechartsLine,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const historicalData = [
  { period: "Q1 2022", actual: 6800 },
  { period: "Q2 2022", actual: 7100 },
  { period: "Q3 2022", actual: 7500 },
  { period: "Q4 2022", actual: 8900 },
  { period: "Q1 2023", actual: 7200 },
  { period: "Q2 2023", actual: 7600 },
  { period: "Q3 2023", actual: 8100 },
  { period: "Q4 2023", actual: 9800 },
]

const forecastData = [
  ...historicalData,
  { period: "Q1 2024", forecast: 7800, lower: 7400, upper: 8200 },
  { period: "Q2 2024", forecast: 8200, lower: 7700, upper: 8700 },
  { period: "Q3 2024", forecast: 8600, lower: 8000, upper: 9200 },
  { period: "Q4 2024", forecast: 10400, lower: 9700, upper: 11100 },
]

export default function PredictPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-forest-700 to-forest-500 text-white">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-forest-950">Modelo Predictivo</h1>
            <p className="text-forest-600 text-lg">Forecasting de ingresos, EBITDA y dividendos</p>
          </div>
        </div>
      </motion.div>

      {/* Configuration */}
      <Card className="border-forest-200 bg-white p-6">
        <h3 className="text-lg font-bold text-forest-950 mb-4">Configuración del Modelo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-forest-700 mb-2 block">Variable a Predecir</label>
            <select className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-500/20">
              <option>Ingresos</option>
              <option>EBITDA</option>
              <option>Dividendos por Acción</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-forest-700 mb-2 block">Horizonte</label>
            <select className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-500/20">
              <option>4 trimestres</option>
              <option>2 trimestres</option>
              <option>6 trimestres</option>
              <option>8 trimestres</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-forest-700 mb-2 block">Método</label>
            <select className="w-full rounded-lg border border-forest-200 px-3 py-2 text-sm focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-500/20">
              <option>Regresión Lineal + Estacionalidad</option>
              <option>ARIMA (próximamente)</option>
            </select>
          </div>
        </div>
        <Button className="bg-forest-700 hover:bg-forest-800 mt-6">
          <Sparkles className="h-4 w-4 mr-2" />
          Generar Predicción
        </Button>
      </Card>

      {/* Forecast Chart */}
      <Card className="border-forest-200 bg-white p-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-forest-950 mb-1">Predicción de Ingresos</h3>
          <p className="text-sm text-forest-600">Datos históricos vs pronóstico con intervalo de confianza</p>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <RechartsLine data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="period" stroke="#5a9d88" style={{ fontSize: "12px" }} />
            <YAxis stroke="#5a9d88" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#235347"
              strokeWidth={3}
              dot={{ fill: "#235347", r: 5 }}
              name="Real"
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#3a8470"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{ fill: "#3a8470", r: 5 }}
              name="Pronóstico"
            />
            <Line
              type="monotone"
              dataKey="upper"
              stroke="#8EB69B"
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
              name="Límite Superior"
            />
            <Line
              type="monotone"
              dataKey="lower"
              stroke="#8EB69B"
              strokeWidth={1}
              strokeDasharray="3 3"
              dot={false}
              name="Límite Inferior"
            />
          </RechartsLine>
        </ResponsiveContainer>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-forest-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-forest-700" />
            <p className="text-sm font-medium text-forest-600">MAE (Error Absoluto Medio)</p>
          </div>
          <p className="text-3xl font-bold text-forest-950">€245M</p>
        </Card>
        <Card className="border-forest-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-forest-700" />
            <p className="text-sm font-medium text-forest-600">MAPE (Error % Medio)</p>
          </div>
          <p className="text-3xl font-bold text-forest-950">3.2%</p>
        </Card>
        <Card className="border-forest-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="h-5 w-5 text-forest-700" />
            <p className="text-sm font-medium text-forest-600">R² (Bondad de Ajuste)</p>
          </div>
          <p className="text-3xl font-bold text-forest-950">0.94</p>
        </Card>
      </div>
    </div>
  )
}
