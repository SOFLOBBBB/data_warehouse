"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Database, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { saveFinancials, saveDividends, hasData, type FinancialRecord, type DividendRecord } from "@/lib/db"

export default function DataPage() {
  const [loading, setLoading] = useState<{ financials: boolean; dividends: boolean }>({
    financials: false,
    dividends: false,
  })
  const [dataStatus, setDataStatus] = useState<{ financials: boolean; dividends: boolean }>({
    financials: false,
    dividends: false,
  })
  const { toast } = useToast()

  useEffect(() => {
    checkDataStatus()
  }, [])

  async function checkDataStatus() {
    const status = await hasData()
    setDataStatus(status)
  }

  async function handleFileUpload(type: "financials" | "dividends", event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    setLoading((prev) => ({ ...prev, [type]: true }))

    try {
      const Papa = (await import("papaparse")).default

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: async (results) => {
          try {
            if (type === "financials") {
              const records = results.data.map((row: any) => ({
                company_name: row.company_name || "",
                ticker: row.ticker || "",
                sector: row.sector || "",
                country: row.country || "",
                market: row.market || "",
                currency: row.currency || "",
                fiscal_period_end: row.fiscal_period_end || "",
                revenue: Number.parseFloat(row.revenue) || 0,
                net_income: Number.parseFloat(row.net_income) || 0,
                eps: Number.parseFloat(row.eps) || 0,
                fiscal_year: Number.parseInt(row.fiscal_year) || 0,
                fiscal_quarter: row.fiscal_quarter || "",
              })) as FinancialRecord[]

              await saveFinancials(records)
              toast({
                title: "Datos financieros cargados",
                description: `${records.length} registros importados correctamente`,
              })
            } else {
              const records = results.data.map((row: any) => ({
                company_name: row.company_name || "",
                ticker: row.ticker || "",
                sector: row.sector || "",
                country: row.country || "",
                market: row.market || "",
                currency: row.currency || "",
                ex_dividend_date: row.ex_dividend_date || "",
                pay_date: row.pay_date || "",
                dividend_amount: Number.parseFloat(row.dividend_amount) || 0,
                fiscal_year: Number.parseInt(row.fiscal_year) || 0,
              })) as DividendRecord[]

              await saveDividends(records)
              toast({
                title: "Datos de dividendos cargados",
                description: `${records.length} registros importados correctamente`,
              })
            }

            await checkDataStatus()
          } catch (error) {
            console.error("Error saving data:", error)
            toast({
              title: "Error",
              description: "No se pudieron guardar los datos",
              variant: "destructive",
            })
          } finally {
            setLoading((prev) => ({ ...prev, [type]: false }))
          }
        },
        error: (error) => {
          console.error("CSV parse error:", error)
          toast({
            title: "Error",
            description: "No se pudo leer el archivo CSV",
            variant: "destructive",
          })
          setLoading((prev) => ({ ...prev, [type]: false }))
        },
      })
    } catch (error) {
      console.error("File upload error:", error)
      toast({
        title: "Error",
        description: "Error al procesar el archivo",
        variant: "destructive",
      })
      setLoading((prev) => ({ ...prev, [type]: false }))
    }
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-white">
            <Database className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-forest-950">Gestión de Datos</h1>
            <p className="text-forest-600 text-lg">Carga y validación de datasets CSV</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-forest-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-100 text-forest-700">
              <Upload className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-forest-950">Datos Financieros</h3>
          </div>
          <p className="text-sm text-forest-600 mb-4">
            Cargue el archivo Financials_clean.csv con datos de ingresos, EBITDA, beneficio neto y EPS.
          </p>
          <label htmlFor="financials-upload">
            <Button
              className="w-full bg-forest-700 hover:bg-forest-800"
              disabled={loading.financials}
              onClick={() => document.getElementById("financials-upload")?.click()}
            >
              {loading.financials ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Cargando...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Cargar Financials CSV
                </>
              )}
            </Button>
          </label>
          <input
            id="financials-upload"
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => handleFileUpload("financials", e)}
          />
          <div className="mt-4 flex items-center gap-2 text-sm">
            {dataStatus.financials ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
                <span className="text-forest-700 font-medium">Datos cargados correctamente</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4 text-forest-400" />
                <span className="text-forest-600">No hay datos cargados</span>
              </>
            )}
          </div>
        </Card>

        <Card className="border-forest-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-100 text-forest-700">
              <Upload className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-forest-950">Datos de Dividendos</h3>
          </div>
          <p className="text-sm text-forest-600 mb-4">
            Cargue el archivo Dividends_clean.csv con historial de dividendos por acción y fechas de pago.
          </p>
          <label htmlFor="dividends-upload">
            <Button
              className="w-full bg-forest-700 hover:bg-forest-800"
              disabled={loading.dividends}
              onClick={() => document.getElementById("dividends-upload")?.click()}
            >
              {loading.dividends ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Cargando...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Cargar Dividends CSV
                </>
              )}
            </Button>
          </label>
          <input
            id="dividends-upload"
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => handleFileUpload("dividends", e)}
          />
          <div className="mt-4 flex items-center gap-2 text-sm">
            {dataStatus.dividends ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
                <span className="text-forest-700 font-medium">Datos cargados correctamente</span>
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4 text-forest-400" />
                <span className="text-forest-600">No hay datos cargados</span>
              </>
            )}
          </div>
        </Card>
      </div>

      {/* Data Mapping */}
      <Card className="border-forest-200 bg-white p-6">
        <h3 className="text-lg font-bold text-forest-950 mb-4">Mapeo de Columnas</h3>
        <p className="text-sm text-forest-600 mb-6">
          Configure la correspondencia entre las columnas de sus archivos CSV y el modelo de datos multidimensional.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-forest-800 mb-3">Dimensiones</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">Tiempo (Año/Trimestre)</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">Marca</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">País/Región</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-forest-800 mb-3">Medidas</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">Ingresos</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">EBITDA</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50 border border-forest-200">
                <span className="text-sm text-forest-700">Dividendo por Acción</span>
                <CheckCircle2 className="h-4 w-4 text-forest-600" />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Instructions */}
      <Card className="border-forest-200 bg-gradient-to-br from-forest-50 to-white p-6">
        <h3 className="text-lg font-bold text-forest-950 mb-3">Instrucciones</h3>
        <ul className="space-y-2 text-sm text-forest-700">
          <li className="flex items-start gap-2">
            <span className="text-forest-500 mt-0.5">•</span>
            <span>Los archivos CSV deben estar en formato UTF-8 con separador de coma o punto y coma</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-forest-500 mt-0.5">•</span>
            <span>Las fechas deben estar en formato YYYY-MM-DD</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-forest-500 mt-0.5">•</span>
            <span>Los datos se almacenan localmente en IndexedDB para persistencia</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}
