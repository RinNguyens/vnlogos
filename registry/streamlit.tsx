// Streamlit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjRiNGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE2LjY3MyAxMS4zMiA2Ljg2Mi0zLjYxOGMuMjMzLS4xMzYuNTU0LjEyLjQ0Mi4zODdMMjAuNDYzIDE3LjF6bS04LjU1Ni0uMjI5IDMuNDczLTUuMTg3Yy4yMDMtLjMyOC41NzgtLjMxNi43OTMtLjAyOGw3Ljg4NiAxMS43NXptLTMuMzc1IDcuMjVjLS4yOCAwLS44MzUtLjI4NC0uOTkzLS43MTZsLTMuNzItOS40NmMtLjExOC0uMzMxLjEzOS0uNjE0LjQ4LS40NjRsMTkuNDc0IDEwLjMwNmMtLjE0OS4xNDctLjQ1My4zMzctLjcyLjMzNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTYuNjczIDExLjMyIDYuODYyLTMuNjE4Yy4yMzMtLjEzNi41NTQuMTIuNDQyLjM4N0wyMC40NjMgMTcuMXptLTguNTU2LS4yMjkgMy40NzMtNS4xODdjLjIwMy0uMzI4LjU3OC0uMzE2Ljc5My0uMDI4bDcuODg2IDExLjc1em0tMy4zNzUgNy4yNWMtLjI4IDAtLjgzNS0uMjg0LS45OTMtLjcxNmwtMy43Mi05LjQ2Yy0uMTE4LS4zMzEuMTM5LS42MTQuNDgtLjQ2NGwxOS40NzQgMTAuMzA2Yy0uMTQ5LjE0Ny0uNDUzLjMzNy0uNzIuMzM0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StreamlitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Streamlit, brand colour #FF4B4B. */
export function StreamlitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Streamlit", style, ...props }: StreamlitLogoProps) {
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

export default StreamlitLogo;
