// Elixir logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0YjI3NWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5Ljc5MyAxNi41NzVjMCAzLjc1Mi0yLjkyNyA3LjQyNi03Ljc0MyA3LjQyNi01LjI0OSAwLTcuODQzLTMuNzEtNy44NDMtOC4yOSAwLTUuMjEgMy44OTItMTIuOTUyIDgtMTUuNjQ3YS4zOTcuMzk3IDAgMCAxIC42MS4zNzEgOS43MiA5LjcyIDAgMCAwIDEuNjk0IDYuNTE4Yy41MjIuNzk1IDEuMDkyIDEuNDc4IDEuNzYzIDIuMzUyLjk0IDEuMjI3IDEuNjM3IDEuOTA2IDIuNjQ0IDMuODQybC4wMTUuMDI4YTcuMSA3LjEgMCAwIDEgLjg2IDMuNCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4NzQ2YWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5Ljc5MyAxNi41NzVjMCAzLjc1Mi0yLjkyNyA3LjQyNi03Ljc0MyA3LjQyNi01LjI0OSAwLTcuODQzLTMuNzEtNy44NDMtOC4yOSAwLTUuMjEgMy44OTItMTIuOTUyIDgtMTUuNjQ3YS4zOTcuMzk3IDAgMCAxIC42MS4zNzEgOS43MiA5LjcyIDAgMCAwIDEuNjk0IDYuNTE4Yy41MjIuNzk1IDEuMDkyIDEuNDc4IDEuNzYzIDIuMzUyLjk0IDEuMjI3IDEuNjM3IDEuOTA2IDIuNjQ0IDMuODQybC4wMTUuMDI4YTcuMSA3LjEgMCAwIDEgLjg2IDMuNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNzkzIDE2LjU3NWMwIDMuNzUyLTIuOTI3IDcuNDI2LTcuNzQzIDcuNDI2LTUuMjQ5IDAtNy44NDMtMy43MS03Ljg0My04LjI5IDAtNS4yMSAzLjg5Mi0xMi45NTIgOC0xNS42NDdhLjM5Ny4zOTcgMCAwIDEgLjYxLjM3MSA5LjcyIDkuNzIgMCAwIDAgMS42OTQgNi41MThjLjUyMi43OTUgMS4wOTIgMS40NzggMS43NjMgMi4zNTIuOTQgMS4yMjcgMS42MzcgMS45MDYgMi42NDQgMy44NDJsLjAxNS4wMjhhNy4xIDcuMSAwIDAgMSAuODYgMy40Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ElixirLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Elixir, brand colour #4B275F. */
export function ElixirLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Elixir", style, ...props }: ElixirLogoProps) {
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

export default ElixirLogo;
