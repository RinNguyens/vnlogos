// Rider logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJpZGVyPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InJpZGVyLWEiIHgxPSI5MC44JSIgeDI9Ii0xOS4xJSIgeTE9IjgxLjglIiB5Mj0iMTklIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZGQxMjY1Ii8+PHN0b3Agb2Zmc2V0PSI0OCUiIHN0b3AtY29sb3I9IiNkZDEyNjUiLz48c3RvcCBvZmZzZXQ9Ijk0JSIgc3RvcC1jb2xvcj0iI2ZkYjYwZCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaWRlci1iIiB4MT0iMzYlIiB4Mj0iNTMuNyUiIHkxPSI3LjMlIiB5Mj0iOTMlIj48c3RvcCBvZmZzZXQ9IjE0JSIgc3RvcC1jb2xvcj0iIzA4N2NmYSIvPjxzdG9wIG9mZnNldD0iNDglIiBzdG9wLWNvbG9yPSIjZGQxMjY1Ii8+PHN0b3Agb2Zmc2V0PSI5NiUiIHN0b3AtY29sb3I9IiMwODdjZmEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icmlkZXItYyIgeDE9IjM5LjUlIiB4Mj0iNTYuOSUiIHkxPSIxMS40JSIgeTI9IjkxLjclIj48c3RvcCBvZmZzZXQ9IjI4JSIgc3RvcC1jb2xvcj0iI2RkMTI2NSIvPjxzdG9wIG9mZnNldD0iOTclIiBzdG9wLWNvbG9yPSIjZmRiNjBkIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNyaWRlci1hKSIgZD0iTTI1NiA5OS42IDc2LjUgMGwxMjAuMiAxNzguNSAyNC43LTE2LjJ6Ii8+PHBhdGggZmlsbD0idXJsKCNyaWRlci1iKSIgZD0iTTE4NC40IDU5IDE2MS45IDRsLTQ5LjcgNDkgMjAuMyAxNzcuNiA0OC4yIDI1LjQgNzUuMy00NHoiLz48cGF0aCBmaWxsPSJ1cmwoI3JpZGVyLWMpIiBkPSJNNzYuNSAwIDAgNTEuNWwyOC41IDE3NS45IDczLjMgMjguMiA5NC45LTc3eiIvPjxwYXRoIGQ9Ik00OCA0OC4zaDE2MHYxNjBINDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY4IDE3OGg2MHYxMEg2OHptMC0xMDkuOWgyNy41YTI0IDI0IDAgMCAxIDE3LjUgNi4xIDE5IDE5IDAgMCAxIDUuMiAxM3YxYTE5IDE5IDAgMCAxLTEzIDE4LjZsMTQuOCAyMS41aC0xNS41TDkxLjYgMTA5SDgxLjN2MTkuM0g2OHptMjYuNyAyOS4zYzYuMiAwIDkuOS0zLjIgMTAuMS04di0uNmMwLTUuNy00LTguNi0xMC40LTguNmgtMTN2MTcuMnpNMTI5IDY4LjFoMjMuNWMxOC42IDAgMzEuNiAxMi42IDMyIDI5LjF2MWMwIDE3LTEzIDMwLTMyIDMwSDEyOXptMTMuNCAxMnYzNi4yaDEwLjJBMTcgMTcgMCAwIDAgMTcxIDk5LjF2LTFhMTcuMyAxNy4zIDAgMCAwLTE4LjItMTh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJpZGVyPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InJpZGVyLWEiIHgxPSI5MC44JSIgeDI9Ii0xOS4xJSIgeTE9IjgxLjglIiB5Mj0iMTklIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZGQxMjY1Ii8+PHN0b3Agb2Zmc2V0PSI0OCUiIHN0b3AtY29sb3I9IiNkZDEyNjUiLz48c3RvcCBvZmZzZXQ9Ijk0JSIgc3RvcC1jb2xvcj0iI2ZkYjYwZCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaWRlci1iIiB4MT0iMzYlIiB4Mj0iNTMuNyUiIHkxPSI3LjMlIiB5Mj0iOTMlIj48c3RvcCBvZmZzZXQ9IjE0JSIgc3RvcC1jb2xvcj0iIzA4N2NmYSIvPjxzdG9wIG9mZnNldD0iNDglIiBzdG9wLWNvbG9yPSIjZGQxMjY1Ii8+PHN0b3Agb2Zmc2V0PSI5NiUiIHN0b3AtY29sb3I9IiMwODdjZmEiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icmlkZXItYyIgeDE9IjM5LjUlIiB4Mj0iNTYuOSUiIHkxPSIxMS40JSIgeTI9IjkxLjclIj48c3RvcCBvZmZzZXQ9IjI4JSIgc3RvcC1jb2xvcj0iI2RkMTI2NSIvPjxzdG9wIG9mZnNldD0iOTclIiBzdG9wLWNvbG9yPSIjZmRiNjBkIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNyaWRlci1hKSIgZD0iTTI1NiA5OS42IDc2LjUgMGwxMjAuMiAxNzguNSAyNC43LTE2LjJ6Ii8+PHBhdGggZmlsbD0idXJsKCNyaWRlci1iKSIgZD0iTTE4NC40IDU5IDE2MS45IDRsLTQ5LjcgNDkgMjAuMyAxNzcuNiA0OC4yIDI1LjQgNzUuMy00NHoiLz48cGF0aCBmaWxsPSJ1cmwoI3JpZGVyLWMpIiBkPSJNNzYuNSAwIDAgNTEuNWwyOC41IDE3NS45IDczLjMgMjguMiA5NC45LTc3eiIvPjxwYXRoIGQ9Ik00OCA0OC4zaDE2MHYxNjBINDh6Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTY4IDE3OGg2MHYxMEg2OHptMC0xMDkuOWgyNy41YTI0IDI0IDAgMCAxIDE3LjUgNi4xIDE5IDE5IDAgMCAxIDUuMiAxM3YxYTE5IDE5IDAgMCAxLTEzIDE4LjZsMTQuOCAyMS41aC0xNS41TDkxLjYgMTA5SDgxLjN2MTkuM0g2OHptMjYuNyAyOS4zYzYuMiAwIDkuOS0zLjIgMTAuMS04di0uNmMwLTUuNy00LTguNi0xMC40LTguNmgtMTN2MTcuMnpNMTI5IDY4LjFoMjMuNWMxOC42IDAgMzEuNiAxMi42IDMyIDI5LjF2MWMwIDE3LTEzIDMwLTMyIDMwSDEyOXptMTMuNCAxMnYzNi4yaDEwLjJBMTcgMTcgMCAwIDAgMTcxIDk5LjF2LTFhMTcuMyAxNy4zIDAgMCAwLTE4LjItMTh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjB6bTcuMDMgMy4xMWE0IDQgMCAwIDEgMi42OSAxLjAzIDMuMiAzLjIgMCAwIDEgLjg0IDIuMjhBMy4yIDMuMiAwIDAgMSA4LjQgOS41NGwyLjQ2IDMuNkg4LjI4TDYuMTIgOS45SDQuMzh2My4yNEgyLjE2VjMuMTJ6bTUuNTEgMGgzLjk2YzMuMTggMCA1LjM0IDIuMTYgNS4zNCA1LjA0IDAgMi44Mi0yLjE2IDUuMDQtNS4zNCA1LjA0aC0zLjk2em00LjA3IDEuOThoLTEuODV2Ni4wNmgxLjc0YTIuOSAyLjkgMCAwIDAgMy4wNi0zIDIuOSAyLjkgMCAwIDAtMi45NS0zLjA2bS0xMi4zIDB2Mi44OEg2LjZjMS4wOCAwIDEuNjgtLjYgMS42OC0xLjQ0IDAtLjk2LS42Ni0xLjQ0LTEuNzQtMS40NHpNMi4xNyAxOS41aDlWMjFoLTlaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RiderLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rider, brand colour #000000. */
export function RiderLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rider", style, ...props }: RiderLogoProps) {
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

export default RiderLogo;
