// Hunyuan logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjI4IC0wLjYyIDMxLjAzIDMxLjI0Ij48dGl0bGU+SHVueXVhbjwvdGl0bGU+PHBhdGggZmlsbD0iI2IzZGRmMiIgZD0iTTE1LjIzIDMwYzguMjMgMCAxNC45LTYuNzIgMTQuOS0xNVMyMy40NiAwIDE1LjIzIDAgLjMzIDYuNzIuMzMgMTUgNyAzMCAxNS4yMiAzMCIvPjxwYXRoIGZpbGw9IiMwMDUzZTAiIGQ9Ik0xNS4yMyAzMGE3LjQ3IDcuNDcgMCAwIDAgNy40NS03LjVjMC00LjE0LTMuMzMtNy41LTcuNDUtNy41YTcuNDcgNy40NyAwIDAgMC03LjQ1IDcuNWMwIDQuMTQgMy4zNCA3LjUgNy40NSA3LjUiLz48bWFzayBpZD0iaHVueXVhbi1hIiB3aWR0aD0iMzEiIGhlaWdodD0iMzAiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHN0eWxlPSJtYXNrLXR5cGU6bHVtaW5hbmNlIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTUuMjMgMzBjOC4yMyAwIDE0LjktNi43MiAxNC45LTE1UzIzLjQ3IDAgMTUuMjQgMCAuMzMgNi43Mi4zMyAxNSA3IDMwIDE1LjIzIDMwIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjaHVueXVhbi1hKSI+PHBhdGggZmlsbD0iIzAwNTNlMCIgZD0iTTE1LjIzIDMwaDE0LjlWMGgtMTQuOXoiLz48L2c+PHBhdGggZmlsbD0iI2IzZGRmMiIgZD0iTTE1LjIzIDE1YTcuNDcgNy40NyAwIDAgMCA3LjQ1LTcuNWMwLTQuMTQtMy4zMy03LjUtNy40NS03LjVhNy40NyA3LjQ3IDAgMCAwLTcuNDUgNy41YzAgNC4xNCAzLjM0IDcuNSA3LjQ1IDcuNSIvPjxwYXRoIGZpbGw9IiMyYWI5ZmYiIGQ9Ik0xNS4zNyAwYTUuODQgNS44NCAwIDAgMSAxLjIzIDExLjVoLjA2YTUgNSAwIDAgMC0zLjk0IDQuOSA1IDUgMCAwIDAgNC45OCA1Yy43MiAwIDEuNjktLjE3IDIuMy0uNDQgMy45Ny0xLjYxIDYuNDctNS41IDYuNDctMTAuMDdBMTAuODUgMTAuODUgMCAwIDAgMTUuMzcgMG0xLjU4IDExLjQ0aC4wMXoiLz48cGF0aCBmaWxsPSIjMDA1M2UwIiBkPSJNNC4yIDE4LjljMC0zLjAzIDEuMjEtNS43OCAzLjE3LTcuNzhhMy4xNCAzLjE0IDAgMCAwLTIuMy01LjI3Yy0xLjIgMC0yLjI0LjY5LTIuNzYgMS42OUExNSAxNSAwIDAgMCAuMzMgMTVjMCA4LjEgNi4zNiAxNC42OCAxNC4zMyAxNC45OUExMS4wNyAxMS4wNyAwIDAgMSA0LjIgMTguOU0yLjE3IDcuODVsLS4wMy4wNnptMTIuNSAyMi4xMy41Ni4wMnoiLz48cGF0aCBmaWxsPSIjZWNlY2VlIiBkPSJNMTUuMzggMGE1LjggNS44IDAgMCAxIDUuNjUgNS44M2MwIDIuNjgtMS44MyA1LTQuNDIgNS42N2E1IDUgMCAwIDAtMy43OCAzLjlzMS4wNi0uNCAyLjM4LS40aC4wMmE3LjQ3IDcuNDcgMCAwIDAgNy40NS03LjUgNy40NSA3LjQ1IDAgMCAwLTcuMy03LjUiLz48L3N2Zz4K";

export type HunyuanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Hunyuan, brand colour #0053E0. */
export function HunyuanLogo({ size = 48, alt = "Hunyuan", style, ...props }: HunyuanLogoProps) {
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

export default HunyuanLogo;
