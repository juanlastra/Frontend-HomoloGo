"use client"

import { useState } from "react"
import Sidebar from "./components/Sidebar"
import UploadZone from "./components/UploadZone"
import PreviewExcel from "./components/PreviewExcel"
import HomologationConfig from "./components/optionsHomoloGo"
import { useExcelProcessor } from "./hooks/useExcelProcessor"

type View = "upload" | "preview" | "homologation"

export default function DemoPage() {
  const [activeView, setActiveView] = useState<View>("upload")

  const {
    processedExcel,
    previewHeaders,
    sendExcel,
    isLoading,
    error,
  } = useExcelProcessor()

  const [originalFile, setOriginalFile] = useState<File | null>(null)
  const [homologatedExcel, setHomologatedExcel] = useState<Blob | null>(null)

  const [columnToHomologate, setColumnToHomologate] = useState("")
  const [keyColumn, setKeyColumn] = useState("")

  const [options, setOptions] = useState({
    removeDuplicates: false,
    normalizeText: false,
    removeParenthesis: false,
  })

  const toggleOption = (key: keyof typeof options) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleFile = async (file: File) => {
    setOriginalFile(file)
    setHomologatedExcel(null)
    await sendExcel(file)
    setActiveView("preview")
  }

  const handleHomologate = async () => {
    if (!originalFile) return

    // 🔍 DEBUG FRONTEND
    console.log("HOMOLOGATE FRONTEND:", {
      columnToHomologate,
      keyColumn,
      options,
    })

    const formData = new FormData()
    formData.append("file", originalFile)

    // CAMPOS QUE EL BACKEND ESPERA
    formData.append("columna_homologar", columnToHomologate)
    formData.append("columna_clave", keyColumn)
    formData.append("opciones_homologo", JSON.stringify(options))

    try {
      const res = await fetch("http://localhost:8080/homologar-excel", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("Error backend")

      const blob = await res.blob()
      setHomologatedExcel(blob)

    } catch (err) {
      console.error(err)
      alert("Error al homologar")
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[url('/pagebg.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/50 to-white/40" />

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="h-16 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center px-6">
          <h1 className="text-xl font-bold text-black">
            Demo · Homolo<span className="text-indigo-600">Go</span>
          </h1>
        </header>

        <div className="flex flex-1">
          <Sidebar
            activeView={activeView}
            onChange={setActiveView}
            disabled={!processedExcel}
          />

          <section className="flex-1 p-6 overflow-auto">
            <div className="h-full rounded-3xl border bg-white shadow-sm p-8">

              {activeView === "upload" && (
                <UploadZone onFile={handleFile} />
              )}

              {activeView === "preview" && processedExcel && (
                <PreviewExcel file={processedExcel} />
              )}

              {activeView === "homologation" && processedExcel && (
                <HomologationConfig
                  columns={previewHeaders}
                  columnToHomologate={columnToHomologate}
                  keyColumn={keyColumn}
                  homologatedExcel={homologatedExcel}
                  onChangeHomologate={setColumnToHomologate}
                  onChangeKey={setKeyColumn}
                  options={options}
                  onToggleOption={toggleOption}
                  onHomologate={handleHomologate}
                  isLoading={isLoading}
                />
              )}

              {isLoading && <p className="mt-4">Procesando...</p>}
              {error && <p className="mt-4 text-red-600">{error}</p>}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
