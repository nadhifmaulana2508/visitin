const idr = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
})

export function CurrencyText({ value }: { value: number }) {
  return (
    <span className="font-semibold tracking-tight tabular-nums">
      {idr.format(value)}
    </span>
  )
}
