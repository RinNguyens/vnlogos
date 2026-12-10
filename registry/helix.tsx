// Helix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyODE3MzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjk2OCA0Ljk3IDQuMzY0IDB2My41NWMwIC40NDkuMjM5Ljg2My42MjcgMS4wODdsNC4yNzYgMi40N3ptNS4zMzkgMy4wODMtMy43IDIuMTM4IDQuODYgMi44MDdjLjExLS4xOS4xNy0uNDA3LjE3LS42MzNWOS41NTJjMC0uNDUyLS4yNDEtLjg3LS42MzMtMS4wOTZ6bTEuMzMgMTIuMzk3YzAtLjQ0OS0uMjQtLjg2My0uNjI3LTEuMDg3bC00LjI1My0yLjQ1Ni0zLjcgMi4xMzdMMTkuNjM3IDI0em0tMTMuOTItNC40OSAzLjctMi4xMzdjLTIuNzAzLTEuNTYyLTQuODg0LTIuODItNC44ODQtMi44MmExLjI2IDEuMjYgMCAwIDAtLjE3LjYzMnYyLjgxM2MwIC40NTIuMjQyLjg3LjYzNCAxLjA5NnptLS4yODctMS4yNTJhLjkzLjkzIDAgMCAxIC4zNDMtLjM0MmwxMi40NTUtNy4xOTQtLjAxLjAwNy43ODYtLjQ1NWMuMzkyLS4yMjYuNjMzLS42NDMuNjMzLTEuMDk2VjIuODE1YzAtLjQ1Mi0uMjQxLS44Ny0uNjMzLTEuMDk2bC0uNzY1LS40NDJhLjk0NC45NDQgMCAwIDEtLjAwNSAxLjYxN2wtLjAwNi4wMDQtMTMuMjMxIDcuNjQxYTEuMjYgMS4yNiAwIDAgMC0uNjMzIDEuMDk2djIuODEzYzAgLjQ1My4yNC44Ny42MzMgMS4wOTZsLjcyLjQxNmguMDAyYS45NDQuOTQ0IDAgMCAxLS4yOS0xLjI1Mm0xMi44NzMtNi42NTJhLjk0NS45NDUgMCAwIDEtLjA3IDEuNTc1bC0uMDA1LjAwNC0xMy4yMzEgNy42NDFhMS4yNiAxLjI2IDAgMCAwLS42MzMgMS4wOTZ2Mi44MTNjMCAuNDUyLjI0Ljg3LjYzMyAxLjA5NmwuNzY1LjQ0MmEuOTQ1Ljk0NSAwIDAgMSAuMDEtMS42MmwxMi40NTYtNy4xOTQtLjAxLjAwNi43ODYtLjQ1NGMuMzkyLS4yMjYuNjMzLS42NDQuNjMzLTEuMDk2VjkuNTUyYzAtLjQ1My0uMjQxLS44Ny0uNjMzLTEuMDk2bC0uNjk3LS40MDN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjk2OCA0Ljk3IDQuMzY0IDB2My41NWMwIC40NDkuMjM5Ljg2My42MjcgMS4wODdsNC4yNzYgMi40N3ptNS4zMzkgMy4wODMtMy43IDIuMTM4IDQuODYgMi44MDdjLjExLS4xOS4xNy0uNDA3LjE3LS42MzNWOS41NTJjMC0uNDUyLS4yNDEtLjg3LS42MzMtMS4wOTZ6bTEuMzMgMTIuMzk3YzAtLjQ0OS0uMjQtLjg2My0uNjI3LTEuMDg3bC00LjI1My0yLjQ1Ni0zLjcgMi4xMzdMMTkuNjM3IDI0em0tMTMuOTItNC40OSAzLjctMi4xMzdjLTIuNzAzLTEuNTYyLTQuODg0LTIuODItNC44ODQtMi44MmExLjI2IDEuMjYgMCAwIDAtLjE3LjYzMnYyLjgxM2MwIC40NTIuMjQyLjg3LjYzNCAxLjA5NnptLS4yODctMS4yNTJhLjkzLjkzIDAgMCAxIC4zNDMtLjM0MmwxMi40NTUtNy4xOTQtLjAxLjAwNy43ODYtLjQ1NWMuMzkyLS4yMjYuNjMzLS42NDMuNjMzLTEuMDk2VjIuODE1YzAtLjQ1Mi0uMjQxLS44Ny0uNjMzLTEuMDk2bC0uNzY1LS40NDJhLjk0NC45NDQgMCAwIDEtLjAwNSAxLjYxN2wtLjAwNi4wMDQtMTMuMjMxIDcuNjQxYTEuMjYgMS4yNiAwIDAgMC0uNjMzIDEuMDk2djIuODEzYzAgLjQ1My4yNC44Ny42MzMgMS4wOTZsLjcyLjQxNmguMDAyYS45NDQuOTQ0IDAgMCAxLS4yOS0xLjI1Mm0xMi44NzMtNi42NTJhLjk0NS45NDUgMCAwIDEtLjA3IDEuNTc1bC0uMDA1LjAwNC0xMy4yMzEgNy42NDFhMS4yNiAxLjI2IDAgMCAwLS42MzMgMS4wOTZ2Mi44MTNjMCAuNDUyLjI0Ljg3LjYzMyAxLjA5NmwuNzY1LjQ0MmEuOTQ1Ljk0NSAwIDAgMSAuMDEtMS42MmwxMi40NTYtNy4xOTQtLjAxLjAwNi43ODYtLjQ1NGMuMzkyLS4yMjYuNjMzLS42NDQuNjMzLTEuMDk2VjkuNTUyYzAtLjQ1My0uMjQxLS44Ny0uNjMzLTEuMDk2bC0uNjk3LS40MDN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuOTY4IDQuOTcgNC4zNjQgMHYzLjU1YzAgLjQ0OS4yMzkuODYzLjYyNyAxLjA4N2w0LjI3NiAyLjQ3em01LjMzOSAzLjA4My0zLjcgMi4xMzggNC44NiAyLjgwN2MuMTEtLjE5LjE3LS40MDcuMTctLjYzM1Y5LjU1MmMwLS40NTItLjI0MS0uODctLjYzMy0xLjA5NnptMS4zMyAxMi4zOTdjMC0uNDQ5LS4yNC0uODYzLS42MjctMS4wODdsLTQuMjUzLTIuNDU2LTMuNyAyLjEzN0wxOS42MzcgMjR6bS0xMy45Mi00LjQ5IDMuNy0yLjEzN2MtMi43MDMtMS41NjItNC44ODQtMi44Mi00Ljg4NC0yLjgyYTEuMjYgMS4yNiAwIDAgMC0uMTcuNjMydjIuODEzYzAgLjQ1Mi4yNDIuODcuNjM0IDEuMDk2em0tLjI4Ny0xLjI1MmEuOTMuOTMgMCAwIDEgLjM0My0uMzQybDEyLjQ1NS03LjE5NC0uMDEuMDA3Ljc4Ni0uNDU1Yy4zOTItLjIyNi42MzMtLjY0My42MzMtMS4wOTZWMi44MTVjMC0uNDUyLS4yNDEtLjg3LS42MzMtMS4wOTZsLS43NjUtLjQ0MmEuOTQ0Ljk0NCAwIDAgMS0uMDA1IDEuNjE3bC0uMDA2LjAwNC0xMy4yMzEgNy42NDFhMS4yNiAxLjI2IDAgMCAwLS42MzMgMS4wOTZ2Mi44MTNjMCAuNDUzLjI0Ljg3LjYzMyAxLjA5NmwuNzIuNDE2aC4wMDJhLjk0NC45NDQgMCAwIDEtLjI5LTEuMjUybTEyLjg3My02LjY1MmEuOTQ1Ljk0NSAwIDAgMS0uMDcgMS41NzVsLS4wMDUuMDA0LTEzLjIzMSA3LjY0MWExLjI2IDEuMjYgMCAwIDAtLjYzMyAxLjA5NnYyLjgxM2MwIC40NTIuMjQuODcuNjMzIDEuMDk2bC43NjUuNDQyYS45NDUuOTQ1IDAgMCAxIC4wMS0xLjYybDEyLjQ1Ni03LjE5NC0uMDEuMDA2Ljc4Ni0uNDU0Yy4zOTItLjIyNi42MzMtLjY0NC42MzMtMS4wOTZWOS41NTJjMC0uNDUzLS4yNDEtLjg3LS42MzMtMS4wOTZsLS42OTctLjQwM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type HelixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Helix, brand colour #281733. */
export function HelixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Helix", style, ...props }: HelixLogoProps) {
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

export default HelixLogo;
