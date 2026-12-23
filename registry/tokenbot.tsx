// tokenbot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTcxMDIwIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjODI2NWM5IiBkPSJNMTcyIDQ0LjNjLTYuOC4yLTYuMy0xLTYuMiAxNS43djc0YzAgNjguOC0uMiA2MyAxLjYgNjQgLjkuMyAxLjguNCAxMC41LjQgMTAuNCAwIDEyLjEtLjIgMTMtMXMuOS0zLjMuOC04MC4zYzAtNjcuMS0uMS03MS0uNS03MS43bC0uOS0uOWMtLjUtLjItMTItLjQtMTguMi0uMk0xMTYgMTAyLjVxLTIgLjQtMi43IDJjLS4yLjQtLjIgMTcuMy0uMiA0Ni40IDAgNDMuOCAwIDQ1LjguNSA0Ni4zLjcgMSAxLjIgMSAxMi4zIDEuMnMxMS40LjEgMTIuMS0xLjRjLjUtMSAuNS05MS43IDAtOTIuOS0uNy0xLjctLjctMS43LTExLjMtMS44LTUuMiAwLTEwIDAtMTAuNy4ybS01My42IDU4LjNjLTEuNyAxLTEuNy41LTEuNyAxOC45IDAgMTYuNCAwIDE2LjUuNSAxNy4yIDEuMSAxLjUgMSAxLjUgMTIuNSAxLjQgMTEuNiAwIDEyIDAgMTIuNi0xLjUuNS0xLjEuMy0zMy4yLS4yLTM0LjQtLjctMi0uNC0yLTEyLjQtMi05LjUgMC0xMC43IDAtMTEuMy40Ii8+PC9zdmc+Cg==";

export type TokenbotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** tokenbot, brand colour #8265C9. */
export function TokenbotLogo({ size = 48, alt = "tokenbot", style, ...props }: TokenbotLogoProps) {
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

export default TokenbotLogo;
