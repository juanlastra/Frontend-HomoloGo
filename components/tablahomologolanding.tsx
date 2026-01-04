"use client"
import { useEffect, useState } from "react"

type HomologationRow = {
  original: string
  homologado: string
  score: number
}

type HomologationExample = {
  title: string
  subtitle?: string
  data: HomologationRow[]
}

const examples: HomologationExample[] = [
  {
    title: "Homologa medicamentos",
    subtitle: "Principios activos y nombres comerciales",
    data: [
      { original: "VITAMINA B1", homologado: "VITAMINA B1", score: 1.0 },
      { original: "APROSTADIL", homologado: "ALPROSTADILO", score: 0.94 },
      { original: "FULVERANT", homologado: "FULVESTRANTE", score: 0.92 },
      { original: "GEMFIBROZIL", homologado: "GEMFIBROZILO", score: 0.97 },
      { original: "VORICONAZOLE", homologado: "VORICONAZOL", score: 0.97 },
    ],
  },
  {
    title: "Homologa municipios",
    subtitle: "Nombres con abreviaciones y errores comunes",
    data: [
      { original: "Soacha Cund", homologado: "Soacha", score: 0.95 },
      { original: "Itagui", homologado: "Itagüí", score: 0.97 },
      { original: "Envigado Ant", homologado: "Envigado", score: 0.96 },
      { original: "Dos Quebradas", homologado: "Dosquebradas", score: 0.94 },
      { original: "San Andres Isla", homologado: "San Andrés", score: 0.95 },
    ],
  },
  {
    title: "Homologa nombres de personas",
    subtitle: "Acentos, iniciales y nombres incompletos",
    data: [
      { original: "Juan Camilo Perez", homologado: "Juan Camilo Pérez", score: 0.98 },
      { original: "Maria Fernanda Rios", homologado: "María Fernanda Ríos", score: 0.97 },
      { original: "Carlos Andres G.", homologado: "Carlos Andrés González", score: 0.92 },
      { original: "Luisa F Montoya", homologado: "Luisa Fernanda Montoya", score: 0.91 },
      { original: "Jose L Orozco", homologado: "José Luis Orozco", score: 0.94 },
    ],
  },
  {
    title: "Homologa empresas",
    subtitle: "Razones sociales y variaciones legales",
    data: [
      { original: "Ecopetrol S.A", homologado: "Ecopetrol S.A.", score: 0.99 },
      { original: "Bancolombia SA", homologado: "Bancolombia S.A.", score: 0.98 },
      { original: "Almacenes Exito", homologado: "Almacenes Éxito S.A.", score: 0.96 },
      { original: "Grupo Aval", homologado: "Grupo Aval Acciones y Valores", score: 0.93 },
    ],
  },
]

export default function HomologationTableGallery() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % examples.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const example = examples[current]

  return (
    <section className="relative py-20">
 
      {/* Header */}
      <div className="text-center mb-2">
        <h2 className="text-4xl font-bold tracking-tight text-slate-900">
          Casos de <span className="text-indigo-600">Uso</span>
        </h2>
      </div>

      {/* Card */}
      <div
        key={current}
        className="
          max-w-4xl mx-auto
          bg-white rounded-2xl shadow-xl
          border border-slate-200
          p-6
          transition-all duration-700 ease-out
        "
      >
        {/* Card header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h4 className="text-lg font-semibold text-slate-900">
              {example.title}
            </h4>
            {example.subtitle && (
              <p className="text-sm text-slate-500 mt-1">
                {example.subtitle}
              </p>
            )}
          </div>

          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            Ejemplo automático
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2 text-left font-medium">
                  Original
                </th>
                <th className="px-3 py-2 text-left font-medium">
                  Homologado
                </th>
                <th className="px-3 py-2 text-right font-medium">
                  Score
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {example.data.map((row, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="px-3 py-2 text-slate-600">
                    {row.original}
                  </td>

                  <td className="px-3 py-2 font-medium text-slate-900">
                    {row.homologado}
                  </td>

                  <td className="px-3 py-2 text-right">
                    <span
                      className={`
                        inline-flex items-center rounded-full px-2 py-1
                        text-xs font-semibold
                        ${
                          row.score >= 0.9
                            ? "bg-emerald-50 text-emerald-700"
                            : row.score >= 0.8
                            ? "bg-amber-50 text-amber-700"
                            : "bg-rose-50 text-rose-700"
                        }
                      `}
                    >
                      {row.score.toFixed(2)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Indicador */}
      <div className="mt-6 flex justify-center gap-2">
        {examples.map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current
                ? "bg-indigo-600 w-6"
                : "bg-slate-300 w-2"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
