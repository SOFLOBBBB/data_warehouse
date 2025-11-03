"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Printer } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { jsPDF } from "jspdf"

export default function ReportPage() {
  const { toast } = useToast()

  async function handleExportPDF() {
    try {
      const doc = new jsPDF()

      // Cover page
      doc.setFillColor(5, 31, 32)
      doc.rect(0, 0, 210, 297, "F")
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(32)
      doc.text("Inditex Analytics", 105, 120, { align: "center" })
      doc.setFontSize(18)
      doc.text("Análisis Financiero y Predictivo", 105, 140, { align: "center" })
      doc.setFontSize(12)
      doc.text("Data Warehouse & OLAP", 105, 160, { align: "center" })
      doc.text("Ejercicio Fiscal 2023", 105, 170, { align: "center" })

      // Page 2 - Executive Summary
      doc.addPage()
      doc.setTextColor(5, 31, 32)
      doc.setFontSize(20)
      doc.text("Resumen Ejecutivo", 20, 30)
      doc.setFontSize(11)
      doc.setTextColor(60, 60, 60)
      const summaryText =
        "El presente informe analiza los resultados financieros del Grupo Inditex utilizando técnicas avanzadas de Business Intelligence, incluyendo modelado multidimensional (OLAP) y forecasting predictivo.\n\nLos datos revelan un crecimiento sostenido en ingresos (+10.4% YoY) y una mejora significativa en rentabilidad, con un EBITDA de €5,266M (+12.8%) y un margen operativo del 18.6%."
      doc.text(summaryText, 20, 45, { maxWidth: 170 })

      // Page 3 - Key Findings
      doc.addPage()
      doc.setTextColor(5, 31, 32)
      doc.setFontSize(20)
      doc.text("Hallazgos Principales", 20, 30)
      doc.setFontSize(11)
      doc.setTextColor(60, 60, 60)

      const findings = [
        {
          title: "Crecimiento Robusto",
          text: "Los ingresos alcanzaron €28,288M con un crecimiento del 10.4% interanual.",
        },
        {
          title: "Mejora en Rentabilidad",
          text: "El margen operativo mejoró 1.2 puntos porcentuales hasta el 18.6%.",
        },
        {
          title: "Política de Dividendos Sostenible",
          text: "El dividendo por acción aumentó a €1.16 (+8.4%).",
        },
        {
          title: "Pronóstico Positivo",
          text: "El modelo predictivo proyecta ingresos de €34,000M para 2024.",
        },
      ]

      let yPos = 45
      findings.forEach((finding, index) => {
        doc.setFontSize(12)
        doc.setTextColor(35, 83, 71)
        doc.text(`${index + 1}. ${finding.title}`, 20, yPos)
        doc.setFontSize(10)
        doc.setTextColor(60, 60, 60)
        doc.text(finding.text, 25, yPos + 7, { maxWidth: 165 })
        yPos += 25
      })

      // Page 4 - Methodology
      doc.addPage()
      doc.setTextColor(5, 31, 32)
      doc.setFontSize(20)
      doc.text("Metodología", 20, 30)
      doc.setFontSize(11)
      doc.setTextColor(60, 60, 60)
      const methodText =
        "El análisis se basa en un modelo de Data Warehouse con esquema en estrella, implementando dos tablas de hechos (Financiero y Dividendo) conectadas a dimensiones de Tiempo, Geografía, Marca y Moneda.\n\nLas operaciones OLAP (Slice, Dice, Drill-down) permiten explorar los datos desde múltiples perspectivas, mientras que el módulo predictivo utiliza regresión lineal con componentes de tendencia y estacionalidad."
      doc.text(methodText, 20, 45, { maxWidth: 170 })

      // Page 5 - Conclusions
      doc.addPage()
      doc.setTextColor(5, 31, 32)
      doc.setFontSize(20)
      doc.text("Conclusiones", 20, 30)
      doc.setFontSize(11)
      doc.setTextColor(60, 60, 60)
      const conclusionText =
        "El Grupo Inditex demuestra una sólida posición financiera con crecimiento sostenido, mejora en márgenes y una política de dividendos equilibrada. La implementación de técnicas de Business Intelligence y análisis predictivo proporciona insights valiosos para la toma de decisiones estratégicas.\n\nLas proyecciones indican continuidad en la tendencia positiva, aunque se recomienda monitorear factores externos como la evolución macroeconómica y cambios en patrones de consumo."
      doc.text(conclusionText, 20, 45, { maxWidth: 170 })

      // Footer on last page
      doc.setFontSize(9)
      doc.setTextColor(100, 100, 100)
      doc.text("Generado por Inditex Analytics — Data Warehouse & Forecast", 105, 280, { align: "center" })
      doc.text(new Date().toLocaleDateString("es-ES"), 105, 285, { align: "center" })

      // Save PDF
      doc.save("Inditex_Analytics_Report.pdf")

      toast({
        title: "PDF exportado",
        description: "El informe se ha descargado correctamente",
      })
    } catch (error) {
      console.error("[v0] PDF export error:", error)
      toast({
        title: "Error",
        description: "No se pudo exportar el PDF",
        variant: "destructive",
      })
    }
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-white">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-forest-950">Informe Ejecutivo</h1>
            <p className="text-forest-600 text-lg">Reporte completo de análisis financiero</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-forest-300 text-forest-700 hover:bg-forest-50 bg-transparent"
            onClick={handlePrint}
          >
            <Printer className="h-4 w-4 mr-2" />
            Imprimir
          </Button>
          <Button className="bg-forest-700 hover:bg-forest-800" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" />
            Exportar PDF
          </Button>
        </div>
      </motion.div>

      {/* Report Content */}
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Cover */}
        <Card className="border-forest-200 bg-gradient-to-br from-forest-700 to-forest-600 p-12 text-white text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold mb-4">Inditex Analytics</h1>
            <p className="text-2xl mb-8 opacity-90">Análisis Financiero y Predictivo</p>
            <div className="h-px bg-white/30 mb-8" />
            <p className="text-lg opacity-75">Data Warehouse & OLAP</p>
            <p className="text-lg opacity-75">Ejercicio Fiscal 2023</p>
          </motion.div>
        </Card>

        {/* Executive Summary */}
        <Card className="border-forest-200 bg-white p-8">
          <h2 className="text-2xl font-bold text-forest-950 mb-4">Resumen Ejecutivo</h2>
          <p className="text-forest-700 leading-relaxed mb-4">
            El presente informe analiza los resultados financieros del Grupo Inditex utilizando técnicas avanzadas de
            Business Intelligence, incluyendo modelado multidimensional (OLAP) y forecasting predictivo.
          </p>
          <p className="text-forest-700 leading-relaxed">
            Los datos revelan un crecimiento sostenido en ingresos (+10.4% YoY) y una mejora significativa en
            rentabilidad, con un EBITDA de €5,266M (+12.8%) y un margen operativo del 18.6%.
          </p>
        </Card>

        {/* Key Findings */}
        <Card className="border-forest-200 bg-white p-8">
          <h2 className="text-2xl font-bold text-forest-950 mb-4">Hallazgos Principales</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-100 text-forest-700 font-bold text-sm flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-forest-900 mb-1">Crecimiento Robusto</h3>
                <p className="text-sm text-forest-700">
                  Los ingresos alcanzaron €28,288M con un crecimiento del 10.4% interanual, impulsados por la expansión
                  digital y la recuperación post-pandemia.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-100 text-forest-700 font-bold text-sm flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-forest-900 mb-1">Mejora en Rentabilidad</h3>
                <p className="text-sm text-forest-700">
                  El margen operativo mejoró 1.2 puntos porcentuales hasta el 18.6%, reflejando una gestión eficiente de
                  costes y economías de escala.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-100 text-forest-700 font-bold text-sm flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-forest-900 mb-1">Política de Dividendos Sostenible</h3>
                <p className="text-sm text-forest-700">
                  El dividendo por acción aumentó a €1.16 (+8.4%), manteniendo un payout ratio saludable del 68.2%, lo
                  que permite reinversión en el negocio.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-100 text-forest-700 font-bold text-sm flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-semibold text-forest-900 mb-1">Pronóstico Positivo</h3>
                <p className="text-sm text-forest-700">
                  El modelo predictivo proyecta un crecimiento continuado para 2024, con ingresos estimados de €34,000M
                  (+6.2% vs 2023).
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Methodology */}
        <Card className="border-forest-200 bg-white p-8">
          <h2 className="text-2xl font-bold text-forest-950 mb-4">Metodología</h2>
          <p className="text-forest-700 leading-relaxed mb-4">
            El análisis se basa en un modelo de Data Warehouse con esquema en estrella, implementando dos tablas de
            hechos (Financiero y Dividendo) conectadas a dimensiones de Tiempo, Geografía, Marca y Moneda.
          </p>
          <p className="text-forest-700 leading-relaxed mb-4">
            Las operaciones OLAP (Slice, Dice, Drill-down) permiten explorar los datos desde múltiples perspectivas,
            mientras que el módulo predictivo utiliza regresión lineal con componentes de tendencia y estacionalidad.
          </p>
          <div className="p-4 rounded-lg bg-forest-50 border border-forest-200">
            <p className="text-sm text-forest-700">
              <strong>Fuentes de datos:</strong> Financials_clean.csv y Dividends_clean.csv
            </p>
          </div>
        </Card>

        {/* Conclusions */}
        <Card className="border-forest-200 bg-white p-8">
          <h2 className="text-2xl font-bold text-forest-950 mb-4">Conclusiones</h2>
          <p className="text-forest-700 leading-relaxed mb-4">
            El Grupo Inditex demuestra una sólida posición financiera con crecimiento sostenido, mejora en márgenes y
            una política de dividendos equilibrada. La implementación de técnicas de Business Intelligence y análisis
            predictivo proporciona insights valiosos para la toma de decisiones estratégicas.
          </p>
          <p className="text-forest-700 leading-relaxed">
            Las proyecciones indican continuidad en la tendencia positiva, aunque se recomienda monitorear factores
            externos como la evolución macroeconómica y cambios en patrones de consumo.
          </p>
        </Card>

        {/* Footer */}
        <Card className="border-forest-200 bg-forest-50 p-6 text-center">
          <p className="text-sm text-forest-600">Generado por Inditex Analytics — Data Warehouse </p>
          <p className="text-xs text-forest-500 mt-1">
            {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </Card>
      </div>
    </div>
  )
}
