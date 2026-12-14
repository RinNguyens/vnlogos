// /stats/login/: sign in to the private stats page. A plain form posted to the Worker, which checks
// the name and password (Worker secrets) and sets a session cookie; it works before any script runs.
import { useEffect, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { LogInIcon, TriangleAlertIcon } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { DrumMark } from "@/components/site/drum"

export const Route = createFileRoute("/stats_/login")({
  head: () => ({
    meta: [{ title: "Đăng nhập · Thống kê vnlogos" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: Login,
})

const NOTES: Record<string, [string, boolean]> = {
  "1": ["Sai tên đăng nhập hoặc mật khẩu.", true],
  rate: ["Thử quá nhiều lần. Đợi một phút rồi thử lại.", true],
  out: ["Đã đăng xuất.", false],
}

function Login() {
  // Read on the client: the page is one static file for every ?e= value.
  const [note, setNote] = useState<[string, boolean] | null>(null)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    const e = new URLSearchParams(location.search).get("e")
    if (e && e in NOTES) setNote(NOTES[e])
  }, [])

  return (
    <main className="grid min-h-dvh place-items-center bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_srgb,var(--gold)_10%,transparent),transparent_70%)] px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <DrumMark size={40} className="mx-auto text-gold" />
          <CardTitle className="mt-2 text-xl">Thống kê vnlogos</CardTitle>
          <CardDescription>Đăng nhập để xem lượt xem, lượt chép và tải.</CardDescription>
        </CardHeader>
        <CardContent>
          <form method="post" action="/stats/login" className="grid gap-4" onSubmit={() => setBusy(true)}>
            {note && (
              <Alert variant={note[1] ? "destructive" : "default"} role={note[1] ? "alert" : "status"}>
                {note[1] && <TriangleAlertIcon />}
                <AlertDescription>{note[0]}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="username">Tên đăng nhập</Label>
              <Input id="username" name="username" placeholder="Tên đăng nhập của bạn" autoComplete="username" autoCapitalize="none" spellCheck={false} required autoFocus />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" required />
            </div>
            <Button type="submit" className="mt-1 w-full" disabled={busy}>
              <LogInIcon /> {busy ? "Đang đăng nhập…" : "Đăng nhập"}
            </Button>
          </form>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            <a href="/" className="underline-offset-2 hover:text-foreground hover:underline">← vnlogos.com</a>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}
