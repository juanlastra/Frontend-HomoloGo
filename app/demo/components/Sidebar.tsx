// components/Sidebar.tsx
type View = "upload" | "preview" | "homologation"

type Props = {
  activeView: View
  onChange: (view: View) => void
  disabled?: boolean
}

export default function Sidebar({ activeView, onChange, disabled }: Props) {
  const items = [
    { key: "upload", label: "📄 Subir Excel" },
    { key: "preview", label: "💻 Vista previa" },
    { key: "homologation", label: "🔗 Homologación" },
  ]

  return (
    <aside className="w-72 bg-white border-r border-slate-200 p-6 flex flex-col text-black">
      <nav className="flex flex-col gap-2 flex-1">
        {items.map((item) => (
          <button
            key={item.key}
            disabled={disabled && item.key !== "upload"}
            onClick={() => onChange(item.key as View)}
            className={`px-4 py-2.5 rounded-xl text-left text-sm font-medium transition
              ${
                activeView === item.key
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }
              disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
