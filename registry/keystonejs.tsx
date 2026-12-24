// KeystoneJS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrZXlzdG9uZWpzLWEiIHgxPSIwJSIgeDI9IjUwJSIgeTE9IjAlIiB5Mj0iNzEuOTIlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNWFlOGZhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNrZXlzdG9uZWpzLWEpIiBkPSJNNTkuNjcgMGgxMzYuNjZjMjAuNzUgMCAyOC4yNyAyLjE2IDM1Ljg2IDYuMjJzMTMuNTMgMTAgMTcuNiAxNy42YzQuMDUgNy41OCA2LjIxIDE1LjEgNi4yMSAzNS44NXYxMzYuNjZjMCAyMC43NS0yLjE2IDI4LjI3LTYuMjIgMzUuODZhNDIuMyA0Mi4zIDAgMCAxLTE3LjYgMTcuNmMtNy41OCA0LjA1LTE1LjEgNi4yLTM1Ljg1IDYuMkg1OS42N2MtMjAuNzUgMC0yOC4yNy0yLjE1LTM1Ljg2LTYuMi03LjU4LTQuMDctMTMuNTQtMTAuMDItMTcuNi0xNy42UzAgMjE3LjA4IDAgMTk2LjMzVjU5LjY3QzAgMzguOTIgMi4xNiAzMS40IDYuMjIgMjMuODFhNDIuMyA0Mi4zIDAgMCAxIDE3LjYtMTcuNkMzMS40IDIuMTcgMzguOTEgMCA1OS42NiAwbTEzLjY5IDY2LjA1djEzMi45M2gyOS4yM3YtNDIuODJsMTYuNzUtMTYuOTQgNDAuMDMgNTkuNzZoMzYuNjhsLTU2Ljk3LTgwLjQzIDUxLjk0LTUyLjVoLTM2LjQ5bC01MS45NCA1NS4xdi01NS4xeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA2MjMgNjIzIj48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMTYuOCAwQTExNyAxMTcgMCAwIDAgMCAxMTYuOHYzODkuNEMwIDU3MC43IDUyLjMgNjIzIDExNi44IDYyM2gzODkuNGM2NC41IDAgMTE2LjgtNTIuMyAxMTYuOC0xMTYuOFYxMTYuOEM2MjMgNTIuMyA1NzAuNyAwIDUwNi4yIDB6bTE0MiAzODMuOXY5M2gtODMuN3YtMzI5aDgzLjd2MTQxLjRoNC4zbDEwOS41LTE0MS40aDkwTDM0OC41IDI5M2wxMjAuOCAxODRoLTk4LjRsLTgzLTEyOS44eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNTkuNyAwaDEzNi42YzIwLjggMCAyOC4zIDIuMiAzNS45IDYuMnMxMy41IDEwIDE3LjYgMTcuNmM0IDcuNiA2LjIgMTUuMSA2LjIgMzUuOXYxMzYuNmMwIDIwLjgtMi4yIDI4LjMtNi4yIDM1LjlxLTYuMSAxMS40LTE3LjYgMTcuNmMtNy42IDQtMTUuMSA2LjItMzUuOSA2LjJINTkuN2MtMjAuOCAwLTI4LjMtMi4yLTM1LjktNi4ycS0xMS40LTYuMS0xNy42LTE3LjZDMCAyMjAuNyAwIDIxNyAwIDE5Ni4zVjU5LjdjMC0yMC44IDIuMi0yOC4zIDYuMi0zNS45cTYuMS0xMS40IDE3LjYtMTcuNkMzMS40IDIuMiAzOSAwIDU5LjcgMG0xMy43IDY2djEzM2gyOS4ydi00Mi44bDE2LjctMTcgNDAgNTkuOGgzNi44bC01Ny04MC40TDE5MSA2NmgtMzYuNmwtNTIgNTUuMlY2NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type KeystonejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** KeystoneJS, brand colour #5AE8FA. */
export function KeystonejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "KeystoneJS", style, ...props }: KeystonejsLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default KeystonejsLogo;
