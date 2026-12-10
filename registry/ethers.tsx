// Ethers logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNTM1YTAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDE3LjQ0M2MtMTIuNTQ3IDEuNjQtMjEuNTAzIDMuNjEtMjEuNjM2LTQuNDc0IDAgMCAuMjc0LTMuMTMzIDQuMTE2LTMuMzMgMCAwIC4xMy0yLjc4MiAzLjA2NS0zLjA5NyAxLjU3OC0uMTcxIDMuMzcgMS40NTQgMy41NjUgMy4xNjUgMCAwIDMuODgzLS43MTkgNC4wNTEgMy4wNjcuMDU5IDEuMzItLjIzOCAzLjU2My0zLjk4MyAzLjQ2NSAwIDAtMi4xNjctLjI5NC0yLjQ2MS0zLjY0NC0uNjEgNi40ODUgOC43NjcgNi4xMDggOC45MDIuMjE4LjA2LTIuNTQ3LTEuNTcyLTUuMTY3LTUuMjQ2LTQuNjc2LTIuMDE0LTUuMDY2LTcuMzc1LTQuNzc1LTkuMzctLjA3Ni0yLjg1NCAwLTUuMDM1IDIuMTk2LTUuMDAzIDUuMDY0LjExIDkuMjMgMTIuOTU0IDYuNDQ3IDI0IDQuMzE4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzZjUyZDMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDE3LjQ0M2MtMTIuNTQ3IDEuNjQtMjEuNTAzIDMuNjEtMjEuNjM2LTQuNDc0IDAgMCAuMjc0LTMuMTMzIDQuMTE2LTMuMzMgMCAwIC4xMy0yLjc4MiAzLjA2NS0zLjA5NyAxLjU3OC0uMTcxIDMuMzcgMS40NTQgMy41NjUgMy4xNjUgMCAwIDMuODgzLS43MTkgNC4wNTEgMy4wNjcuMDU5IDEuMzItLjIzOCAzLjU2My0zLjk4MyAzLjQ2NSAwIDAtMi4xNjctLjI5NC0yLjQ2MS0zLjY0NC0uNjEgNi40ODUgOC43NjcgNi4xMDggOC45MDIuMjE4LjA2LTIuNTQ3LTEuNTcyLTUuMTY3LTUuMjQ2LTQuNjc2LTIuMDE0LTUuMDY2LTcuMzc1LTQuNzc1LTkuMzctLjA3Ni0yLjg1NCAwLTUuMDM1IDIuMTk2LTUuMDAzIDUuMDY0LjExIDkuMjMgMTIuOTU0IDYuNDQ3IDI0IDQuMzE4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTcuNDQzYy0xMi41NDcgMS42NC0yMS41MDMgMy42MS0yMS42MzYtNC40NzQgMCAwIC4yNzQtMy4xMzMgNC4xMTYtMy4zMyAwIDAgLjEzLTIuNzgyIDMuMDY1LTMuMDk3IDEuNTc4LS4xNzEgMy4zNyAxLjQ1NCAzLjU2NSAzLjE2NSAwIDAgMy44ODMtLjcxOSA0LjA1MSAzLjA2Ny4wNTkgMS4zMi0uMjM4IDMuNTYzLTMuOTgzIDMuNDY1IDAgMC0yLjE2Ny0uMjk0LTIuNDYxLTMuNjQ0LS42MSA2LjQ4NSA4Ljc2NyA2LjEwOCA4LjkwMi4yMTguMDYtMi41NDctMS41NzItNS4xNjctNS4yNDYtNC42NzYtMi4wMTQtNS4wNjYtNy4zNzUtNC43NzUtOS4zNy0uMDc2LTIuODU0IDAtNS4wMzUgMi4xOTYtNS4wMDMgNS4wNjQuMTEgOS4yMyAxMi45NTQgNi40NDcgMjQgNC4zMTgiLz48L3N2Zz4K\") center / contain no-repeat";

export type EthersLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ethers, brand colour #2535A0. */
export function EthersLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ethers", style, ...props }: EthersLogoProps) {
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

export default EthersLogo;
