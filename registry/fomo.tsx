// fomo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzBhMDgxZSIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNlOWVjZmUiIGQ9Ik04MS45IDE5NkgxODBjLjIgNC4zIDEuMSAzLS4zIDcuOEwxNDkgMzEwLjlsLTIuMyAzLjZjLTIuNyAxLTEuNiAxLjUtNS4zIDEuNUg1OC41YzExLjUgNTEuOCA2Ni4yIDc0LjIgMTE1LjEgNjAuOCAzMC4xLTguMyA0Mi40LTIwLjcgNjUuMS0zOS45IDYuMSA2LjMgOS42IDEzLjQgMTcuMiAyMC41IDIxLjIgMjAgNDYuNCAyNS41IDc0LjkgMjIuNiA0NC41LTQuNSA4NS4yLTQwLjUgMTA2LjItNzguNiAzMC4xLTU0LjUgMjgtMTM0LjctMzYuMS0xNjMuMi0zMy0xNC43LTc0LjYtNS4xLTEwMy40IDE0LjQtMTAuNiA3LjItMTguNCAxNS43LTI3LjYgMjIuMi0xMS45LTEzLjItMTQuNy0yMS44LTMyLjMtMzEuOWE5MSA5MSAwIDAgMC0zMC44LTEwLjhjLTE3LjktMi41LTM0LS4zLTUxIDUuMi0yNSA4LjItNjIuOSAzNC44LTczLjkgNTguN20yODAuMyAwYy40IDQgMS41IDIuMy4yIDYuOGwtMzAuNSAxMDYuNmMtMS4xIDMuNi0xLjMgMi43LTMuMyA1LjItMi44IDEtLjcgMS40LTUuMSAxLjRoLTkyLjRjLTEzLjYtMzguNi4xLTg3LjQgMjIuNi0xMjB6Ii8+PC9zdmc+Cg==";

export type FomoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** fomo, brand colour #0A081E. */
export function FomoLogo({ size = 48, alt = "fomo", style, ...props }: FomoLogoProps) {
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

export default FomoLogo;
