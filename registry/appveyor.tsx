// AppVeyor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwYjNlMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTI3LjU4NiAwQzE5OC44MzUgMCAyNTYgNTcuMTY1IDI1NiAxMjcuNTg2QTEyNy45OTcgMTI3Ljk5NyAwIDAgMSAxMjcuNTg2IDI1NkM1Ny4xNjUgMjU2IDAgMTk4LjgzNSAwIDEyNy41ODYgMCA1Ny4xNjUgNTcuMTY1IDAgMTI3LjU4NiAwbTMxLjQ4MiAxNTIuNDRjLTE0LjA4NCAxOC4yMjctMzkuNzY3IDIxLjU0LTU3LjE2NSA3LjQ1Ni0xNy4zOTgtMTMuMjU1LTE5Ljg4NC0zOC45MzgtNS44LTU3LjE2NSAxNC45MTMtMTcuMzk4IDQwLjU5Ni0yMC43MTIgNTcuOTk0LTcuNDU2IDE3LjM5OCAxNC4wODQgMTkuODg0IDM5Ljc2NyA0Ljk3MSA1Ny4xNjVtLTY3LjkzNSA4My42NzcgNDguODgtNDcuMjI0Yy0xOC4yMjcgNC4xNDMtMzcuMjgyLjgyOS01Mi4xOTQtMTEuNTk5LTE3LjM5OC0xMy4yNTUtMjQuODU1LTM1LjYyNC0yMi4zNy01Ni4zMzZMMjEuNTQgMTY5LjAxcy01Ljc5OS0xMC43Ny03LjQ1Ni0zMC42NTRsNzcuMDQ5LTYwLjQ3OWMyMy4xOTctMTYuNTcgNTQuNjgtMTcuMzk4IDc3LjA0OCAwIDI0Ljg1NSAxOS44ODQgMjkuODI1IDU2LjMzNyAxMS41OTkgODMuNjc2bC01Ni4zMzcgODAuMzYzYy04LjI4NCAwLTI0Ljg1NC0yLjQ4Ni0zMi4zMS01LjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGM2LjYgMCAxMiA1LjQgMTIgMTJzLTUuNCAxMi0xMiAxMlMwIDE4LjYgMCAxMiA1LjQgMCAxMiAwbTIuOTQgMTQuMzRjMS4zMi0xLjY4IDEuMTQtNC4wOC0uNTQtNS4zNC0xLjYyLTEuMjYtNC4wMi0uOTYtNS40LjcyLTEuMzIgMS42OC0xLjE0IDQuMDguNTQgNS4zNHM0LjA4Ljk2IDUuNC0uNzJtLTYuNDIgNy44Yy43Mi4zIDIuMjguNiAzLjA2LjZsNS4yMi03LjU2YzEuNjgtMi41MiAxLjI2LTUuOTQtMS4wOC03LjgtMi4xLTEuNjgtNS4wNC0xLjYyLTcuMTQgMGwtNy4yNiA1LjU4Yy4xOCAxLjkyLjcyIDIuODguNzIgMi45NGw0LjE0LTQuNWMtLjMgMS45OC40MiA0LjAyIDIuMSA1LjI4IDEuNDQgMS4xNCAzLjE4IDEuNDQgNC44NiAxLjA4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppveyorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppVeyor, brand colour #00B3E0. */
export function AppveyorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppVeyor", style, ...props }: AppveyorLogoProps) {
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

export default AppveyorLogo;
