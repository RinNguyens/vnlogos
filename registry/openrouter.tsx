// OpenRouter logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NGEzYjgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2Ljc3OCAxLjg0NHYxLjkxOXEtLjU2OS0uMDI2LTEuMTM4LS4wMzItLjcwOC0uMDA4LTEuNDE1LjAzN2MtMS45My4xMjYtNC4wMjMuNzI4LTYuMTQ5IDIuMjM3LTIuOTExIDIuMDY2LTIuNzMxIDEuOTUtNC4xNCAyLjc1LS4zOTYuMjIzLTEuMzQyLjU3NC0yLjE4NS43OTgtLjg0MS4yMjUtMS43NTMuMzMzLTEuNzUxLjMzM3Y0LjIyOXMuNzY4LjEwOCAxLjYxLjMzM2MuODQyLjIyNCAxLjc4OS41NzUgMi4xODUuNzk5IDEuNDEuNzk4IDEuMjI4LjY4MyA0LjE0IDIuNzUgMi4xMjYgMS41MDkgNC4yMiAyLjExIDYuMTQ4IDIuMjM2Ljg4LjA1OCAxLjcxNi4wNDEgMi41NTUuMDA1djEuOTE4bDcuMjIyLTQuMTY4LTcuMjIyLTQuMTd2Mi4xNzZjLS44Ni4wMzgtMS42MTEuMDY1LTIuMjc4LjAyMS0xLjM2NC0uMDktMi40MTctLjM1Ny0zLjk3OS0xLjQ2NS0yLjI0NC0xLjU5My0yLjg2Ni0yLjAyNy0zLjY4LTIuNTA4Ljg4OS0uNTE4IDEuNDQ5LS45MDYgMy44MjItMi41OSAxLjU2LTEuMTA5IDIuNjE0LTEuMzc3IDMuOTc4LTEuNDY2LjY2Ny0uMDQ0IDEuNDE4LS4wMTcgMi4yNzguMDJ2Mi4xNzZMMjQgNi4wMTRaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNzc4IDEuODQ0djEuOTE5cS0uNTY5LS4wMjYtMS4xMzgtLjAzMi0uNzA4LS4wMDgtMS40MTUuMDM3Yy0xLjkzLjEyNi00LjAyMy43MjgtNi4xNDkgMi4yMzctMi45MTEgMi4wNjYtMi43MzEgMS45NS00LjE0IDIuNzUtLjM5Ni4yMjMtMS4zNDIuNTc0LTIuMTg1Ljc5OC0uODQxLjIyNS0xLjc1My4zMzMtMS43NTEuMzMzdjQuMjI5cy43NjguMTA4IDEuNjEuMzMzYy44NDIuMjI0IDEuNzg5LjU3NSAyLjE4NS43OTkgMS40MS43OTggMS4yMjguNjgzIDQuMTQgMi43NSAyLjEyNiAxLjUwOSA0LjIyIDIuMTEgNi4xNDggMi4yMzYuODguMDU4IDEuNzE2LjA0MSAyLjU1NS4wMDV2MS45MThsNy4yMjItNC4xNjgtNy4yMjItNC4xN3YyLjE3NmMtLjg2LjAzOC0xLjYxMS4wNjUtMi4yNzguMDIxLTEuMzY0LS4wOS0yLjQxNy0uMzU3LTMuOTc5LTEuNDY1LTIuMjQ0LTEuNTkzLTIuODY2LTIuMDI3LTMuNjgtMi41MDguODg5LS41MTggMS40NDktLjkwNiAzLjgyMi0yLjU5IDEuNTYtMS4xMDkgMi42MTQtMS4zNzcgMy45NzgtMS40NjYuNjY3LS4wNDQgMS40MTgtLjAxNyAyLjI3OC4wMnYyLjE3NkwyNCA2LjAxNFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type OpenrouterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenRouter, brand colour #94A3B8. */
export function OpenrouterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenRouter", style, ...props }: OpenrouterLogoProps) {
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

export default OpenrouterLogo;
