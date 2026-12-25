// The pill that says whether a private page is live, and how old its last answer is.
import { cn } from "@/lib/utils"
import { ago, useNow } from "@/components/stats/poll"

/** `got`: this browser's clock at the last good answer, 0 before the first. `idle`: said until then. */
export function LiveStatus({ got, error, idle = "Đang tải số liệu", className }: { got: number; error: string; idle?: string; className?: string }) {
  const now = useNow(), on = got > 0 && !error, age = now ? ago(now - got) : "vừa xong"
  return (
    <p className={cn("inline-flex items-center gap-2.5 rounded-full bg-muted font-semibold tabular-nums", className)} title={error || undefined}>
      <span className="relative size-2.5 flex-none">
        {on && <span className="absolute inset-0 animate-ping rounded-full bg-foreground opacity-50 [animation-duration:1.8s] motion-reduce:animate-none" />}
        <span className={cn("absolute inset-0 rounded-full", on ? "bg-foreground" : "border-2 border-muted-foreground")} />
      </span>
      {error ? `Mất kết nối, đang thử lại${got ? `. Số ${age}` : ""}` : got ? `Trực tiếp, cập nhật ${age}` : idle}
    </p>
  )
}

/** "12 giây trước", counting on by itself. */
export function Ago({ at }: { at: number }) {
  const now = useNow()
  return <>{now ? ago(now - at) : ""}</>
}
