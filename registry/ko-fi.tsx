// Ko-fi logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjY0MzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjM1MSAyLjcxNWMtMi43IDAtNC45ODYuMDI1LTYuODMuMjZDMi4wNzggMy4yODUgMCA1LjE1NCAwIDguNjFjMCAzLjUwNi4xODIgNi4xMyAxLjU4NSA4LjQ5MyAxLjU4NCAyLjcwMSA0LjIzMyA0LjE4MiA3LjY2MiA0LjE4MmguODNjNC4yMDkgMCA2LjQ5NC0yLjIzNCA3LjYzNy00YTkuNSA5LjUgMCAwIDAgMS4wOTEtMi4zMzhDMjEuNzkyIDE0LjY4OCAyNCAxMi4yMiAyNCA5LjIwOHYtLjQxNWMwLTMuMjQ3LTIuMTMtNS41MDctNS43OTItNS44Ny0xLjU1OC0uMTU2LTIuNjUtLjIwOC02Ljg1Ny0uMjA4bTAgMS45NDdjNC4yMDggMCA1LjA5LjA1MiA2LjU3MS4xODIgMi42MjQuMzExIDQuMTMgMS41ODQgNC4xMyA0di4zOWMwIDIuMTU2LTEuNzkyIDMuODQ0LTMuODcgMy44NDRoLS45MzVsLS4xNTYuNjQ5Yy0uMjA4IDEuMDEzLS41OTcgMS44MTgtMS4wMzkgMi41NDYtLjkwOSAxLjQyOC0yLjU0NSAzLjA2NC01LjkyMiAzLjA2NGgtLjgwNWMtMi41NzEgMC00LjgzMS0uODgzLTYuMDc4LTMuMTk1LTEuMDktMi0xLjI5OC00LjE1NS0xLjI5OC03LjUwNiAwLTIuMTgxLjg1Ny0zLjQwMiAzLjAxMi0zLjcxNCAxLjUzMy0uMjMzIDMuNTU5LS4yNiA2LjM5LS4yNm02LjU0NyAyLjI4N2MtLjQxNiAwLS42NS4yMzQtLjY1LjU0NnYyLjkzNWMwIC4zMTEuMjM0LjU0NS42NS41NDUgMS4zMjQgMCAyLjA1MS0uNzU0IDIuMDUxLTJzLS43MjctMi4wMjYtMi4wNTItMi4wMjZtLTEwLjM5LjE4MmMtMS44MTggMC0zLjAxMyAxLjQ4LTMuMDEzIDMuMTQyIDAgMS41MzMuODU4IDIuODU3IDEuOTQ5IDMuODk3LjcyNy43MDEgMS44NyAxLjQyOSAyLjY0OSAxLjg5NmExLjQ3IDEuNDcgMCAwIDAgMS41MDcgMGMuNzgtLjQ2NyAxLjkyMi0xLjE5NSAyLjYyMy0xLjg5NiAxLjExNy0xLjAzOSAxLjk3NC0yLjM2NCAxLjk3NC0zLjg5NyAwLTEuNjYyLTEuMjQ3LTMuMTQyLTMuMDM5LTMuMTQyLTEuMDY1IDAtMS43OTIuNTQ1LTIuMzM4IDEuMjk4LS40OTMtLjc1My0xLjI0Ni0xLjI5OC0yLjMxMi0xLjI5OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzUgMi43MmMtMi43IDAtNC45OC4wMi02LjgzLjI1QzIuMDggMy4yOCAwIDUuMTUgMCA4LjYxYzAgMy41LjE4IDYuMTMgMS41OSA4LjUgMS41OCAyLjcgNC4yMyA0LjE4IDcuNjYgNC4xOGguODNjNC4yIDAgNi41LTIuMjQgNy42My00YTEwIDEwIDAgMCAwIDEuMS0yLjM0QTUuNyA1LjcgMCAwIDAgMjQgOS4ydi0uNDJjMC0zLjI0LTIuMTMtNS41LTUuOC01Ljg3LTEuNTUtLjE1LTIuNjQtLjItNi44NS0uMm0wIDEuOTRjNC4yIDAgNS4xLjA1IDYuNTcuMTggMi42My4zMiA0LjEzIDEuNTkgNC4xMyA0di40YTMuODcgMy44NyAwIDAgMS0zLjg3IDMuODRoLS45M2wtLjE2LjY1YTggOCAwIDAgMS0xLjA0IDIuNTRjLS45IDEuNDMtMi41NCAzLjA3LTUuOTIgMy4wN2gtLjhjLTIuNTggMC00Ljg0LS44OS02LjA4LTMuMi0xLjEtMi0xLjMtNC4xNS0xLjMtNy41IDAtMi4xOS44Ni0zLjQgMy4wMS0zLjcyYTQ3IDQ3IDAgMCAxIDYuNC0uMjZtNi41NCAyLjI5Yy0uNDIgMC0uNjUuMjMtLjY1LjU0djIuOTRjMCAuMzEuMjMuNTUuNjUuNTUgMS4zMiAwIDIuMDUtLjc2IDIuMDUtMnMtLjczLTIuMDMtMi4wNS0yLjAzbS0xMC40LjE4Yy0xLjgxIDAtMyAxLjQ4LTMgMy4xNCAwIDEuNTQuODUgMi44NiAxLjk0IDMuOS43My43IDEuODcgMS40MyAyLjY1IDEuOWExLjUgMS41IDAgMCAwIDEuNSAwYy43OS0uNDcgMS45My0xLjIgMi42My0xLjkgMS4xMi0xLjA0IDEuOTgtMi4zNiAxLjk4LTMuOWEzLjA2IDMuMDYgMCAwIDAtMy4wNC0zLjE0Yy0xLjA3IDAtMS44LjU1LTIuMzQgMS4zYTIuNyAyLjcgMCAwIDAtMi4zMS0xLjMiLz48L3N2Zz4K\") center / contain no-repeat";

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
