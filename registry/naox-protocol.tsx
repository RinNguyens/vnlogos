// NaoX Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjMDNmZWE0IiBkPSJNMTk2IDQ3LjdhNzQgNzQgMCAwIDAtMTEuNCAzcS0zIDEtMi4zIDJjLjMuOC45LjggMy4yLjRhMTkgMTkgMCAwIDEgMTIuMyAxLjdjNi45IDQuMyA1LjIgMTUuNy00LjcgMzEtMi41IDMuOS0yLjcgMy45LTUuNS0uM2E3NSA3NSAwIDAgMC02OS43LTMzIDc2IDc2IDAgMCAwLTU4LjQgMzkuOCA3MiA3MiAwIDAgMC04IDMyLjZBNzQgNzQgMCAwIDAgNzMuOCAxNzljMi4xIDIuMSAyLjQgMi43IDEuNiAzLjUtLjUuNS0zLjYgMS44LTUuNyAyLjNsLTIuNS44YTQ4IDQ4IDAgMCAxLTE0LjMgMi42cS0xMC0uMS0xMS45LTcuNWMtLjktMy40IDAtOC43IDIuNi0xNSAuNC0uOSAwLTEuNy0uOC0xLjQtMS4zLjUtNi43IDExLTguNyAxNi44bC0xLjMgNC0uMiA0LjN2NC4zbC45IDEuOWExMSAxMSAwIDAgMCA1LjQgNS40YzIuNyAxLjMgMy40IDEuNCA5LjggMS40IDUuNiAwIDUuNyAwIDkuNC0uOSA1LjQtMS4yIDcuNi0xLjggMTEuNi0zLjNhMjUwIDI1MCAwIDAgMCAxMy4zLTUuNGM1LjUtMi43IDUuMS0yLjcgMTAuMy0uMWE4MiA4MiAwIDAgMCAxMi43IDQuOGwyLjYuN2E3NiA3NiAwIDAgMCA2MS45LTEzQTc2IDc2IDAgMCAwIDE5OCAxNDJhNzUgNzUgMCAwIDAtMS4zLTM2LjVjLS43LTIuNS0uNy0yLjggMS42LTUuOWExMjMgMTIzIDAgMCAwIDE3LjktMzEuMmMxLTMgMS0zLjEgMS4xLTcuMnMuMS00LjItLjUtNS45cS0yLTUuNS03LjMtNy4yYy0xLjctLjYtMi0uNi03LjMtLjYtMy4yIDAtNiAuMS02LjMuMk0xNDYuNCA2NmE0MiA0MiAwIDAgMSA5LjEgMi42bDMgMS4yQTU5IDU5IDAgMCAxIDE4NCA5Ni42Yy40IDEuMy4xIDEuOC0zLjUgNmEzMzYgMzM2IDAgMCAxLTczLjQgNjMuNGMtMy4zIDIuMS0zLjQgMi03LjYtNC4yLTUtNy42LTguMi0xNS42LTEwLTI0LjhhOTYgOTYgMCAwIDEtLjQtMjAuN2wuOC00LjVhNTggNTggMCAwIDEgMjcuOC00MC41IDQ2IDQ2IDAgMCAxIDI4LjctNS4ybTQyLjggNDcuNHEuNi40LjcgMi40Yy4zIDIuNy4yIDE3LjIgMCAxOC44bC0uOCAzLjdhNTkgNTkgMCAwIDEtMjYuNSAzOS43IDQ0IDQ0IDAgMCAxLTQ1LjEuNnEtMi41LTEuNC0yLjEtMi4zYTI3IDI3IDAgMCAxIDQtM2w3LjctNS4yIDUuNi00YzYuOS00LjkgMTIuNC05LjEgMTcuOS0xMy44IDcuNy02LjUgMjgtMjYuMyAzMy4zLTMyLjUgNC40LTUuMyA0LjUtNS4zIDUuMy00LjQiLz48L3N2Zz4K";

export type NaoxProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** NaoX Protocol, brand colour #03FEA4. */
export function NaoxProtocolLogo({ size = 48, alt = "NaoX Protocol", style, ...props }: NaoxProtocolLogoProps) {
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

export default NaoxProtocolLogo;
