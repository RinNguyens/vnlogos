// Forest Staking logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MDAgNjAwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZvcmVzdC1zdGFraW5nLWEiIHgxPSI0NSIgeTE9IjAiIHgyPSIzMDAiIHkyPSIwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNzRBODQxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOERCQjQyIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImZvcmVzdC1zdGFraW5nLWIiIHgxPSIzMDAiIHkxPSIwIiB4Mj0iNTU1IiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzhBQjg0MSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3QzUzRSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmb3Jlc3Qtc3Rha2luZy1jIiB4MT0iMCIgeTE9IjE1MyIgeDI9IjAiIHkyPSI0NDciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM3M0E2NDIiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM1Rjk3M0QiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgcng9IjEzMS4yNSIgZmlsbD0iIzAwMCIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM2IDM2KSBzY2FsZSguODgpIj48cGF0aCBmaWxsPSJ1cmwoI2ZvcmVzdC1zdGFraW5nLWEpIiBkPSJNMzAwIDdMNDUgMTUzTDkzIDE4MEwzMDAgNjJaIi8+PHBhdGggZmlsbD0idXJsKCNmb3Jlc3Qtc3Rha2luZy1iKSIgZD0iTTMwMCA3TDU1NSAxNTNMNTA3IDE4MEwzMDAgNjJaIi8+PHBhdGggZmlsbD0iIzlDQ0IzQiIgZD0iTTU1NSAxNTNMNTU1IDQ0N0w1MDcgNDIwTDUwNyAxODBaIi8+PHBhdGggZmlsbD0iI0IwRDE0NSIgZD0iTTU1NSA0NDdMNTA3IDQyMEwzNTIgNTA5TDM1MiA1NjJaIi8+PHBhdGggZmlsbD0idXJsKCNmb3Jlc3Qtc3Rha2luZy1jKSIgZD0iTTQ1IDE1M0w5MyAxODBMOTMgNDIwTDQ1IDQ0N1oiLz48cGF0aCBmaWxsPSIjNTU4RDNBIiBkPSJNNDUgNDQ3TDkzIDQyMEwyNzMgNTIzTDI3MyAzOTRMMzAwIDM5NEwzMDAgNTkyWiIvPjxwYXRoIGZpbGw9IiM2OEEwNDEiIGQ9Ik0zMDAgMzk0TDMyOCAzOTRMMzI4IDU3NkwzMDAgNTkyWiIvPjxwYXRoIGZpbGw9IiM1QTkyM0IiIGQ9Ik0zMDAgMTI3TDE2NSAyMDVMMjEzIDIzMkwzMDAgMTgxWiIvPjxwYXRoIGZpbGw9IiM2Q0ExNDIiIGQ9Ik0zMDAgMTI3TDQzNSAyMDVMMzg3IDIzMkwzMDAgMTgxWiIvPjxwYXRoIGZpbGw9IiM1QTkyM0IiIGQ9Ik0zMDAgMjEwTDE0MiAzMDJMMTk5IDMzNUwzMDAgMjc3WiIvPjxwYXRoIGZpbGw9IiM2Q0ExNDIiIGQ9Ik0zMDAgMjEwTDQ1OCAzMDJMNDAxIDMzNUwzMDAgMjc3WiIvPjxwYXRoIGZpbGw9IiM1QTkyM0IiIGQ9Ik0zMDAgMzA1TDEyNiA0MDdMMTg5IDQ0MkwyNzMgMzk0TDMwMCAzOTRaIi8+PHBhdGggZmlsbD0iIzZDQTE0MiIgZD0iTTMwMCAzMDVMNDc0IDQwN0w0MTEgNDQyTDMyNyAzOTRMMzAwIDM5NFoiLz48L2c+PC9zdmc+";

export type ForestStakingLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Forest Staking, brand colour #6CA142. */
export function ForestStakingLogo({ size = 48, alt = "Forest Staking", style, ...props }: ForestStakingLogoProps) {
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default ForestStakingLogo;
