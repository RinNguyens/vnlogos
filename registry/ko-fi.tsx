// Ko-fi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjY0MzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjM1MSAyLjcxNWMtMi43IDAtNC45ODYuMDI1LTYuODMuMjZDMi4wNzggMy4yODUgMCA1LjE1NCAwIDguNjFjMCAzLjUwNi4xODIgNi4xMyAxLjU4NSA4LjQ5MyAxLjU4NCAyLjcwMSA0LjIzMyA0LjE4MiA3LjY2MiA0LjE4MmguODNjNC4yMDkgMCA2LjQ5NC0yLjIzNCA3LjYzNy00YTkuNSA5LjUgMCAwIDAgMS4wOTEtMi4zMzhDMjEuNzkyIDE0LjY4OCAyNCAxMi4yMiAyNCA5LjIwOHYtLjQxNWMwLTMuMjQ3LTIuMTMtNS41MDctNS43OTItNS44Ny0xLjU1OC0uMTU2LTIuNjUtLjIwOC02Ljg1Ny0uMjA4bTAgMS45NDdjNC4yMDggMCA1LjA5LjA1MiA2LjU3MS4xODIgMi42MjQuMzExIDQuMTMgMS41ODQgNC4xMyA0di4zOWMwIDIuMTU2LTEuNzkyIDMuODQ0LTMuODcgMy44NDRoLS45MzVsLS4xNTYuNjQ5Yy0uMjA4IDEuMDEzLS41OTcgMS44MTgtMS4wMzkgMi41NDYtLjkwOSAxLjQyOC0yLjU0NSAzLjA2NC01LjkyMiAzLjA2NGgtLjgwNWMtMi41NzEgMC00LjgzMS0uODgzLTYuMDc4LTMuMTk1LTEuMDktMi0xLjI5OC00LjE1NS0xLjI5OC03LjUwNiAwLTIuMTgxLjg1Ny0zLjQwMiAzLjAxMi0zLjcxNCAxLjUzMy0uMjMzIDMuNTU5LS4yNiA2LjM5LS4yNm02LjU0NyAyLjI4N2MtLjQxNiAwLS42NS4yMzQtLjY1LjU0NnYyLjkzNWMwIC4zMTEuMjM0LjU0NS42NS41NDUgMS4zMjQgMCAyLjA1MS0uNzU0IDIuMDUxLTJzLS43MjctMi4wMjYtMi4wNTItMi4wMjZtLTEwLjM5LjE4MmMtMS44MTggMC0zLjAxMyAxLjQ4LTMuMDEzIDMuMTQyIDAgMS41MzMuODU4IDIuODU3IDEuOTQ5IDMuODk3LjcyNy43MDEgMS44NyAxLjQyOSAyLjY0OSAxLjg5NmExLjQ3IDEuNDcgMCAwIDAgMS41MDcgMGMuNzgtLjQ2NyAxLjkyMi0xLjE5NSAyLjYyMy0xLjg5NiAxLjExNy0xLjAzOSAxLjk3NC0yLjM2NCAxLjk3NC0zLjg5NyAwLTEuNjYyLTEuMjQ3LTMuMTQyLTMuMDM5LTMuMTQyLTEuMDY1IDAtMS43OTIuNTQ1LTIuMzM4IDEuMjk4LS40OTMtLjc1My0xLjI0Ni0xLjI5OC0yLjMxMi0xLjI5OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzUxIDIuNzE1Yy0yLjcgMC00Ljk4Ni4wMjUtNi44My4yNkMyLjA3OCAzLjI4NSAwIDUuMTU0IDAgOC42MWMwIDMuNTA2LjE4MiA2LjEzIDEuNTg1IDguNDkzIDEuNTg0IDIuNzAxIDQuMjMzIDQuMTgyIDcuNjYyIDQuMTgyaC44M2M0LjIwOSAwIDYuNDk0LTIuMjM0IDcuNjM3LTRhOS41IDkuNSAwIDAgMCAxLjA5MS0yLjMzOEMyMS43OTIgMTQuNjg4IDI0IDEyLjIyIDI0IDkuMjA4di0uNDE1YzAtMy4yNDctMi4xMy01LjUwNy01Ljc5Mi01Ljg3LTEuNTU4LS4xNTYtMi42NS0uMjA4LTYuODU3LS4yMDhtMCAxLjk0N2M0LjIwOCAwIDUuMDkuMDUyIDYuNTcxLjE4MiAyLjYyNC4zMTEgNC4xMyAxLjU4NCA0LjEzIDR2LjM5YzAgMi4xNTYtMS43OTIgMy44NDQtMy44NyAzLjg0NGgtLjkzNWwtLjE1Ni42NDljLS4yMDggMS4wMTMtLjU5NyAxLjgxOC0xLjAzOSAyLjU0Ni0uOTA5IDEuNDI4LTIuNTQ1IDMuMDY0LTUuOTIyIDMuMDY0aC0uODA1Yy0yLjU3MSAwLTQuODMxLS44ODMtNi4wNzgtMy4xOTUtMS4wOS0yLTEuMjk4LTQuMTU1LTEuMjk4LTcuNTA2IDAtMi4xODEuODU3LTMuNDAyIDMuMDEyLTMuNzE0IDEuNTMzLS4yMzMgMy41NTktLjI2IDYuMzktLjI2bTYuNTQ3IDIuMjg3Yy0uNDE2IDAtLjY1LjIzNC0uNjUuNTQ2djIuOTM1YzAgLjMxMS4yMzQuNTQ1LjY1LjU0NSAxLjMyNCAwIDIuMDUxLS43NTQgMi4wNTEtMnMtLjcyNy0yLjAyNi0yLjA1Mi0yLjAyNm0tMTAuMzkuMTgyYy0xLjgxOCAwLTMuMDEzIDEuNDgtMy4wMTMgMy4xNDIgMCAxLjUzMy44NTggMi44NTcgMS45NDkgMy44OTcuNzI3LjcwMSAxLjg3IDEuNDI5IDIuNjQ5IDEuODk2YTEuNDcgMS40NyAwIDAgMCAxLjUwNyAwYy43OC0uNDY3IDEuOTIyLTEuMTk1IDIuNjIzLTEuODk2IDEuMTE3LTEuMDM5IDEuOTc0LTIuMzY0IDEuOTc0LTMuODk3IDAtMS42NjItMS4yNDctMy4xNDItMy4wMzktMy4xNDItMS4wNjUgMC0xLjc5Mi41NDUtMi4zMzggMS4yOTgtLjQ5My0uNzUzLTEuMjQ2LTEuMjk4LTIuMzEyLTEuMjk4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KoFiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ko-fi, brand colour #FF6433. */
export function KoFiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ko-fi", style, ...props }: KoFiLogoProps) {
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

export default KoFiLogo;
