// Keeps the stats page's numbers fresh: the live part (/stats/api/live) every five seconds, the whole
// board (/stats/api) every minute. Both stop while the tab is hidden and ask again at once when it is
// back. A failed call leaves what is on screen and tries again.
import { useEffect, useMemo, useState } from "react"
import { LIVE, poll } from "@/components/stats/poll"
import { fetchLive, fetchStats, keepGood, readStats, storeStats, withLive, type Board, type Live } from "@/lib/stats"

const FULL = 60_000

export type Feed = Live & { /** This browser's clock when the answer came. */ got: number }

export function useStats() {
  const [board, setBoard] = useState<Board | null>(null)
  const [live, setLive] = useState<Feed | null>(null)
  const [error, setError] = useState("")
  const [liveError, setLiveError] = useState("")
  useEffect(() => {
    let gone = false, last = readStats()
    if (last) setBoard(last)
    const stops = [
      poll(async () => {
        try {
          const got = await fetchLive()
          if (!gone) { setLive({ ...got, got: Date.now() }); setLiveError("") }
          return true
        } catch (e) { if (!gone) setLiveError((e as Error).message); return false }
      }, LIVE),
      poll(async () => {
        try {
          last = keepGood(last, await fetchStats())
          if (!gone) { setBoard(last); setError(""); storeStats(last) }
          return true
        } catch (e) { if (!gone) setError((e as Error).message); return false }
      }, FULL),
    ]
    return () => { gone = true; stops.forEach((s) => s()) }
  }, [])
  const data = useMemo(() => board && withLive(board, live), [board, live])
  return { data, live, error, liveError }
}
