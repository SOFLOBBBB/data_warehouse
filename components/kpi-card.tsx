"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: string
  change: number
  trend: "up" | "down"
  icon: LucideIcon
}

export function KpiCard({ title, value, change, trend, icon: Icon }: KpiCardProps) {
  const isPositive = trend === "up"

  return (
    <Card className="group relative overflow-hidden border-forest-200 bg-white p-6 transition-all duration-300 hover:shadow-xl hover:shadow-forest-700/10 hover:-translate-y-1">
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-100 text-forest-700 transition-all duration-300 group-hover:bg-forest-700 group-hover:text-white group-hover:scale-110">
            <Icon className="h-6 w-6" />
          </div>
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
              isPositive ? "bg-forest-100 text-forest-800" : "bg-red-50 text-red-700",
            )}
          >
            {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{Math.abs(change)}%</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-forest-600 mb-1">{title}</p>
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="text-3xl font-bold text-forest-950"
          >
            {value}
          </motion.p>
        </div>
      </div>
    </Card>
  )
}
