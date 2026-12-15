// Stripe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2MzViZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjk4IDkuMTVjLTIuMTgtLjgtMy4zNi0xLjQzLTMuMzYtMi40IDAtLjg0LjY4LTEuMzEgMS45LTEuMzEgMi4yMyAwIDQuNTIuODUgNi4xIDEuNjNsLjg4LTUuNUMxOC4yNS45NyAxNS43IDAgMTIuMTYgMCA5LjY2IDAgNy42LjY1IDYuMSAxLjg3YTYuNyA2LjcgMCAwIDAtMi4zNCA1LjM1YzAgNC4wNCAyLjQ2IDUuNzYgNi40NyA3LjIyIDIuNTkuOTIgMy40NSAxLjU3IDMuNDUgMi41OCAwIC45OC0uODQgMS41NS0yLjM2IDEuNTUtMS44NyAwLTQuOTYtLjkzLTYuOTktMi4xMUwzLjQzIDIyYzEuNzQgMSA0Ljk3IDIgOC4yOCAyIDIuNjQgMCA0Ljg1LS42MiA2LjMzLTEuODEgMS42Ny0xLjMgMi41My0zLjI0IDIuNTMtNS43MyAwLTQuMTMtMi41My01Ljg2LTYuNi03LjMxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTggOS4xNWMtMi4xOC0uOC0zLjM2LTEuNDMtMy4zNi0yLjQgMC0uODQuNjgtMS4zMSAxLjktMS4zMSAyLjIzIDAgNC41Mi44NSA2LjEgMS42M2wuODgtNS41QzE4LjI1Ljk3IDE1LjcgMCAxMi4xNiAwIDkuNjYgMCA3LjYuNjUgNi4xIDEuODdhNi43IDYuNyAwIDAgMC0yLjM0IDUuMzVjMCA0LjA0IDIuNDYgNS43NiA2LjQ3IDcuMjIgMi41OS45MiAzLjQ1IDEuNTcgMy40NSAyLjU4IDAgLjk4LS44NCAxLjU1LTIuMzYgMS41NS0xLjg3IDAtNC45Ni0uOTMtNi45OS0yLjExTDMuNDMgMjJjMS43NCAxIDQuOTcgMiA4LjI4IDIgMi42NCAwIDQuODUtLjYyIDYuMzMtMS44MSAxLjY3LTEuMyAyLjUzLTMuMjQgMi41My01LjczIDAtNC4xMy0yLjUzLTUuODYtNi42LTcuMzF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StripeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stripe, brand colour #635BFF. */
export function StripeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stripe", style, ...props }: StripeLogoProps) {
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

export default StripeLogo;
