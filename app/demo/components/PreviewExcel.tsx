// components/PreviewExcel.tsx
import * as XLSX from "xlsx"
import { useEffect, useState } from "react"

type Props = {
  file: Blob
}

export default function PreviewExcel({ file }: Props) {
  const [headers, setHeaders] = useState<string[]>([])
  const [rows, setRows] = useState<any[][]>([])

  useEffect(() => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer)
      const wb = XLSX.read(data, { type: "array" })
      const sheet = wb.Sheets[wb.SheetNames[0]]
      const json = XLSX.utils.sheet_to_json<any[]>(sheet, { header: 1 })

      setHeaders(json[0] as string[])
      setRows(json.slice(1, 50)) // preview
    }
    reader.readAsArrayBuffer(file)
  }, [file])

  return (
    <div className="overflow-auto">
      <table className="w-full text-sm border text-black">
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} className="border px-2 py-1 bg-slate-100">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border px-2 py-1">
                  {String(c ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
