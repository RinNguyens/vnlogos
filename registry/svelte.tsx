// Svelte logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwOCI+PHBhdGggZmlsbD0iI2ZmM2UwMCIgZD0iTTIzOS43IDQwLjdjLTI4LjYtNDAuOS04NS01My0xMjUuOC0yN0w0Mi4yIDU5LjRhODIgODIgMCAwIDAtMzcgNTUgODcgODcgMCAwIDAgOC40IDU1LjYgODIgODIgMCAwIDAtMTIuMiAzMC43IDg4IDg4IDAgMCAwIDE1IDY2LjNjMjguNSA0MC44IDg1IDUzIDEyNS43IDI3bDcxLjctNDUuN2E4MiA4MiAwIDAgMCAzNy01NSA4NyA4NyAwIDAgMC04LjQtNTUuNiA4MiA4MiAwIDAgMCAxMi4yLTMwLjcgODggODggMCAwIDAtMTUtNjYuMyIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMDYuOSAyNzAuOGE1NyA1NyAwIDAgMS02MS4xLTIyLjYgNTMgNTMgMCAwIDEtOS0zOS45IDUwIDUwIDAgMCAxIDEuNy02LjZsMS4zLTQuMiAzLjcgMi43YTkzIDkzIDAgMCAwIDI4IDE0bDIuNy44LS4yIDIuN2ExNiAxNiAwIDAgMCAyLjkgMTAuNyAxNyAxNyAwIDAgMCAxOC40IDYuOCAxNiAxNiAwIDAgMCA0LjQtMmw3MS42LTQ1LjZhMTUgMTUgMCAwIDAgNi44LTEwIDE2IDE2IDAgMCAwLTIuNy0xMiAxNyAxNyAwIDAgMC0xOC41LTYuOCAxNiAxNiAwIDAgMC00LjMgMS45bC0yNy40IDE3LjRhNTIgNTIgMCAwIDEtMTQuNiA2LjQgNTcgNTcgMCAwIDEtNjEtMjIuNiA1MyA1MyAwIDAgMS05LTM5LjkgNDkgNDkgMCAwIDEgMjIuMy0zM2w3MS42LTQ1LjhhNTIgNTIgMCAwIDEgMTQuNi02LjQgNTcgNTcgMCAwIDEgNjEuMSAyMi43IDUzIDUzIDAgMCAxIDkgMzkuOCA1MSA1MSAwIDAgMS0xLjcgNi43bC0xLjMgNC4xLTMuNy0yLjdhOTIgOTIgMCAwIDAtMjgtMTRsLTIuNy0uOC4yLTIuNmExNiAxNiAwIDAgMC0yLjktMTAuNyAxNyAxNyAwIDAgMC0xOC40LTYuOCAxNiAxNiAwIDAgMC00LjQgMkw4NC43IDEyMGExNSAxNSAwIDAgMC02LjggMTAgMTYgMTYgMCAwIDAgMi43IDEyIDE3IDE3IDAgMCAwIDE4LjUgNi44IDE2IDE2IDAgMCAwIDQuNC0ybDI3LjMtMTcuNGE1MiA1MiAwIDAgMSAxNC42LTYuMyA1NyA1NyAwIDAgMSA2MSAyMi42IDUzIDUzIDAgMCAxIDkgMzkuOCA1MCA1MCAwIDAgMS0yMi4zIDMzLjJsLTcxLjYgNDUuNmE1MiA1MiAwIDAgMS0xNC42IDYuNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuMzUgMjEuMTNhNC40IDQuNCAwIDAgMS00Ljc2LTEuNzcgNCA0IDAgMCAxLS43LTMuMWwuMTMtLjUzLjEtLjMyLjMuMmE3IDcgMCAwIDAgMi4xOCAxLjFsLjIuMDYtLjAxLjIxYTEuMyAxLjMgMCAwIDAgLjIyLjgzIDEuMyAxLjMgMCAwIDAgMS40NC41MyAxIDEgMCAwIDAgLjM0LS4xNWw1LjU5LTMuNTZhMS4yIDEuMiAwIDAgMCAuNTItLjc4IDEuMiAxLjIgMCAwIDAtLjItLjkzIDEuMyAxLjMgMCAwIDAtMS40NC0uNTQgMSAxIDAgMCAwLS4zNS4xNWwtMi4xMyAxLjM2YTQgNCAwIDAgMS0xLjEzLjUgNC40IDQuNCAwIDAgMS00Ljc3LTEuNzYgNCA0IDAgMCAxLS43LTMuMTEgNCA0IDAgMCAxIDEuNzQtMi41OGw1LjYtMy41N2E0IDQgMCAwIDEgMS4xMy0uNSA0LjQgNC40IDAgMCAxIDQuNzYgMS43NyA0IDQgMCAwIDEgLjcgMy4xbC0uMTMuNTMtLjEuMzItLjMtLjJhNyA3IDAgMCAwLTIuMTgtMS4xbC0uMi0uMDYuMDEtLjIxYTEuMyAxLjMgMCAwIDAtLjIyLS44MyAxLjMgMS4zIDAgMCAwLTEuNDQtLjUzIDEgMSAwIDAgMC0uMzQuMTVMOC42MiA5LjM3YTEuMiAxLjIgMCAwIDAtLjUyLjc4IDEuMiAxLjIgMCAwIDAgLjIuOTMgMS4zIDEuMyAwIDAgMCAxLjQ0LjU0IDEgMSAwIDAgMCAuMzUtLjE1bDIuMTMtMS4zN2E0IDQgMCAwIDEgMS4xMy0uNSA0LjQgNC40IDAgMCAxIDQuNzcgMS43NyA0IDQgMCAwIDEgLjcgMy4xMSA0IDQgMCAwIDEtMS43NCAyLjU4bC01LjYgMy41N2E0IDQgMCAwIDEtMS4xMy41TTIwLjcxIDMuMThhNy4zMyA3LjMzIDAgMCAwLTkuODEtMi4xMUw1LjMxIDQuNjNhNi40IDYuNCAwIDAgMC0yLjkgNC4zIDYuOCA2LjggMCAwIDAgLjY3IDQuMzMgNiA2IDAgMCAwLS45NiAyLjQgNi44IDYuOCAwIDAgMCAxLjE3IDUuMTYgNy4zMyA3LjMzIDAgMCAwIDkuODEgMi4xMWw1LjU5LTMuNTZhNi40IDYuNCAwIDAgMCAyLjktNC4zIDYuOCA2LjggMCAwIDAtLjY3LTQuMzMgNiA2IDAgMCAwIC45Ni0yLjQgNi44IDYuOCAwIDAgMC0xLjE3LTUuMTciLz48L3N2Zz4K\") center / contain no-repeat";

export type SvelteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Svelte, brand colour #FF3E00. */
export function SvelteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Svelte", style, ...props }: SvelteLogoProps) {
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

export default SvelteLogo;
