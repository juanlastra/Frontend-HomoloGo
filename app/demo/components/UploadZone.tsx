// components/UploadZone.tsx
type Props = {
  onFile: (file: File) => void
}

export default function UploadZone({ onFile }: Props) {
  return (
    <div
      onClick={() => document.getElementById("excel-upload")?.click()}

      onDragOver={(e) => {
        e.preventDefault()
        e.stopPropagation()
      }}

      onDrop={(e) => {
        e.preventDefault()
        e.stopPropagation()

        const file = e.dataTransfer.files?.[0]
        if (file) onFile(file)
      }}

      className="h-full w-full rounded-3xl border-2 border-dashed
                 flex flex-col items-center justify-center cursor-pointer
                 border-slate-300 bg-white hover:bg-slate-50"
    >
      <input
        id="excel-upload"
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) onFile(file)
        }}
      />

      <div className="text-4xl mb-4">📄</div>
      <p className="font-semibold text-slate-700">
        Arrastra tu Excel aquí
      </p>
    </div>
  )
}
