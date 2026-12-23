// Alaya AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImFsYXlhLWFpLWcwIiB4MT0iNzUuNCIgeDI9Ii05NS43IiB5MT0iLTg5LjgiIHkyPSIxMTQuMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzY0ZGI1NSIvPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiM1MWQwNTYiLz48c3RvcCBvZmZzZXQ9Ii40IiBzdG9wLWNvbG9yPSIjNGVjNDY3Ii8+PHN0b3Agb2Zmc2V0PSIuNiIgc3RvcC1jb2xvcj0iIzQ5Y2U3YyIvPjxzdG9wIG9mZnNldD0iLjgiIHN0b3AtY29sb3I9IiM0NWQ4OTAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0MGUyYTUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSJ1cmwoI2FsYXlhLWFpLWcwKSIgZD0ibTgyLjYuMy0uOS4yLTEuOC4yLTMuNC43QTkzIDkzIDAgMCAwIC4zIDgyLjljLS40LjItLjQgODQgMCA4NC4ybC4zIDEuM2E5NSA5NSAwIDAgMCAzMy44IDYwLjkgOTUgOTUgMCAwIDAgNDguNSAyMC41Yy4yLjMgODQgLjMgODQuNSAwIC4zLS4yIDItLjUgMy43LS44YTkzIDkzIDAgMCAwIDc4LjctODEuNmMuMy0uMi4zLTg0LjQgMC04NC44cS0uMy0uMy0uNC0xLjJjLS4zLTIuNC0xLjYtOS4yLTIuNC0xMi4ybC0zLTkuNXEtNC41LTEwLjYtOS41LTE4LjJjLTIuOC00LjEtMi41LTMuOC02LThBOTQgOTQgMCAwIDAgMTY3LjMuMmMwLS4zLTg0LjUtLjMtODQuNyAwbTQ1IDU5LjdjNC45IDEuNyAxNS40IDExLjkgMjIuMyAyMS43bDIuNSAzLjVhMzIyIDMyMiAwIDAgMSAyNi42IDQ1LjYgNjQgNjQgMCAwIDEgMy41IDExLjJsLjYgMy42Yy43IDQuMi41IDkuNy0uNSAxNC43LTMuMSAxNC41LTE1IDI1LjUtMzIuNSAzMC0yLjguOC0zLjQuOC0zLjguNHEtLjMtLjItLjQtMTMuMWMtLjItMTEtLjItMTMtLjctMTQuNmEyMC42IDIwLjYgMCAwIDAtMzgtNS4zYy0yLjQgNC4zLTIuNyA2LjItMi43IDIxLjMgMCAxMi4xIDAgMTItMS4yIDEyLTEuNSAwLTgtMi0xMS43LTMuNkE0MyA0MyAwIDAgMSA3MS41IDE3MGMtNS4zLTkuNC02LTIxLTIuMi0zMy42IDMuNC0xMSAxOS4xLTM4LjcgMzEuMi01NC42IDktMTIgMTcuMi0yMCAyMi4zLTIxLjggMS43LS42IDMtLjYgNC44IDBtLTYgMzYuN2EyMiAyMiAwIDAgMC0xNi4yIDE0LjRjLTEgMy42LS45IDkuOS4zIDEyLjlhMjAuNSAyMC41IDAgMCAwIDI1LjUgMTNjOC44LTMgMTQuMi0xMC4xIDE0LjUtMTkuMS4zLTkuNS01LjEtMTcuMy0xNC4yLTIwLjVhMjcgMjcgMCAwIDAtOS45LS43Ii8+PC9zdmc+Cg==";

export type AlayaAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Alaya AI, brand colour #4EC665. */
export function AlayaAiLogo({ size = 48, alt = "Alaya AI", style, ...props }: AlayaAiLogoProps) {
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

export default AlayaAiLogo;
