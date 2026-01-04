// hooks/useExcelProcessor.ts
import { useState } from "react"
import * as XLSX from "xlsx"

export function useExcelProcessor() {
  const [originalFile, setOriginalFile] = useState<File | null>(null)
  const [processedExcel, setProcessedExcel] = useState<Blob | null>(null)
  const [previewHeaders, setPreviewHeaders] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendExcel = async (file: File) => {
    setIsLoading(true)
    setError(null)
    setOriginalFile(file) //  Guardar el archivo

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("http://localhost:8080/analizar-excel", {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("Error backend")

      const blob = await res.blob()
      setProcessedExcel(blob)

      // leer columnas del excel devuelto
      const buffer = await blob.arrayBuffer()
      const workbook = XLSX.read(buffer, { type: "array" })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]

      const rows = XLSX.utils.sheet_to_json<any[]>(sheet, {
        header: 1,
        defval: "",
      })

      const headers = rows[0] || []
      setPreviewHeaders(headers)
    } catch {
      setError("Error procesando el archivo")
    } finally {
      setIsLoading(false)
    }
  }

  return {
    originalFile,
    processedExcel,
    previewHeaders,
    isLoading,
    error,
    sendExcel,
  }
}
