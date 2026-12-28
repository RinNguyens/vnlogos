// Nullmask logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MiA0MiI+PHJlY3Qgd2lkdGg9IjQyIiBoZWlnaHQ9IjQyIiBmaWxsPSIjMjAyMjIxIiByeD0iOS4xOSIvPjxnIGNsaXAtcGF0aD0idXJsKCNudWxsbWFzay1jbGlwMF8zMjAzXzc1NDQpIj48cGF0aCBmaWxsPSIjZDlkOWQ5IiBkPSJNMTUuNjQgMzVIMzAuMWMuOCAwIDEuNDQtLjY0IDEuNDQtMS40M3YtMS44cTAtLjU5LjQyLTEuMDFsMi42MS0yLjU4cS40MS0uNDIuNDItMS4wMVYxNS42OXEtLjAxLS41OC0uNC0xbC03LjItNy4yNkExLjUgMS41IDAgMCAwIDI2LjM2IDdIMTEuOWMtLjggMC0xLjQ0LjY0LTEuNDQgMS40M3YxLjhjMCAuMzctLjE1Ljc0LS40MiAxbC0yLjYgMi42cS0uNDIuNDEtLjQzIDF2MTEuNDlxLjAxLjU4LjQxIDFsNy4yIDcuMjVjLjI4LjI3LjY1LjQyIDEuMDMuNDJtMTUtMTguNzQuMS4wOXEuNDEuNDMuNDIgMXYxMi40YzAgLjc5LS42NSAxLjQzLTEuNDQgMS40M2gtMTIuM3EtLjU5LS4wMS0xLjAxLS40MmwtLjItLjJhMS40IDEuNCAwIDAgMSAwLTIuMDJsNS40OC01LjQzLjEtLjEgNi44Mi02Ljc2YTEuNDUgMS40NSAwIDAgMSAyLjA0IDBNMTIuMyAxMWgxMi40OGExLjQyIDEuNDIgMCAwIDEgMS4wMiAyLjQ0bC0xMi40IDEyLjNjLS41Ni41Ni0xLjQ4LjU2LTIuMDQgMGwtLjEtLjFhMS40IDEuNCAwIDAgMS0uNDEtMVYxMi40M2MwLS44LjY1LTEuNDMgMS40NS0xLjQzIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0ibnVsbG1hc2stY2xpcDBfMzIwM183NTQ0Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDQydjQySDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type NullmaskLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nullmask, brand colour #202221. */
export function NullmaskLogo({ size = 48, alt = "Nullmask", style, ...props }: NullmaskLogoProps) {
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

export default NullmaskLogo;
