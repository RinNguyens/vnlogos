// Tadle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRhZGxlLWJnIiB4MT0iMCIgeDI9IjUxMiIgeTE9IjI1NiIgeTI9IjI1NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzg0NmVmOSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzZmNmVmOSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSJ1cmwoI3RhZGxlLWJnKSIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMzcuMSAxNTIuOGgzOC43bDE2LjItMjcuOWgtMzguNnptNDguNyAwaDM4LjZsMTYuMy0yNy45SDIwMnptLTc1LjcgNDYuOGgxMTIuNVYzODdoMzcuOVYxOTIuM2wxNi40LTI5LjcgMTAzLjQtLjcgMjEuNi0zN0gyNTUuMWwtMjEuNiAzNy43SDEzMS43eiIvPjwvc3ZnPgo=";

export type TadleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tadle, brand colour #6F6EF9. */
export function TadleLogo({ size = 48, alt = "Tadle", style, ...props }: TadleLogoProps) {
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

export default TadleLogo;
