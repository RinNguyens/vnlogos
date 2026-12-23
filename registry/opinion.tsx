// Opinion logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmU1OTE3IiBkPSJtMTAuNDUgMTQuNjEgMS4yOS0uMTEuNDYgNS4yNmExMCAxMCAwIDAgMCAxLjctLjU1di00LjY3aDEuNnYzLjgxcTEtLjY2IDEuOC0xLjUzbC4yMS0yLjM0IDEuMzYuMTJhMTAgMTAgMCAwIDAtLjI0LTkuNjRsLS4wNS41OEwxNyA1LjRsLjItMi4zM2ExMCAxMCAwIDAgMC0xLjctMS40MnYzLjgzaC0xLjZWLjc5YTEwIDEwIDAgMCAwLTIuMS0uNjNsLjQ1IDUuMjUtMS4yOC4xMS0uNDgtNS41YTExIDExIDAgMCAwLTIuNC4xNmwuOTIgNS4xNy0uOTguMTctLjktNS4xUTUuODcuNzkgNC43NCAxLjQ5bDEuMDIgMy43OC0uNzcuMi0uOTQtMy41MXEtMS4xLjgxLTEuOTQgMS44OGwuNSAxLjM1LS41Ny4yLS4zNS0uOTZRLjg0IDUuNy40IDcuMTZsLjE2LS4wNiAyLjA0IDUuNi0uNTYuMjFMLjIyIDcuOWExMCAxMCAwIDAgMCA0LjE3IDEwLjM4bC0uOTQtMy41NC43Ni0uMiAxLjE2IDQuMzNxMS4yLjYyIDIuNTIuOWwtLjktNS4xLjk5LS4xNy45NiA1LjQ0YTEwIDEwIDAgMCAwIDEuOTguMDJ6bTcuMDctNy42NCAxLjU5LjE0LS41MiA1Ljk0LTEuNTktLjE0em0tMy42MS4wNmgxLjU5djUuOTZoLTEuNnptLTIuMTctLjA0LjUyIDUuOTQtMS4yOS4xMS0uNTItNS45NHptLTYuNzUgNkwzLjQ1IDcuMjRsLjc3LS4yIDEuNTQgNS43NnptMy4wNC4wNUw3IDcuMTYgNy45OCA3bDEuMDQgNS44N3oiIHN0eWxlPSJ3aWR0aDoyMHB4O2hlaWdodDoyMHB4IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1IDIuNSlzY2FsZSgxMi4yNSkiLz48L3N2Zz4K";

export type OpinionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Opinion, brand colour #FE5917. */
export function OpinionLogo({ size = 48, alt = "Opinion", style, ...props }: OpinionLogoProps) {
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

export default OpinionLogo;
