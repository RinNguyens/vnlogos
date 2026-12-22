// Polkadot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1OCA2NSI+PHBhdGggZD0iTTMuMjYgMTMuNzNjLTQuMjUgNC45NS00LjM2IDExLjg1LS4yNCAxNS4zOXMxMC45MiAyLjQgMTUuMTgtMi41N2M0LjI1LTQuOTUgNC4zNy0xMS44NS4yNC0xNS4zOWE4LjcgOC43IDAgMCAwLTUuNzctMi4wNWMtMy4zIDAtNi44MiAxLjYtOS40IDQuNjJNMi4wMyAzOS4zN2MtMy4yIDMuOC0xLjgxIDEwLjI0IDMuMSAxNC40czExLjUyIDQuNDQgMTQuNzIuNjQgMS44LTEwLjI0LTMuMS0xNC40YTEzLjQgMTMuNCAwIDAgMC04LjQ3LTMuMzFjLTIuNDggMC00Ljc0Ljg4LTYuMjQgMi42N00zMC45IDUzLjI2Yy01Ljc2IDEuODMtOS43NCA1LjU0LTguODggOC4zLjg3IDIuNzUgNi4yNiAzLjUgMTIuMDMgMS42OCA1Ljc3LTEuODMgOS43NS01LjU0IDguODktOC4zLS41Ni0xLjczLTIuOS0yLjY4LTYtMi42OC0xLjgzIDAtMy45LjMyLTYuMDMgMU0yMS44NyAzLjU0Yy0xLjE5IDMuNDQgMi42IDcuODcgOC40NiA5LjkyczExLjU5LjkxIDEyLjc4LTIuNTItMi41OS03Ljg4LTguNDYtOS45MkExOCAxOCAwIDAgMCAyOC45MyAwYy0zLjUgMC02LjI3IDEuMjYtNy4wNiAzLjU0bTI2LjM4IDYuOTJjLTEuNy42OS0xLjMgNS42NS45IDExLjA3czUuMzQgOS4yNyA3LjA0IDguNTkgMS4zLTUuNjQtLjktMTEuMDdjLTIuMDItNS00Ljg2LTguNjYtNi42Mi04LjY2cS0uMjEgMC0uNDIuMDdtMS4zIDMyLjk5Yy0yLjQxIDUuMjQtMy4yNSAxMC4wMS0xLjg2IDEwLjY1czQuNDgtMy4wOSA2LjktOC4zMyAzLjI1LTEwLjAxIDEuODctMTAuNjVhMSAxIDAgMCAwLS4zNS0uMDdjLTEuNSAwLTQuMzIgMy41Ni02LjU2IDguNCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1OCA2NSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTMuMjYgMTMuNzNjLTQuMjUgNC45NS00LjM2IDExLjg1LS4yNCAxNS4zOXMxMC45MiAyLjQgMTUuMTgtMi41N2M0LjI1LTQuOTUgNC4zNy0xMS44NS4yNC0xNS4zOWE4LjcgOC43IDAgMCAwLTUuNzctMi4wNWMtMy4zIDAtNi44MiAxLjYtOS40IDQuNjJNMi4wMyAzOS4zN2MtMy4yIDMuOC0xLjgxIDEwLjI0IDMuMSAxNC40czExLjUyIDQuNDQgMTQuNzIuNjQgMS44LTEwLjI0LTMuMS0xNC40YTEzLjQgMTMuNCAwIDAgMC04LjQ3LTMuMzFjLTIuNDggMC00Ljc0Ljg4LTYuMjQgMi42N00zMC45IDUzLjI2Yy01Ljc2IDEuODMtOS43NCA1LjU0LTguODggOC4zLjg3IDIuNzUgNi4yNiAzLjUgMTIuMDMgMS42OCA1Ljc3LTEuODMgOS43NS01LjU0IDguODktOC4zLS41Ni0xLjczLTIuOS0yLjY4LTYtMi42OC0xLjgzIDAtMy45LjMyLTYuMDMgMU0yMS44NyAzLjU0Yy0xLjE5IDMuNDQgMi42IDcuODcgOC40NiA5LjkyczExLjU5LjkxIDEyLjc4LTIuNTItMi41OS03Ljg4LTguNDYtOS45MkExOCAxOCAwIDAgMCAyOC45MyAwYy0zLjUgMC02LjI3IDEuMjYtNy4wNiAzLjU0bTI2LjM4IDYuOTJjLTEuNy42OS0xLjMgNS42NS45IDExLjA3czUuMzQgOS4yNyA3LjA0IDguNTkgMS4zLTUuNjQtLjktMTEuMDdjLTIuMDItNS00Ljg2LTguNjYtNi42Mi04LjY2cS0uMjEgMC0uNDIuMDdtMS4zIDMyLjk5Yy0yLjQxIDUuMjQtMy4yNSAxMC4wMS0xLjg2IDEwLjY1czQuNDgtMy4wOSA2LjktOC4zMyAzLjI1LTEwLjAxIDEuODctMTAuNjVhMSAxIDAgMCAwLS4zNS0uMDdjLTEuNSAwLTQuMzIgMy41Ni02LjU2IDguNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDU4IDY1Ij48cGF0aCBkPSJNMy4yNiAxMy43M2MtNC4yNSA0Ljk1LTQuMzYgMTEuODUtLjI0IDE1LjM5czEwLjkyIDIuNCAxNS4xOC0yLjU3YzQuMjUtNC45NSA0LjM3LTExLjg1LjI0LTE1LjM5YTguNyA4LjcgMCAwIDAtNS43Ny0yLjA1Yy0zLjMgMC02LjgyIDEuNi05LjQgNC42Mk0yLjAzIDM5LjM3Yy0zLjIgMy44LTEuODEgMTAuMjQgMy4xIDE0LjRzMTEuNTIgNC40NCAxNC43Mi42NCAxLjgtMTAuMjQtMy4xLTE0LjRhMTMuNCAxMy40IDAgMCAwLTguNDctMy4zMWMtMi40OCAwLTQuNzQuODgtNi4yNCAyLjY3TTMwLjkgNTMuMjZjLTUuNzYgMS44My05Ljc0IDUuNTQtOC44OCA4LjMuODcgMi43NSA2LjI2IDMuNSAxMi4wMyAxLjY4IDUuNzctMS44MyA5Ljc1LTUuNTQgOC44OS04LjMtLjU2LTEuNzMtMi45LTIuNjgtNi0yLjY4LTEuODMgMC0zLjkuMzItNi4wMyAxTTIxLjg3IDMuNTRjLTEuMTkgMy40NCAyLjYgNy44NyA4LjQ2IDkuOTJzMTEuNTkuOTEgMTIuNzgtMi41Mi0yLjU5LTcuODgtOC40Ni05LjkyQTE4IDE4IDAgMCAwIDI4LjkzIDBjLTMuNSAwLTYuMjcgMS4yNi03LjA2IDMuNTRtMjYuMzggNi45MmMtMS43LjY5LTEuMyA1LjY1LjkgMTEuMDdzNS4zNCA5LjI3IDcuMDQgOC41OSAxLjMtNS42NC0uOS0xMS4wN2MtMi4wMi01LTQuODYtOC42Ni02LjYyLTguNjZxLS4yMSAwLS40Mi4wN20xLjMgMzIuOTljLTIuNDEgNS4yNC0zLjI1IDEwLjAxLTEuODYgMTAuNjVzNC40OC0zLjA5IDYuOS04LjMzIDMuMjUtMTAuMDEgMS44Ny0xMC42NWExIDEgMCAwIDAtLjM1LS4wN2MtMS41IDAtNC4zMiAzLjU2LTYuNTYgOC40Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PolkadotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Polkadot, brand colour #000000. */
export function PolkadotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Polkadot", style, ...props }: PolkadotLogoProps) {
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

export default PolkadotLogo;
