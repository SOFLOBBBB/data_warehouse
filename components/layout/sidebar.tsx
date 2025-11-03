"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { navigationItems } from "@/lib/navigation"

const sidebarVariants = {
  hidden: { x: -280, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

const logoVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-forest-200 bg-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center border-b border-forest-200 px-6">
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <motion.div
              variants={logoVariants}
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-forest-700 to-forest-500 shadow-lg"
            >
              <TrendingUp className="h-6 w-6 text-white" />
            </motion.div>
            <div>
              <h1 className="text-lg font-bold text-forest-950">Inditex</h1>
              <p className="text-xs text-forest-600">Analytics</p>
            </div>
          </motion.div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <motion.div key={item.name} variants={itemVariants}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-forest-700 text-white shadow-lg shadow-forest-700/20"
                      : "text-forest-700 hover:bg-forest-50 hover:text-forest-900",
                  )}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <item.icon
                      className={cn(
                        "h-5 w-5 transition-transform duration-200",
                        isActive ? "scale-110" : "group-hover:scale-110",
                      )}
                    />
                  </motion.div>
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="ml-auto h-2 w-2 rounded-full bg-white"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <motion.div variants={itemVariants} className="border-t border-forest-200 p-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-xl bg-gradient-to-br from-forest-100 to-forest-50 p-4 shadow-sm"
          >
            <p className="mb-1 text-xs font-medium text-forest-900">Data Warehouse</p>
            <p className="text-xs text-forest-600">Análisis multidimensional OLAP</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.aside>
  )
}
