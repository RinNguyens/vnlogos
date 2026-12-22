// Aster logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzMiAzMiI+PGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiMwNDA0MDUiLz48cGF0aCBmaWxsPSJ1cmwoI2FzdGVyLXBhaW50MF9saW5lYXJfOTk2MF85KSIgZD0ibTExLjQ3IDI1LjQ4LjUtMi4yN0E0LjA2IDQuMDYgMCAwIDAgOCAxOC4zSDUuNzVjLjcxIDMuMTcgMi44NiA1LjggNS43MiA3LjE4Ii8+PHBhdGggZmlsbD0idXJsKCNhc3Rlci1wYWludDFfbGluZWFyXzk5NjBfOSkiIGQ9Ik0xMi40NiAyNS44OXExLjY3LjYgMy41NC42MWM1LjAxIDAgOS4yLTMuNSAxMC4yNS04LjJoLTYuODZhNi41NiA2LjU2IDAgMCAwLTYuNDEgNS4xN3oiLz48cGF0aCBmaWxsPSJ1cmwoI2FzdGVyLXBhaW50Ml9saW5lYXJfOTk2MF85KSIgZD0iTTI2LjQzIDE3LjI1cS4wNy0uNjIuMDctMS4yNWExMC41IDEwLjUgMCAwIDAtOS42NC0xMC40N2wtMS40NyA2LjhhNC4wNiA0LjA2IDAgMCAwIDMuOTcgNC45MnoiLz48cGF0aCBmaWxsPSJ1cmwoI2FzdGVyLXBhaW50M19saW5lYXJfOTk2MF85KSIgZD0iTTE1LjggNS41QTEwLjUgMTAuNSAwIDAgMCA1LjU3IDE3LjI1aDIuMzlhNi41NiA2LjU2IDAgMCAwIDYuNDEtNS4xOHoiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFzdGVyLXBhaW50MF9saW5lYXJfOTk2MF85IiB4MT0iMTYiIHgyPSIxNiIgeTE9Ii0xNi4yIiB5Mj0iMzcuOTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZlZGNlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTZiYzhiIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFzdGVyLXBhaW50MV9saW5lYXJfOTk2MF85IiB4MT0iMTYiIHgyPSIxNiIgeTE9Ii0xNi4yIiB5Mj0iMzcuOTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZlZGNlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTZiYzhiIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFzdGVyLXBhaW50Ml9saW5lYXJfOTk2MF85IiB4MT0iMTYiIHgyPSIxNiIgeTE9Ii0xNi4yIiB5Mj0iMzcuOTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZlZGNlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTZiYzhiIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImFzdGVyLXBhaW50M19saW5lYXJfOTk2MF85IiB4MT0iMTYiIHgyPSIxNiIgeTE9Ii0xNi4yIiB5Mj0iMzcuOTIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjZmZlZGNlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTZiYzhiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";

export type AsterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Aster, brand colour #040405. */
export function AsterLogo({ size = 48, alt = "Aster", style, ...props }: AsterLogoProps) {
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

export default AsterLogo;
