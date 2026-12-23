// Lorenzo Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTMzMzQ4IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTM4IDIwLjgtNS42IDMuOC0zLjkgMi43LTEwLjUgNy40LTQgMi44LTcuNSA1LjNjMCAuMi0uMiAxMC4zLS4yIDIyLjYtLjIgMjAuOC0uMiAyMi4yLS42IDIyLjJzLTQuNS0yLjgtMTAuNy03LjJsLTYtNC4zYy0yLTEuNC02LTQuMS04LjgtNi4yYTM5IDM5IDAgMCAwLTUuNy0zLjYgMTA5NzQgMTA5NzQgMCAwIDAtLjQgMTQxLjZjLjEuNCAzIDIuNiAxMC4yIDcuNmwyMS44IDE1LjJjLjYgMCAxLS4yIDguNy01LjZsMTkuNi0xMy43YzUtMy41IDYuNS00LjcgNi43LTUgMC0uMi4yLTExIC4yLTIzLjggMC0xOSAwLTIzLjMuMy0yMy41LjMtLjMgMi42IDEuMiAyMy40IDE1LjhhNTkgNTkgMCAwIDAgMTAuMSA2LjhjLjQtLjIuNy00MC45LjQtNDMuOC0uMi0xLjMgMC0xLjItMy4yLTMuNGwtMy44LTIuNy0yNi45LTE4LjVjLS4zLjItLjMgMy0uMyAyMi4xcy0uMSAyMi0uNCAyMi41cS0uNi44LTEzLjQgOS42bC0xMSA3LjdhMTExIDExMSAwIDAgMS05LjcgNi41Yy0uNCAwLS40LTMuOS0uNS00Ni42IDAtMjUuNSAwLTQ2LjYuMi00Ni43IDAtLjIgMi0xLjYgNC4zLTMuMmw3LjUtNS4yIDUtMy42IDguOC02LjJjOS02LjMgOC4zLTUuOCA4LjgtNS41LjMuMy4zIDIgLjMgMTEuOSAwIDYuMy4yIDExLjcuMyAxMS44LjIuNCAxLjcgMS41IDEyLjYgOS4xbDExLjMgOGM3LjIgNSA5LjUgNi41IDkuOCA2LjRzLjMtNiAuMy0zNC43VjQyLjlsLTEuNS0xLjEtMy44LTIuNy02LjMtNC41QTUzNiA1MzYgMCAwIDAgMTQxIDE4LjhjLS4xIDAtMS40LjgtMyAyIi8+PC9zdmc+Cg==";

export type LorenzoProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Lorenzo Protocol, brand colour #133348. */
export function LorenzoProtocolLogo({ size = 48, alt = "Lorenzo Protocol", style, ...props }: LorenzoProtocolLogoProps) {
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

export default LorenzoProtocolLogo;
