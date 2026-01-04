// components/HomologationConfig.tsx

import PreviewExcel from "./PreviewExcel"


type Props = {
  columns: string[]
  columnToHomologate: string
  keyColumn: string


  homologatedExcel?: Blob | null 
  onChangeHomologate: (col: string) => void
  onChangeKey: (col: string) => void

  options: {
    removeDuplicates: boolean
    normalizeText: boolean
    removeParenthesis: boolean
  }
  onToggleOption: (
    key: "removeDuplicates" | "normalizeText" | "removeParenthesis"
  ) => void

  onHomologate: () => void
  isLoading: boolean
}

export default function HomologationConfig({
  columns,
  columnToHomologate,
  keyColumn,
  homologatedExcel,
  onChangeHomologate,
  onChangeKey,
  options,
  onToggleOption,
  onHomologate,
  isLoading,
}: Props) {
  const isDisabled = !columnToHomologate || !keyColumn

  return (
    <div className="h-full flex gap-6">
      {/* PANEL IZQUIERDO */}
      <div className="w-80 border-r border-slate-200 pr-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">
          Configuración de homologación
        </h3>

        {/* Columna a homologar */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-slate-500 mb-2">
            Columna a homologar
          </label>

          <select
            value={columnToHomologate}
            onChange={(e) => onChangeHomologate(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2
                       bg-white text-black text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Seleccionar columna</option>
            {columns.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        {/* Columna base */}
        <div className="mb-8">
          <label className="block text-xs font-medium text-slate-500 mb-2">
            Columna base (clave)
          </label>

          <select
            value={keyColumn}
            onChange={(e) => onChangeKey(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2
                       bg-white text-black text-sm
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Seleccionar columna</option>
            {columns.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>

        {/* OPCIONES */}
        <div className="space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options.removeDuplicates}
              onChange={() => onToggleOption("removeDuplicates")}
              className="mt-1"
            />
            <div>
              <p className="text-sm font-medium text-slate-700">
                Eliminar duplicados antes de homologar
              </p>
              <p className="text-xs text-slate-500">
                Reduce significativamente el tiempo de homologación.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options.normalizeText}
              onChange={() => onToggleOption("normalizeText")}
              className="mt-1"
            />
            <div>
              <p className="text-sm font-medium text-slate-700">
                Eliminar tildes y acentos
              </p>
              <p className="text-xs text-slate-500">
                Normaliza textos como “Café” y “Cafe”.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={options.removeParenthesis}
              onChange={() => onToggleOption("removeParenthesis")}
              className="mt-1"
            />
            <div>
              <p className="text-sm font-medium text-slate-700">
                Eliminar texto entre paréntesis
              </p>
              <p className="text-xs text-slate-500">
                Elimina todo lo que esté dentro de paréntesis.
              </p>
            </div>
          </label>
        </div>

        {/* BOTÓN */}
        <button
          disabled={isDisabled || isLoading}
          onClick={onHomologate}
          className={`
            mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition
            ${
              isDisabled || isLoading
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }
          `}
        >
          {isLoading ? "Homologando..." : "Homologar"}
        </button>
      </div>

      {/* PANEL DERECHO */}
      <div className="flex-1 p-6 overflow-auto">
  {!homologatedExcel ? (
    <div className="h-full flex items-center justify-center text-slate-400 text-sm">
      Selecciona las columnas y opciones para iniciar la homologación
    </div>
  ) : (
    <PreviewExcel file={homologatedExcel} />
  )}
</div>

    </div>
  )
}
