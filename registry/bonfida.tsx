// Bonfida logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDMwMDFhIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIj48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMy4xIiBkPSJNMTI0LjggMzguNVY3OW03NS4yIDg5LTM0LjItMjAuM001MS4xIDE2OGwzNC4zLTIwLjMiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSI2LjIiIGQ9Im0xMjQuOCAxMjQuOC00MC0yMy4yIDQwLTIzLjEgNDAgMjMuMnoiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iNi4yIiBkPSJtMTI0LjggMTcwLjktNDAtMjN2LTQ2LjNsNDAgMjMuMnptMCAwIDQwLTIzdi00Ni4ybC00MCAyM3oiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLXdpZHRoPSI5LjIiIGQ9Ik0xOTguNyAxNjhWODEuNmwtNzQtNDMtNzMuOSA0M1YxNjhsNzQgNDMuMXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTI0LjggMTI0LjktMi40IDQgMi4zIDEuMyAyLjQtMS4zek00OC42IDg1LjhsNzMuOCA0MyA0LjctNy45LTczLjgtNDN6bTc4LjUgNDMgNzQtNDMtNC42LTgtNzQgNDMuMXoiLz48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjkuMiIgZD0iTTEyNC44IDEyNC45VjIxMSIvPjwvZz48L3N2Zz4K";

export type BonfidaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bonfida, brand colour #03001A. */
export function BonfidaLogo({ size = 48, alt = "Bonfida", style, ...props }: BonfidaLogoProps) {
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

export default BonfidaLogo;
