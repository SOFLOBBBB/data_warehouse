import {
  LayoutDashboard,
  TrendingUp,
  DollarSign,
  Database,
  LineChart,
  Upload,
  FileText,
  BookOpen,
  type LucideIcon,
} from "lucide-react"

export type NavigationItem = {
  name: string
  href: string
  icon: LucideIcon
  description?: string
  keywords?: string[]
}

export const navigationItems: NavigationItem[] = [
  {
    name: "Panel Principal",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Visión general de métricas clave y rendimiento financiero",
    keywords: ["dashboard", "inicio", "principal", "análisis", "kpi"],
  },
  {
    name: "Finanzas",
    href: "/financials",
    icon: TrendingUp,
    description: "Detalle de estados financieros y resultados trimestrales",
    keywords: ["finanzas", "ingresos", "beneficios", "financials"],
  },
  {
    name: "Dividendos",
    href: "/dividends",
    icon: DollarSign,
    description: "Historial de dividendos y rentabilidad para accionistas",
    keywords: ["dividendos", "yield", "pago", "rentabilidad"],
  },
  {
    name: "Análisis OLAP",
    href: "/olap",
    icon: Database,
    description: "Exploración multidimensional de ventas y márgenes",
    keywords: ["olap", "cubos", "multidimensional", "analítica"],
  },
  {
    name: "Predicción",
    href: "/predict",
    icon: LineChart,
    description: "Proyecciones y modelos predictivos de ingresos",
    keywords: ["forecast", "predicción", "proyección", "tendencia"],
  },
  {
    name: "Gestión de Datos",
    href: "/data",
    icon: Upload,
    description: "Carga y validación de datasets financieros",
    keywords: ["datos", "data", "csv", "importar", "cargar"],
  },
  {
    name: "Documentación",
    href: "/docs",
    icon: BookOpen,
    description: "Modelado del data warehouse y glosario de métricas",
    keywords: ["documentación", "docs", "ayuda", "manual"],
  },
  {
    name: "Informe Ejecutivo",
    href: "/report",
    icon: FileText,
    description: "Resumen ejecutivo y exportación de reportes",
    keywords: ["report", "informe", "pdf", "executive"],
  },
]

