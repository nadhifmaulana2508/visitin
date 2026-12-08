import { ListFilter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/shared/search-input"

export function FilterBar({
  id = "search",
  value,
  onValueChange,
  onOpenFilters,
  placeholder = "Cari",
}: {
  id?: string
  value: string
  onValueChange: (value: string) => void
  onOpenFilters: () => void
  placeholder?: string
}) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <SearchInput
        id={id}
        aria-label={placeholder}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder={placeholder}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Buka filter"
        onClick={onOpenFilters}
      >
        <ListFilter aria-hidden="true" />
      </Button>
    </div>
  )
}
