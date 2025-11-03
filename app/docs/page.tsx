"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { BookOpen, Database, TrendingUp, FileText } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-700 text-white">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-forest-950">Documentación</h1>
            <p className="text-forest-600 text-lg">Guía técnica y metodología</p>
          </div>
        </div>
      </motion.div>

      {/* Overview */}
      <Card className="border-forest-200 bg-white p-8">
        <h2 className="text-2xl font-bold text-forest-950 mb-4">Introducción</h2>
        <p className="text-forest-700 leading-relaxed mb-4">
          Esta aplicación implementa un sistema de análisis financiero basado en conceptos de{" "}
          <strong>Data Warehousing</strong> y <strong>OLAP</strong> (Online Analytical Processing), combinado con
          modelos predictivos para forecasting de métricas clave del Grupo Inditex.
        </p>
        <p className="text-forest-700 leading-relaxed">
          El objetivo es proporcionar una plataforma integral para explorar datos financieros desde múltiples
          perspectivas, identificar tendencias y generar pronósticos basados en datos históricos.
        </p>
      </Card>

      {/* Architecture */}
      <Card className="border-forest-200 bg-white p-8">
        <div className="flex items-center gap-3 mb-4">
          <Database className="h-6 w-6 text-forest-700" />
          <h2 className="text-2xl font-bold text-forest-950">Modelo Multidimensional</h2>
        </div>
        <p className="text-forest-700 leading-relaxed mb-6">
          El sistema utiliza un esquema en estrella con dos tablas de hechos principales:
        </p>

        <div className="space-y-6">
          <div className="border-l-4 border-forest-500 pl-4">
            <h3 className="text-lg font-bold text-forest-900 mb-2">Hecho_Financiero</h3>
            <p className="text-sm text-forest-600 mb-3">
              Grano: Marca-País-Periodo (o Periodo total si no hay desagregación)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-forest-800 mb-2">Medidas:</p>
                <ul className="text-sm text-forest-700 space-y-1">
                  <li>• Ingresos</li>
                  <li>• EBITDA</li>
                  <li>• Margen Operativo</li>
                  <li>• Beneficio Neto</li>
                  <li>• EPS (Earnings Per Share)</li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-forest-800 mb-2">Dimensiones:</p>
                <ul className="text-sm text-forest-700 space-y-1">
                  <li>• Dim_Tiempo (Año, Trimestre, Mes)</li>
                  <li>• Dim_Marca (Zara, Bershka, etc.)</li>
                  <li>• Dim_Geografia (País, Región)</li>
                  <li>• Dim_Moneda</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-l-4 border-forest-400 pl-4">
            <h3 className="text-lg font-bold text-forest-900 mb-2">Hecho_Dividendo</h3>
            <p className="text-sm text-forest-600 mb-3">Grano: Periodo</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-forest-800 mb-2">Medidas:</p>
                <ul className="text-sm text-forest-700 space-y-1">
                  <li>• DPS (Dividendo por Acción)</li>
                  <li>• Importe Total</li>
                  <li>• Payout Ratio</li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-forest-800 mb-2">Dimensiones:</p>
                <ul className="text-sm text-forest-700 space-y-1">
                  <li>• Dim_Tiempo</li>
                  <li>• Dim_Moneda</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* OLAP Operations */}
      <Card className="border-forest-200 bg-white p-8">
        <h2 className="text-2xl font-bold text-forest-950 mb-4">Operaciones OLAP</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-lg bg-forest-50 border border-forest-200">
            <h3 className="text-lg font-bold text-forest-900 mb-2">Slice</h3>
            <p className="text-sm text-forest-700">
              Cortar el cubo por una dimensión específica (ej: solo datos de 2023)
            </p>
          </div>
          <div className="p-4 rounded-lg bg-forest-50 border border-forest-200">
            <h3 className="text-lg font-bold text-forest-900 mb-2">Dice</h3>
            <p className="text-sm text-forest-700">
              Seleccionar un subcubo con múltiples dimensiones (ej: Zara en España, 2022-2023)
            </p>
          </div>
          <div className="p-4 rounded-lg bg-forest-50 border border-forest-200">
            <h3 className="text-lg font-bold text-forest-900 mb-2">Drill-down</h3>
            <p className="text-sm text-forest-700">
              Navegar de un nivel agregado a uno más detallado (ej: Año → Trimestre → Mes)
            </p>
          </div>
        </div>
      </Card>

      {/* Predictive Model */}
      <Card className="border-forest-200 bg-white p-8">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-forest-700" />
          <h2 className="text-2xl font-bold text-forest-950">Modelo Predictivo</h2>
        </div>
        <p className="text-forest-700 leading-relaxed mb-4">
          El módulo de predicción utiliza{" "}
          <strong>Regresión Lineal con componentes de tendencia y estacionalidad</strong> para generar pronósticos.
        </p>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-forest-900 mb-2">Características del Modelo:</h3>
            <ul className="text-sm text-forest-700 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-forest-500 mt-0.5">•</span>
                <span>
                  <strong>Variables de entrada:</strong> Tendencia temporal + dummies de trimestre para capturar
                  estacionalidad
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-500 mt-0.5">•</span>
                <span>
                  <strong>Horizonte:</strong> Configurable de 1 a 8 trimestres
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-500 mt-0.5">•</span>
                <span>
                  <strong>Métricas de evaluación:</strong> MAE (Mean Absolute Error), MAPE (Mean Absolute Percentage
                  Error), R²
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-forest-500 mt-0.5">•</span>
                <span>
                  <strong>Intervalos de confianza:</strong> Se calculan límites superior e inferior para el pronóstico
                </span>
              </li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-forest-50 border border-forest-200">
            <p className="text-sm text-forest-700">
              <strong>Nota:</strong> El modelo actual es una implementación base. Se puede extender con ARIMA, Prophet o
              modelos de Machine Learning más avanzados.
            </p>
          </div>
        </div>
      </Card>

      {/* Glossary */}
      <Card className="border-forest-200 bg-white p-8">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="h-6 w-6 text-forest-700" />
          <h2 className="text-2xl font-bold text-forest-950">Glosario</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">EBITDA</h3>
            <p className="text-sm text-forest-700 mb-3">
              Earnings Before Interest, Taxes, Depreciation and Amortization
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">DPS</h3>
            <p className="text-sm text-forest-700 mb-3">Dividendo por Acción (Dividend Per Share)</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">Payout Ratio</h3>
            <p className="text-sm text-forest-700 mb-3">Porcentaje del beneficio neto distribuido como dividendos</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">YoY</h3>
            <p className="text-sm text-forest-700 mb-3">Year-over-Year, crecimiento interanual</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">CAGR</h3>
            <p className="text-sm text-forest-700 mb-3">
              Compound Annual Growth Rate, tasa de crecimiento anual compuesta
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-forest-900 mb-1">MAE</h3>
            <p className="text-sm text-forest-700 mb-3">Mean Absolute Error, error absoluto medio</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
