import { Heart } from "lucide-react";
import { useHydratedSavedIds, useSaved } from "@/store/saved";
import { cn } from "@/lib/utils";

export function SaveButton({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const saved = useHydratedSavedIds().includes(id);
  const toggle = useSaved((s) => s.toggle);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved homes" : "Save this home"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(id);
      }}
      className={cn(
        "flex size-11 items-center justify-center rounded-md bg-foam/90 text-ink transition-colors duration-150 hover:bg-foam",
        className,
      )}
    >
      <Heart className={cn("size-4", saved && "fill-gulf text-gulf")} />
    </button>
  );
}
