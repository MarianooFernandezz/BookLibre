export function ItemDetail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</div>
        <div className="text-sm font-bold text-gray-800">{value}</div>
    </div>
  )
}