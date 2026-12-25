// Chromium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii01LjIgLTUuMiAyNjYuNCAyNjYuNCI+PHRpdGxlPkNocm9taXVtPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjY2hyb21pdW0tYSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggMTkyYTY0IDY0IDAgMSAwIDAtMTI4IDY0IDY0IDAgMCAwIDAgMTI4Ii8+PHBhdGggZmlsbD0iIzY2OWRmNiIgZD0iTTk2IDE4My40QTY0IDY0IDAgMCAxIDcyLjYgMTYwTDE3LjIgNjRBMTI4IDEyOCAwIDAgMCAxMjggMjU2bDU1LjQtOTZhNjQgNjQgMCAwIDEtMTYuNCAxOC44IDY0IDY0IDAgMCAxLTcxIDQuNiIvPjxwYXRoIGZpbGw9IiNhZWNiZmEiIGQ9Ik0xOTIgMTI4YTY0IDY0IDAgMCAxLTguNiAzMkwxMjggMjU2QTEyOCAxMjggMCAwIDAgMjM4LjkgNjRoLTExMWE2NCA2NCAwIDAgMSA2NCA2NCIvPjxwYXRoIGZpbGw9IiMxYTczZTgiIGQ9Ik0xMjggMTgwYTUyIDUyIDAgMSAwIDAtMTA0IDUyIDUyIDAgMCAwIDAgMTA0Ii8+PHBhdGggZmlsbD0iIzE5NjdkMiIgZD0iTTk2IDcyLjZhNjQgNjQgMCAwIDEgMzItOC42aDExMC44QTEyOCAxMjggMCAwIDAgMTI4IDAgMTI4IDEyOCAwIDAgMCAxNyA2NGw1NS41IDk2YTY0IDY0IDAgMCAxIDQuNi03MUE2NCA2NCAwIDAgMSA5NiA3Mi43Ii8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iY2hyb21pdW0tYSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type ChromiumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Chromium, brand colour #AECBFA. */
export function ChromiumLogo({ size = 48, alt = "Chromium", style, ...props }: ChromiumLogoProps) {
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

export default ChromiumLogo;
