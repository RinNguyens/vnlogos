// XStable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIgZmlsbD0iIzA3MDgwOCIvPjxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0VGQkUxOCIgc3Ryb2tlLXdpZHRoPSI0MS43MDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTE3My44IDEyNy4xTDIxMS44IDE2NS4xTTM4NC45IDE3My44TDM0Ni45IDIxMS44TTE2NS4xIDMwMC4yTDEyNy4xIDMzOC4yTTMwMC4yIDM0Ni45TDMzOC4yIDM4NC45TTMzNy40MDAgMTI3LjgwMEwyNTYuMjAwIDIwOUwzODQuMzAwIDMzNy4zMDBNMTc0LjYwMCAzODQuMjAwTDI1NS44MDAgMzAzTDEyNy43MDAgMTc0LjcwMCIvPjwvc3ZnPg==";

export type XstableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** XStable, brand colour #EFBE18. */
export function XstableLogo({ size = 48, alt = "XStable", style, ...props }: XstableLogoProps) {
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

export default XstableLogo;
