// Google Keep logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyNiI+PHRpdGxlPkdvb2dsZSBLZWVwPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1rZWVwLWEiIHgxPSI3MS44IiB4Mj0iMTU2LjgiIHkxPSIxNDgiIHkyPSI4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMSIgc3RvcC1jb2xvcj0iI2ZmZTkyMSIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiNmZGQzMTMiLz48c3RvcCBvZmZzZXQ9Ii45IiBzdG9wLWNvbG9yPSIjZmZiZTAwIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1rZWVwLWMiIHgxPSI5NiIgeDI9Ijk2IiB5MT0iMTQwIiB5Mj0iOCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjIiIHN0b3AtY29sb3I9IiNmZmU5MjEiLz48c3RvcCBvZmZzZXQ9Ii42IiBzdG9wLWNvbG9yPSIjZmVjNzAwIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmZiZTAwIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1rZWVwLWYiIHgxPSI5NiIgeDI9Ijk2IiB5MT0iNTEuMiIgeTI9IjE0Mi45IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMSIgc3RvcC1jb2xvcj0iI2ZmYjhkZCIgc3RvcC1vcGFjaXR5PSIwIi8+PHN0b3Agb2Zmc2V0PSIuNyIgc3RvcC1jb2xvcj0iI2ZmYjVlOCIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iZ29vZ2xlLWtlZXAtZCIgd2lkdGg9IjIwMy4yIiBoZWlnaHQ9IjIzNS4yIiB4PSItNS42IiB5PSI2LjQiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9IkJhY2tncm91bmRJbWFnZUZpeCIgcmVzdWx0PSJzaGFwZSIvPjxmZUdhdXNzaWFuQmx1ciByZXN1bHQ9ImVmZmVjdDFfZm9yZWdyb3VuZEJsdXJfMzc0ODdfMTY4OTYiIHN0ZERldmlhdGlvbj0iMjguOCIvPjwvZmlsdGVyPjxmaWx0ZXIgaWQ9Imdvb2dsZS1rZWVwLWUiIHdpZHRoPSI4OCIgaGVpZ2h0PSIxNDAiIHg9IjUyIiB5PSI1OCIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiPjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+PGZlQmxlbmQgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+PGZlR2F1c3NpYW5CbHVyIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl8zNzQ4N18xNjg5NiIgc3RkRGV2aWF0aW9uPSI2Ii8+PC9maWx0ZXI+PC9kZWZzPjxtYXNrIGlkPSJnb29nbGUta2VlcC1iIiB3aWR0aD0iMTQwIiBoZWlnaHQ9IjE0MCIgeD0iMjYiIHk9IjgiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLWtlZXAtYSkiIGQ9Ik0xNjYgNzhhNzAgNzAgMCAwIDEtMzggNjJjLTkuNiA1LTIwLjUgOC0zMiA4cy0yMi40LTMtMzItOGE3MCA3MCAwIDEgMSAxMDItNjIiLz48L21hc2s+PGcgbWFzaz0idXJsKCNnb29nbGUta2VlcC1iKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQ3LjUgLTE0LjYpc2NhbGUoMS44Mjg1NykiPjxjaXJjbGUgY3g9Ijk2IiBjeT0iNzgiIHI9IjcwIiBmaWxsPSJ1cmwoI2dvb2dsZS1rZWVwLWMpIi8+PGcgZmlsdGVyPSJ1cmwoI2dvb2dsZS1rZWVwLWQpIj48cGF0aCBmaWxsPSIjZmRmZDZkIiBkPSJNNTIgMTI0YzAtMzguMSAxNC44LTYwIDQ0LTYwczQ0IDIxLjkgNDQgNjBjMCAzMy4xLTE5LjcgNjAtNDQgNjBzLTQ0LTI2LjktNDQtNjAiLz48L2c+PGcgZmlsdGVyPSJ1cmwoI2dvb2dsZS1rZWVwLWUpIj48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS1rZWVwLWYpIiBkPSJNNjQgMTAyYTMyIDMyIDAgMCAxIDY0IDB2NTJhMzIgMzIgMCAwIDEtNjQgMHoiLz48L2c+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTc4IDEyN2ExMyAxMyAwIDAgMSAxMy0xM2gxMGExMyAxMyAwIDEgMSAwIDI2SDkxYTEzIDEzIDAgMCAxLTEzLTEzIi8+PC9nPjxnIG1hc2s9InVybCgjZ29vZ2xlLWtlZXAtZykiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC00Ny41IC0xNC42KXNjYWxlKDEuODI4NTcpIj48cGF0aCBmaWxsPSIjZjZhMTAwIiBkPSJNOTYgNTZjLTE4LjQgMC0zMiAxNC40LTMyIDMzLjZ2NjIuOGMwIDE5LjIgMTMuNiAzMy42IDMyIDMzLjZzMzItMTQuNCAzMi0zMy42Vjg5LjZDMTI4IDcwLjQgMTE0LjQgNTYgOTYgNTYiLz48L2c+PG1hc2sgaWQ9Imdvb2dsZS1rZWVwLWciIHdpZHRoPSI4MCIgaGVpZ2h0PSI0NiIgeD0iNTYiIHk9IjE0MCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgc3R5bGU9Im1hc2stdHlwZTphbHBoYSI+PHBhdGggZmlsbD0iI2ZmYmUwMCIgZD0iTTU2IDE0MGg4MHY0Nkg1NnoiLz48L21hc2s+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC45IDBDNCAwIDMuMjguNzMgMy4yOCAxLjY0djIwLjcyYzAgLjkuNzQgMS42NCAxLjY0IDEuNjRIMTkuMWMuOSAwIDEuNjQtLjczIDEuNjQtMS42NFY2LjVoLTYuNVYwem05LjgzIDB2Nmg2em0tMi43NiA4LjIzYy4yMiAwIC41Ny4wMy43Ny4wN3MuNTcuMTkuODQuMzFhMy42IDMuNiAwIDAgMSAxLjc3IDIuMWMuMTcuNS4xOSAxLjMzLjA1IDEuODZhNCA0IDAgMCAxLTEuMjggMS45NWwtLjI1LjJIMTJjLTIuMTMgMC0xLjkzLjAzLTIuNDctLjVhMy40IDMuNCAwIDAgMS0uOTktMS44NSAzLjMgMy4zIDAgMCAxIC4zMi0yLjJjLjItLjQuMy0uNTYuNjUtLjlhMy40IDMuNCAwIDAgMSAyLjQ2LTEuMDRtLTEuODcgNy44NmgzLjc5djEuMzNIMTAuMXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GoogleKeepLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Keep, brand colour #FFBB00. */
export function GoogleKeepLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Keep", style, ...props }: GoogleKeepLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default GoogleKeepLogo;
