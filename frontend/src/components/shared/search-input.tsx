import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function SearchInput({
  id = "search",
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input id={id} className="pl-10" type="search" {...props} />
    </div>
  )
}
