"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const data = [
  { name: "Personal", value: 35, color: "#235347" },
  { name: "Logística", value: 25, color: "#3a8470" },
  { name: "Marketing", value: 18, color: "#5a9d88" },
  { name: "Tiendas", value: 15, color: "#8EB69B" },
  { name: "Otros", value: 7, color: "#b8d4c3" },
]

export function ExpenseDonut() {
  return (
    <Card className="border-forest-200 bg-white p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-forest-950 mb-1">Composición de Gastos</h3>
          <p className="text-sm text-forest-600">Distribución por categoría</p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  )
}
