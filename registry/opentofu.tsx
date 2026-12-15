// OpenTofu logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmRhMTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEwLjE4NCAyMy4yNS4wMDItLjAxLS4wMzMtLjAxNy04LjM4OC00LjYxMWExLjY4IDEuNjggMCAwIDEtLjg3My0xLjQ3NVY2Ljg2NGMwLS42MTQuMzM1LTEuMTguODczLTEuNDc2bDkuNDI0LTUuMThhMS42OSAxLjY5IDAgMCAxIDEuNjIyIDBsOC4zMSA0LjU2OC4wMjIuMDEyLjAwNi4wMDItLjAwNC0uMDAxIDEuMDkuNTk5Yy41MzguMjk2Ljg3My44NjIuODczIDEuNDc2djEwLjI3M2MwIC42MTQtLjMzNSAxLjE3OS0uODczIDEuNDc1bC04LjM4OCA0LjYxMS0uMDMuMDE2LTEuMDA2LjU1M2ExLjY5IDEuNjkgMCAwIDEtMS42MjIgMGwtMS4wMDMtLjU1MnptLjYwMy0xLjE1OC0uMDA1LS4wMDEuMDEyLjAwNmEuMzg4LjM4OCAwIDAgMCAuNTU4LS4zMzhsLjAwMS05LjE0N2EuMzkuMzkgMCAwIDAtLjIwMi0uMzRMMi43NjMgNy42NjFhLjM5LjM5IDAgMCAwLS41NzYuMzQxdjkuMTM1YzAgLjE0MS4wNzcuMjcyLjIwMS4zNGw4LjM5NCA0LjYxM3ptLTEuOTgzLTUuMTI5LS4wMDUuMDAzLTEuOTU5LTEuMDMxLS4wMDMtLjAwNC4wMDEtLjAxYy4wMjMtLjMwNS4xNTMtLjUyNS4zNDYtLjYzMi4xOTQtLjEwNy40NS0uMTAxLjcyLjA0MS4yNzIuMTQzLjUwOC4zOTcuNjcxLjY5MXMuMjUyLjYyOC4yMjkuOTM1ek01LjcxIDE1LjE3N2wtLjAwNS4wMDItMS45Ni0xLjAzMS0uMDAyLS4wMDQuMDAxLS4wMWMuMDIyLS4zMDQuMTUyLS41MjQuMzQ2LS42MzJzLjQ0OS0uMTAxLjcyLjA0Mi41MDguMzk2LjY3MS42OWMuMTYyLjI5NC4yNTIuNjI4LjIyOS45MzV6bTE0Ljk4MS04Ljk5OS0uMDAzLS4wMThhLjM4LjM4IDAgMCAwLS4xOTEtLjI1bC04LjMxLTQuNTY3YS4zOS4zOSAwIDAgMC0uMzc0IDBMMy41MDMgNS45MWEuMzkuMzkgMCAwIDAtLjE5My40MjNsLjAwOS4wMDctLjAwOS0uMDA3Yy4wMjIuMS4wODMuMTk0LjE4My4yNTNsOC4zMiA0LjU3MmEuMzkuMzkgMCAwIDAgLjM3NCAwbDguMzIxLTQuNTczYS4zODUuMzg1IDAgMCAwIC4xODMtLjQwN00zLjMxOSA2LjM0bC0uMDA1LS4wMDYtLjAwNC0uMDAzem0tLjQ2Ny0xLjU2LS4wMDMuMDAyLjAwNS4wMDZ6bS4wMDcuMDA3LS4wMDMuMDAxaC0uMDAyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuMTggMjMuMjV2LS4wMWwtLjAzLS4wMi04LjM4LTQuNmExLjcgMS43IDAgMCAxLS44OC0xLjQ4VjYuODZjMC0uNjEuMzQtMS4xOC44OC0xLjQ3TDExLjE5LjJhMS43IDEuNyAwIDAgMSAxLjYyIDBsOC4zMSA0LjU3aC4wMnYuMDFsMS4xLjZjLjUzLjMuODcuODYuODcgMS40N3YxMC4yOGMwIC42MS0uMzQgMS4xOC0uODcgMS40N2wtOC40IDQuNjEtLjAyLjAyLTEgLjU1YTEuNyAxLjcgMCAwIDEtMS42MyAwem0uNi0xLjE2YS40LjQgMCAwIDAgLjU2LS4zM1YxMi42YS40LjQgMCAwIDAtLjItLjM0bC04LjM5LTQuNkEuNC40IDAgMCAwIDIuMiA4djkuMTRxMCAuMjIuMi4zNHpNOC44IDE2Ljk2bC0xLjk2LTEuMDJ2LS4wMnEuMDQtLjQ2LjM0LS42M3QuNzIuMDRxLjQyLjIzLjY3LjdjLjI1LjQ2LjI2LjYyLjIzLjkzbS0zLjA5LTEuNzgtMS45Ni0xLjAzdi0uMDJxLjA0LS40Ni4zNC0uNjNjLjMtLjE3LjQ1LS4xLjcyLjA0cy41LjQuNjcuN3EuMjUuNDUuMjMuOTN6bTE0Ljk4LTl2LS4wMmEuNC40IDAgMCAwLS4yLS4yNWwtOC4zLTQuNTdhLjQuNCAwIDAgMC0uMzggMGwtOC4zIDQuNTdhLjQuNCAwIDAgMC0uMi40MnYuMDFxLjAzLjE2LjE4LjI1bDguMzIgNC41N2EuNC40IDAgMCAwIC4zOCAwbDguMzItNC41N2EuNC40IDAgMCAwIC4xOC0uNDFtLTE3LjM3LjE2SDMuM3ptLS40Ny0xLjU2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OpentofuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenTofu, brand colour #FFDA18. */
export function OpentofuLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenTofu", style, ...props }: OpentofuLogoProps) {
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

export default OpentofuLogo;
