// Solstice logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMC4zIDI0OS44IDI0OS44Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InNvbHN0aWNlLWcwIiB4MT0iMCIgeDI9IjAiIHkxPSI5NS43IiB5Mj0iMTk0LjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlNTlkYjAiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjZWNhMDhmIi8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2YzYTQ2ZiIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNmYWE3NGUiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjZjM5NTQ0Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWQ4NDNhIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InNvbHN0aWNlLWcxIiB4MT0iMCIgeDI9IjAiIHkxPSI1NSIgeTI9IjkyLjgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNhYWMxZGMiLz48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjYjliN2Q1Ii8+PHN0b3Agb2Zmc2V0PSIuNCIgc3RvcC1jb2xvcj0iI2M3YWRjZiIvPjxzdG9wIG9mZnNldD0iLjYiIHN0b3AtY29sb3I9IiNkN2EyYzkiLz48c3RvcCBvZmZzZXQ9Ii44IiBzdG9wLWNvbG9yPSIjZTM5YWMxIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTQ5ZGI0Ii8+PC9saW5lYXJHcmFkaWVudD48Y2xpcFBhdGggaWQ9InNvbHN0aWNlLWMiPjxjaXJjbGUgY3g9IjEyNC45IiBjeT0iMTI1LjEiIHI9IjEyNC45Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI0LjkiIGN5PSIxMjUuMSIgcj0iMTI0LjkiIGZpbGw9IiMxZDFhNTQiLz48ZyBjbGlwLXBhdGg9InVybCgjc29sc3RpY2UtYykiPjxwYXRoIGZpbGw9InVybCgjc29sc3RpY2UtZzApIiBkPSJtMTI0IDk0LjMtNy4yIDE2LjYtMzYuOSA4NS40Yy4yLjMgMjggLjMgMjguMy0uMWw1LjctMTIuOCAxMS42LTI2LjggMjctNjIuMXEuMy0uNS0uMi0uOGMtLjQtLjQtMi0uNS0xNC4xLS41aC0xMy42em0tNTUuOC0uOGMtLjMuMyAwIDMuMy41IDUuNCAyLjIgMTEuMiA5LjggMjEgMjAgMjYuMyAxLjMuNiAyLjQgMSAyLjUuOXMyLTQuMSA0LTguOGw2LjctMTUuNGMzLjYtOC40IDMuNC03LjkgMy04LjNzLTM2LjUtLjUtMzYuNy0uMW04OS42IDMwLjhhMzYxNCAzNjE0IDAgMCAwLTI4IDY0IDkwIDkwIDAgMCAwLTMuMiA4Yy4zLjQgMjAuMS4zIDIzLS4yYTM3LjcgMzcuNyAwIDAgMCAxMS03MS4yYy0yLjctMS4zLTIuNS0xLjMtMi44LS43Ii8+PHBhdGggZmlsbD0idXJsKCNzb2xzdGljZS1nMSkiIGQ9Ik05OS45IDU0LjFhMzcuNyAzNy43IDAgMCAwLTMyIDM4LjhsLjIgMS4zaDE4LjNsMTguNS4xYy4xIDAgLjgtMS4zIDEuNS0zbDguOC0yMCA3LjQtMTcuNGMtLjItLjMtMjAuNS0uMS0yMi43LjJtNDEuNyAwLTE3LjIgMzkuNHEwIC40LjMuNmMuMSAwIDYuNS4yIDE0LjEuMmgxMy44bDItNC43IDguNy0yMEEzNDUgMzQ1IDAgMCAwIDE3MCA1NGMtLjMtLjQtMjgtLjMtMjguMyAwIi8+PC9nPjwvc3ZnPgo=";

export type SolsticeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Solstice, brand colour #1D1A54. */
export function SolsticeLogo({ size = 48, alt = "Solstice", style, ...props }: SolsticeLogoProps) {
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

export default SolsticeLogo;
