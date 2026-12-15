// AWS EKS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIEt1YmVybmV0ZXMgU2VydmljZSAoRUtTKTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhd3MtZWtzLWEiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNjODUxMWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmOTAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2F3cy1la3MtYSkiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDkuOSAxMDMgMTI4IDEyOC40bDIzLjggMjcuN0gxNDNsLTIxLjMtMjQuOXYyNS42aC02LjR2LTU0LjRoNi40djIyLjRsMTkuOC0yMS44em01NC45IDUxLjNMMTc5LjIgMTM5di0zNi42cTAtMS44LTEuNi0yLjhsLTM2LjgtMjEuNHYtMzFsNjQgMzcuOHptNC44LTczLjktNzAuNC00MS42YTMgMyAwIDAgMC0zLjIgMCAzIDMgMCAwIDAtMS42IDIuOFY4MHEwIDEuOCAxLjYgMi44bDM2LjggMjEuNHYzNi42cTAgMS44IDEuNiAyLjdsMzIgMTkuMmEzIDMgMCAwIDAgMy4yIDAgMyAzIDAgMCAwIDEuNi0yLjdWODMuMnEwLTEuOC0xLjYtMi44TTEyOS40IDIxNGwtNzUtNDBWODVsNjQtMzcuOHYzMUw4NC43IDk5LjdhMyAzIDAgMCAwLTEuNSAyLjd2NTQuNHEuMSAyIDEuNyAyLjhsNDMgMjIuNHExLjYuOCAzIDBsNDEuOC0yMS41IDI1LjcgMTUuNHptNzctNDAuNy0zMi0xOS4yYTMgMyAwIDAgMC0zLS4xbC00MiAyMS42LTM5LjgtMjAuN3YtNTAuN2wzMy43LTIxLjVhMyAzIDAgMCAwIDEuNS0yLjdWNDEuNmEzIDMgMCAwIDAtMS42LTIuOCAzIDMgMCAwIDAtMy4yIDBMNDkuNiA4MC40YTMgMyAwIDAgMC0xLjYgMi44VjE3NnEuMSAyIDEuNyAyLjhsNzguMiA0MS42YTMgMyAwIDAgMCAzLjEgMGw3NS4zLTQxLjZhMyAzIDAgMCAwIDEuNy0yLjcgMyAzIDAgMCAwLTEuNi0yLjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVrcy1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBLdWJlcm5ldGVzIFNlcnZpY2UgKEVLUyk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0xNDkuOSAxMDMgMTI4IDEyOC40bDIzLjggMjcuN0gxNDNsLTIxLjMtMjQuOXYyNS42aC02LjR2LTU0LjRoNi40djIyLjRsMTkuOC0yMS44em01NC45IDUxLjNMMTc5LjIgMTM5di0zNi42cTAtMS44LTEuNi0yLjhsLTM2LjgtMjEuNHYtMzFsNjQgMzcuOHptNC44LTczLjktNzAuNC00MS42YTMgMyAwIDAgMC0zLjIgMCAzIDMgMCAwIDAtMS42IDIuOFY4MHEwIDEuOCAxLjYgMi44bDM2LjggMjEuNHYzNi42cTAgMS44IDEuNiAyLjdsMzIgMTkuMmEzIDMgMCAwIDAgMy4yIDAgMyAzIDAgMCAwIDEuNi0yLjdWODMuMnEwLTEuOC0xLjYtMi44TTEyOS40IDIxNGwtNzUtNDBWODVsNjQtMzcuOHYzMUw4NC43IDk5LjdhMyAzIDAgMCAwLTEuNSAyLjd2NTQuNHEuMSAyIDEuNyAyLjhsNDMgMjIuNHExLjYuOCAzIDBsNDEuOC0yMS41IDI1LjcgMTUuNHptNzctNDAuNy0zMi0xOS4yYTMgMyAwIDAgMC0zLS4xbC00MiAyMS42LTM5LjgtMjAuN3YtNTAuN2wzMy43LTIxLjVhMyAzIDAgMCAwIDEuNS0yLjdWNDEuNmEzIDMgMCAwIDAtMS42LTIuOCAzIDMgMCAwIDAtMy4yIDBMNDkuNiA4MC40YTMgMyAwIDAgMC0xLjYgMi44VjE3NnEuMSAyIDEuNyAyLjhsNzguMiA0MS42YTMgMyAwIDAgMCAzLjEgMGw3NS4zLTQxLjZhMyAzIDAgMCAwIDEuNy0yLjcgMyAzIDAgMCAwLTEuNi0yLjgiLz48L2c+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNhd3MtZWtzLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AwsEksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS EKS, brand colour #C8511B. */
export function AwsEksLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS EKS", style, ...props }: AwsEksLogoProps) {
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

export default AwsEksLogo;
