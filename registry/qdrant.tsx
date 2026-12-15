// Qdrant logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPnFkcmFudDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJxZHJhbnQtYSIgeDE9IjgxLjYlIiB4Mj0iLTE4LjElIiB5MT0iNDQuOCUiIHkyPSI0NC44JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzM2NCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2M5MTU0MCIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzI0Mzg2YyIgZD0ibTIwMS4zIDI3MS43LTUuOS0xNjIuNS0xMC43LTQyLjggNzEuMyA3LjV2MTk2LjZsLTQzLjUgMjUuMXoiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJNMjU2IDczLjkgMjEyLjUgOTlsLTg5LjgtMTkuNy0xMDUuMiA0Mi44TDAgNzRsNjQtMzcgNjQtMzcgNjQgMzd6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0iTTAgNzMuOSA0My41IDk5bDI1LjMgNzUgODUuMSA2OC4yLTI1LjkgNTMuNC02NC0zNy02NC0zNi45eiIvPjxwYXRoIGZpbGw9IiMyNDM4NmMiIGQ9Ik0xNTYuOSAyMDIuOCAxMjggMjQ1LjN2NTAuM2w0MS0yMy42IDIxLTMxLjUiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJtMTI4IDE5NS4xLTQxLTcxIDguOS0yMy40IDMzLjUtMTYuMyAzOS41IDM5Ljh6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0ibTg3IDEyNC4yIDQxIDIzLjZ2NDcuM2wtMzcuOSAxLjYtMjIuOS0yOS4yeiIvPjxwYXRoIGZpbGw9IiMyNDM4NmMiIGQ9Im0xMjggMTQ3LjggNDEtMjMuNiAyNy44IDQ2LjQtMzMuNyAyNy44LTM1LjEtMy4zeiIvPjxwYXRoIGZpbGw9IiNkYzI0NGMiIGQ9Im0xNjkgMjcyIDQzLjUgMjMuNlY5OWwtNDIuMy0yNC4zTDEyOCA1MC4zIDg1LjggNzQuNyA0My41IDk5djk3LjZMODUuOCAyMjFsNDIuMiAyNC4zIDQxLTIzLjZ6bTAtMTAwLjYtNDEgMjMuNy00MS0yMy43di00Ny4ybDQxLTIzLjcgNDEgMjMuN3oiLz48cGF0aCBmaWxsPSJ1cmwoI3FkcmFudC1hKSIgZD0iTTEyOCAyNDUuNFYxOTVsLTQwLjctMjMuNHY1MC4xeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPnFkcmFudDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJxZHJhbnQtYSIgeDE9IjgxLjYlIiB4Mj0iLTE4LjElIiB5MT0iNDQuOCUiIHkyPSI0NC44JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzM2NCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2M5MTU0MCIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iIzNiNWNiMSIgZD0ibTIwMS4zIDI3MS43LTUuOS0xNjIuNS0xMC43LTQyLjggNzEuMyA3LjV2MTk2LjZsLTQzLjUgMjUuMXoiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJNMjU2IDczLjkgMjEyLjUgOTlsLTg5LjgtMTkuNy0xMDUuMiA0Mi44TDAgNzRsNjQtMzcgNjQtMzcgNjQgMzd6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0iTTAgNzMuOSA0My41IDk5bDI1LjMgNzUgODUuMSA2OC4yLTI1LjkgNTMuNC02NC0zNy02NC0zNi45eiIvPjxwYXRoIGZpbGw9IiMzYjVjYjEiIGQ9Ik0xNTYuOSAyMDIuOCAxMjggMjQ1LjN2NTAuM2w0MS0yMy42IDIxLTMxLjUiLz48cGF0aCBmaWxsPSIjNzU4OWJlIiBkPSJtMTI4IDE5NS4xLTQxLTcxIDguOS0yMy40IDMzLjUtMTYuMyAzOS41IDM5Ljh6Ii8+PHBhdGggZmlsbD0iI2IyYmZlOCIgZD0ibTg3IDEyNC4yIDQxIDIzLjZ2NDcuM2wtMzcuOSAxLjYtMjIuOS0yOS4yeiIvPjxwYXRoIGZpbGw9IiMzYjVjYjEiIGQ9Im0xMjggMTQ3LjggNDEtMjMuNiAyNy44IDQ2LjQtMzMuNyAyNy44LTM1LjEtMy4zeiIvPjxwYXRoIGZpbGw9IiNkYzI0NGMiIGQ9Im0xNjkgMjcyIDQzLjUgMjMuNlY5OWwtNDIuMy0yNC4zTDEyOCA1MC4zIDg1LjggNzQuNyA0My41IDk5djk3LjZMODUuOCAyMjFsNDIuMiAyNC4zIDQxLTIzLjZ6bTAtMTAwLjYtNDEgMjMuNy00MS0yMy43di00Ny4ybDQxLTIzLjcgNDEgMjMuN3oiLz48cGF0aCBmaWxsPSJ1cmwoI3FkcmFudC1hKSIgZD0iTTEyOCAyNDUuNFYxOTVsLTQwLjctMjMuNHY1MC4xeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgMTYuNSAzLjg5Ny0yLjI1di00LjVMMTIgNy41IDguMTAzIDkuNzV2NC41ek0xLjYwNyAxOCAxMiAyNGwzLjg5Ny0yLjI1di00LjVMMTIgMTkuNWwtNi40OTUtMy43NXYtNy41TDEyIDQuNWw2LjQ5NSAzLjc1djE1TDIyLjM5MyAyMVY2TDEyIDAgMS42MDcgNloiLz48L3N2Zz4K\") center / contain no-repeat";

export type QdrantLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qdrant, brand colour #DC244C. */
export function QdrantLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qdrant", style, ...props }: QdrantLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default QdrantLogo;
