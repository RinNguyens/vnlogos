// Quack AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQ0Ljc1IDMxLjM4IDE3NC43NSAxNzQuNzUiPjxwYXRoIGZpbGw9IiNmZGRhMDIiIGQ9Im04MC4xIDMyLjEyLS42Mi42My4wNSAxNi4zN2MuMDIgMTMuMi0uMDMgMTYuNDUtLjMgMTYuNzgtLjI4LjMyLS44LjQtMi43My4zNS0xLjMtLjA1LTguNzUtLjA1LTE2LjU1LS4wMy0xMy45Mi4wMy0xNC4yLjAzLTE0LjcuNTMtLjUyLjUyLS41Mi41Mi0uNDcgNTAuOTUuMDIgMjcuNzMuMSA1MC45LjE1IDUxLjUuMjIgMS44Ny0uNzMgMS43NyAxNy4wNyAxLjggMTcuMzMuMDIgMTcuNS4wNSAxNy41IDEuMzIuMDMuNDUuMDUgNy45OC4wOCAxNi43NS4wNCAxNS40OC4wNyAxNS45OC41MiAxNi4zMy44NS42IDY4LjE4LjUzIDY4LjczLS4xLjY3LS43NS43NS0yLjEuNzctMTcuOWwuMDItMTUuNTIuNzYtLjM4Yy42NS0uMzIgMy4wMi0uMzggMTYuNDUtLjQ1IDE1Ljc1LS4wOCAxNy4zNyAwIDE3LjQ1Ljc3LjAyLjE4LjAyIDcuNS0uMDMgMTYuMy0uMDUgMTYuODEtLjAyIDE3LjIgMS4wNSAxNy41OC4zMi4xMiA3LjguMTUgMTYuNjMuMDhsMTYuMDUtLjE2LjU3LS41NS41NS0uNTcuMDUtMTAuMDUuMS0xNi4zYy4wOC03LjE4LjIzLTYuNzUtMi40LTcuMDMtLjg3LS4xLTguMzItLjEyLTE2LjU1LS4wNS04LjI1LjA4LTE1LjEuMDUtMTUuMjUtLjA1LS4yLS4xMi0uMy0xNC4yNy0uMzUtNTIuMDUtLjA4LTQzLjU1LS4xMi01MS45Ny0uNDItNTIuMy0uMy0uNC0xLjgzLS40Mi0xNy4yNS0uNDItOS45MyAwLTE3LjA2LS4xLTE3LjI4LS4yNS0uMy0uMTgtLjM1LTEuMjMtLjI1LTYuOTMuMjUtMTMuNzcuMDMtMjYuOTItLjQyLTI3LjI3LS4zMy0uMjMtNy42MS0uMy0zNC4zOC0uM0g4MC43M3ptNjkuNCAzNC4zOGMuMTggMTMuMDUuMDUgMTA0LjA1LS4xNSAxMDQuMjUtLjQyLjQzLTY4Ljg1LjM3LTY5LjI3LS4wNy0uNTgtLjU4LS41OC0xMDMuMjYuMDItMTAzLjkxLjQtLjQ1IDEuMzUtLjQ3IDM0LjktLjQyIDE4Ljk3IDAgMzQuNS4wNyAzNC41LjE1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQ0Ljc1IDMxLjM4IDE3NC43NSAxNzQuNzUiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTgwLjEgMzIuMTItLjYyLjYzLjA1IDE2LjM3Yy4wMiAxMy4yLS4wMyAxNi40NS0uMyAxNi43OC0uMjguMzItLjguNC0yLjczLjM1LTEuMy0uMDUtOC43NS0uMDUtMTYuNTUtLjAzLTEzLjkyLjAzLTE0LjIuMDMtMTQuNy41My0uNTIuNTItLjUyLjUyLS40NyA1MC45NS4wMiAyNy43My4xIDUwLjkuMTUgNTEuNS4yMiAxLjg3LS43MyAxLjc3IDE3LjA3IDEuOCAxNy4zMy4wMiAxNy41LjA1IDE3LjUgMS4zMi4wMy40NS4wNSA3Ljk4LjA4IDE2Ljc1LjA0IDE1LjQ4LjA3IDE1Ljk4LjUyIDE2LjMzLjg1LjYgNjguMTguNTMgNjguNzMtLjEuNjctLjc1Ljc1LTIuMS43Ny0xNy45bC4wMi0xNS41Mi43Ni0uMzhjLjY1LS4zMiAzLjAyLS4zOCAxNi40NS0uNDUgMTUuNzUtLjA4IDE3LjM3IDAgMTcuNDUuNzcuMDIuMTguMDIgNy41LS4wMyAxNi4zLS4wNSAxNi44MS0uMDIgMTcuMiAxLjA1IDE3LjU4LjMyLjEyIDcuOC4xNSAxNi42My4wOGwxNi4wNS0uMTYuNTctLjU1LjU1LS41Ny4wNS0xMC4wNS4xLTE2LjNjLjA4LTcuMTguMjMtNi43NS0yLjQtNy4wMy0uODctLjEtOC4zMi0uMTItMTYuNTUtLjA1LTguMjUuMDgtMTUuMS4wNS0xNS4yNS0uMDUtLjItLjEyLS4zLTE0LjI3LS4zNS01Mi4wNS0uMDgtNDMuNTUtLjEyLTUxLjk3LS40Mi01Mi4zLS4zLS40LTEuODMtLjQyLTE3LjI1LS40Mi05LjkzIDAtMTcuMDYtLjEtMTcuMjgtLjI1LS4zLS4xOC0uMzUtMS4yMy0uMjUtNi45My4yNS0xMy43Ny4wMy0yNi45Mi0uNDItMjcuMjctLjMzLS4yMy03LjYxLS4zLTM0LjM4LS4zSDgwLjczem02OS40IDM0LjM4Yy4xOCAxMy4wNS4wNSAxMDQuMDUtLjE1IDEwNC4yNS0uNDIuNDMtNjguODUuMzctNjkuMjctLjA3LS41OC0uNTgtLjU4LTEwMy4yNi4wMi0xMDMuOTEuNC0uNDUgMS4zNS0uNDcgMzQuOS0uNDIgMTguOTcgMCAzNC41LjA3IDM0LjUuMTUiLz48L3N2Zz4K\") center / contain no-repeat";

export type QuackAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Quack AI, brand colour #FDDA02. */
export function QuackAiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Quack AI", style, ...props }: QuackAiLogoProps) {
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

export default QuackAiLogo;
