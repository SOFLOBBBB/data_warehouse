"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const data = [
  { year: "2019", crecimiento: 8.2 },
  { year: "2020", crecimiento: -28.0 },
  { year: "2021", crecimiento: 36.5 },
  { year: "2022", crecimiento: 17.5 },
  { year: "2023", crecimiento: 10.4 },
]

export function GrowthChart() {
  return (
    <Card className="border-forest-200 bg-white p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-forest-950 mb-1">Crecimiento Anual (YoY)</h3>
          <p className="text-sm text-forest-600">Variación interanual de ingresos</p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="year" stroke="#5a9d88" style={{ fontSize: "12px" }} />
            <YAxis
              stroke="#5a9d88"
              style={{ fontSize: "12px" }}
              label={{ value: "Crecimiento %", angle: -90, position: "insideLeft", style: { fontSize: "12px" } }}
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
            <Line
              type="monotone"
              dataKey="crecimiento"
              stroke="#235347"
              strokeWidth={3}
              dot={{ fill: "#235347", r: 6 }}
              name="Crecimiento YoY"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  )
}
