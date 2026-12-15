// Inferno logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHBhdGggZmlsbD0iIzQ5NDk0OSIgZD0ibTg0LjExIDU4LjczLTMuMzMgMi4yMmMtMjcuNSAxNy45OC00MS45NyA0My41Ni00Mi4zIDc2LjMxLS40MyA0MS45IDI5LjA4IDc4LjMzIDY5LjkxIDg3LjcgNTIuNyAxMi4xIDEwNC44Ny0yNi4xIDEwOS4xLTc5LjkyIDMuMzYtNDIuNTYtMjUuNDItODAuOC02Ni4wMi05NC4wMS02LjEzLTYuODMtMTEuNjktMjkuNzgtMi4wMS00MC4yMyAzOS45IDguODcgNjkuODMgMjkuMjUgODkuMTIgNjIuMDcgNDIuMTcgNzEuNzYgNC4yNiAxNjUuMy03NS44NiAxODcuNjRDODguMyAyODEuMjYgMTMgMjMyLjIgMS44NyAxNTUuN2MtMTIuMzUtNzEuMzIgMzgtMTM0Ljc3IDEwOS4wNi0xNDUuNDMtMTYuNTggMTUtMjUuNDUgMzUuNTgtMjYuODMgNDguNDYiLz48cGF0aCBmaWxsPSIjZmIzMjM5IiBkPSJNMTc5LjU4IDExOS40NmM1Ljc0LTEwLjcgNS40OC0yMS44OCAyLjIyLTMzLjE5LS44LTIuNzgtMi40Ni03LjU2LTMuNTktMTAuNjggMTkuMTggMTQuMTggMzUuNTcgNDguMjYgMjcuMjQgODIuMTQtNy43MSAzMS4zOC0zNy44IDU2LjY2LTY4LjgyIDU5LjU4LTM5Ljk2IDMuNzctNzEuMDMtMjAuMTgtODIuNzMtNDkuMjktMTIuNDctMzEuMDMtMi40OC02OS4yIDE4Ljk1LTg4LjItMTAuNDkgMjEuMS03LjI0IDM3Ljg3LTIuOTYgNDQuMTIgNC43NyA2Ljk2IDEyLjM1IDEwLjU2IDE5Ljc1IDguNSA3Ljc4LTIuMTYgMTMuNzUtOS4xMiAxMy42MS0xOC0uMDktNS45Mi0xLjE0LTEyLjYtMy40OC0xNy45NS0xMy44Ny0zMS42Ny0yLjMtNjAuMjQgMjAuMDYtNzkuOTJBMTM1IDEzNSAwIDAgMSAxNDMuNDggMGMtMTAuNTYgMTUtMTIuMzUgMzMuMjYtNC4zMyA1MC4yNSA0LjcgOS4yNiAxMC43MyAxOC45NCAxNi4wNSAyNy44NyA5LjU1IDE2LjA2IDE1LjQxIDMyLjU4IDEyLjg4IDUxLjc0LS4wMy4yIDcuNi0yLjk2IDExLjUtMTAuNCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTg0LjExIDU4LjczLTMuMzMgMi4yMmMtMjcuNSAxNy45OC00MS45NyA0My41Ni00Mi4zIDc2LjMxLS40MyA0MS45IDI5LjA4IDc4LjMzIDY5LjkxIDg3LjcgNTIuNyAxMi4xIDEwNC44Ny0yNi4xIDEwOS4xLTc5LjkyIDMuMzYtNDIuNTYtMjUuNDItODAuOC02Ni4wMi05NC4wMS02LjEzLTYuODMtMTEuNjktMjkuNzgtMi4wMS00MC4yMyAzOS45IDguODcgNjkuODMgMjkuMjUgODkuMTIgNjIuMDcgNDIuMTcgNzEuNzYgNC4yNiAxNjUuMy03NS44NiAxODcuNjRDODguMyAyODEuMjYgMTMgMjMyLjIgMS44NyAxNTUuN2MtMTIuMzUtNzEuMzIgMzgtMTM0Ljc3IDEwOS4wNi0xNDUuNDMtMTYuNTggMTUtMjUuNDUgMzUuNTgtMjYuODMgNDguNDYiLz48cGF0aCBmaWxsPSIjZmIzMjM5IiBkPSJNMTc5LjU4IDExOS40NmM1Ljc0LTEwLjcgNS40OC0yMS44OCAyLjIyLTMzLjE5LS44LTIuNzgtMi40Ni03LjU2LTMuNTktMTAuNjggMTkuMTggMTQuMTggMzUuNTcgNDguMjYgMjcuMjQgODIuMTQtNy43MSAzMS4zOC0zNy44IDU2LjY2LTY4LjgyIDU5LjU4LTM5Ljk2IDMuNzctNzEuMDMtMjAuMTgtODIuNzMtNDkuMjktMTIuNDctMzEuMDMtMi40OC02OS4yIDE4Ljk1LTg4LjItMTAuNDkgMjEuMS03LjI0IDM3Ljg3LTIuOTYgNDQuMTIgNC43NyA2Ljk2IDEyLjM1IDEwLjU2IDE5Ljc1IDguNSA3Ljc4LTIuMTYgMTMuNzUtOS4xMiAxMy42MS0xOC0uMDktNS45Mi0xLjE0LTEyLjYtMy40OC0xNy45NS0xMy44Ny0zMS42Ny0yLjMtNjAuMjQgMjAuMDYtNzkuOTJBMTM1IDEzNSAwIDAgMSAxNDMuNDggMGMtMTAuNTYgMTUtMTIuMzUgMzMuMjYtNC4zMyA1MC4yNSA0LjcgOS4yNiAxMC43MyAxOC45NCAxNi4wNSAyNy44NyA5LjU1IDE2LjA2IDE1LjQxIDMyLjU4IDEyLjg4IDUxLjc0LS4wMy4yIDcuNi0yLjk2IDExLjUtMTAuNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjY2Ij48ZGVmcz48bWFzayBpZD0iaW5mZXJuby1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNjYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im04NC4xMSA1OC43My0zLjMzIDIuMjJjLTI3LjUgMTcuOTgtNDEuOTcgNDMuNTYtNDIuMyA3Ni4zMS0uNDMgNDEuOSAyOS4wOCA3OC4zMyA2OS45MSA4Ny43IDUyLjcgMTIuMSAxMDQuODctMjYuMSAxMDkuMS03OS45MiAzLjM2LTQyLjU2LTI1LjQyLTgwLjgtNjYuMDItOTQuMDEtNi4xMy02LjgzLTExLjY5LTI5Ljc4LTIuMDEtNDAuMjMgMzkuOSA4Ljg3IDY5LjgzIDI5LjI1IDg5LjEyIDYyLjA3IDQyLjE3IDcxLjc2IDQuMjYgMTY1LjMtNzUuODYgMTg3LjY0Qzg4LjMgMjgxLjI2IDEzIDIzMi4yIDEuODcgMTU1LjdjLTEyLjM1LTcxLjMyIDM4LTEzNC43NyAxMDkuMDYtMTQ1LjQzLTE2LjU4IDE1LTI1LjQ1IDM1LjU4LTI2LjgzIDQ4LjQ2Ii8+PHBhdGggZD0iTTE3OS41OCAxMTkuNDZjNS43NC0xMC43IDUuNDgtMjEuODggMi4yMi0zMy4xOS0uOC0yLjc4LTIuNDYtNy41Ni0zLjU5LTEwLjY4IDE5LjE4IDE0LjE4IDM1LjU3IDQ4LjI2IDI3LjI0IDgyLjE0LTcuNzEgMzEuMzgtMzcuOCA1Ni42Ni02OC44MiA1OS41OC0zOS45NiAzLjc3LTcxLjAzLTIwLjE4LTgyLjczLTQ5LjI5LTEyLjQ3LTMxLjAzLTIuNDgtNjkuMiAxOC45NS04OC4yLTEwLjQ5IDIxLjEtNy4yNCAzNy44Ny0yLjk2IDQ0LjEyIDQuNzcgNi45NiAxMi4zNSAxMC41NiAxOS43NSA4LjUgNy43OC0yLjE2IDEzLjc1LTkuMTIgMTMuNjEtMTgtLjA5LTUuOTItMS4xNC0xMi42LTMuNDgtMTcuOTUtMTMuODctMzEuNjctMi4zLTYwLjI0IDIwLjA2LTc5LjkyQTEzNSAxMzUgMCAwIDEgMTQzLjQ4IDBjLTEwLjU2IDE1LTEyLjM1IDMzLjI2LTQuMzMgNTAuMjUgNC43IDkuMjYgMTAuNzMgMTguOTQgMTYuMDUgMjcuODcgOS41NSAxNi4wNiAxNS40MSAzMi41OCAxMi44OCA1MS43NC0uMDMuMiA3LjYtMi45NiAxMS41LTEwLjQiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjY2SDB6IiBtYXNrPSJ1cmwoI2luZmVybm8tbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type InfernoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Inferno, brand colour #494949. */
export function InfernoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Inferno", style, ...props }: InfernoLogoProps) {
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

export default InfernoLogo;
