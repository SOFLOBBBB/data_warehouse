"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from "recharts"

const data = [
  { quarter: "Q1 2022", ingresos: 6800, gastos: 5200, margen: 23.5 },
  { quarter: "Q2 2022", ingresos: 7100, gastos: 5400, margen: 23.9 },
  { quarter: "Q3 2022", ingresos: 7500, gastos: 5600, margen: 25.3 },
  { quarter: "Q4 2022", ingresos: 8900, gastos: 6500, margen: 27.0 },
  { quarter: "Q1 2023", ingresos: 7200, gastos: 5300, margen: 26.4 },
  { quarter: "Q2 2023", ingresos: 7600, gastos: 5500, margen: 27.6 },
  { quarter: "Q3 2023", ingresos: 8100, gastos: 5800, margen: 28.4 },
  { quarter: "Q4 2023", ingresos: 9800, gastos: 6900, margen: 29.6 },
]

export function RevenueChart() {
  return (
    <Card className="border-forest-200 bg-white p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-forest-950 mb-1">Ingresos vs Gastos</h3>
          <p className="text-sm text-forest-600">Evolución trimestral con margen operativo</p>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="quarter" stroke="#5a9d88" style={{ fontSize: "12px" }} />
            <YAxis
              yAxisId="left"
              stroke="#5a9d88"
              style={{ fontSize: "12px" }}
              label={{ value: "Millones €", angle: -90, position: "insideLeft", style: { fontSize: "12px" } }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#5a9d88"
              style={{ fontSize: "12px" }}
              label={{ value: "Margen %", angle: 90, position: "insideRight", style: { fontSize: "12px" } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="ingresos" fill="#235347" radius={[8, 8, 0, 0]} />
            <Bar yAxisId="left" dataKey="gastos" fill="#8EB69B" radius={[8, 8, 0, 0]} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="margen"
              stroke="#3a8470"
              strokeWidth={3}
              dot={{ fill: "#3a8470", r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  )
}
