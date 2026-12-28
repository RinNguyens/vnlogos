// Silk Nodes logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InNpbGstbm9kZXMtYSIgeDE9IjQwIiB5MT0iMCIgeDI9IjQ3MiIgeTI9IjUxMiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzM4RDJGNSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZFOTVGQiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiByeD0iMTEyIiBmaWxsPSJ1cmwoI3NpbGstbm9kZXMtYSkiLz48cmVjdCB4PSIxNDAuNzAwIiB5PSIxMzIuMjAwIiB3aWR0aD0iMjMwLjYwMCIgaGVpZ2h0PSIyMzAuNjAwIiByeD0iNDYuNTAwIiBmaWxsPSIjZmZmIiB0cmFuc2Zvcm09InJvdGF0ZSg0NSAyNTYgMjQ3LjUwMCkiLz48L3N2Zz4=";

export type SilkNodesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Silk Nodes, brand colour #38D2F5. */
export function SilkNodesLogo({ size = 48, alt = "Silk Nodes", style, ...props }: SilkNodesLogoProps) {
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

export default SilkNodesLogo;
