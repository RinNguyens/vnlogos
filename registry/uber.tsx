// Uber logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNy45N3Y0Ljk2YzAgMS44NyAxLjMgMy4xIDMgMy4xYTMgMyAwIDAgMCAyLjEtLjg3di43NGgxLjE3VjcuOTdINS4wOHY0Ljg5YzAgMS4yNi0uODUgMi4xLTEuOTUgMi4xcy0xLjk0LS44Mi0xLjk0LTIuMVY3Ljk3em03LjQ0IDB2Ny45M2gxLjEzdi0uNzNhMyAzIDAgMCAwIDIuMDYuODYgMyAzIDAgMCAwIDMuMDMtMy4wMUEzIDMgMCAwIDAgMTAuNjMgMTBhMyAzIDAgMCAwLTIuMDUuODZWNy45N3ptOS44NyAyLjA0YTIuOTcgMi45NyAwIDAgMC0yLjk3IDMgMyAzIDAgMCAwIDMuMDcgM2MxLjA1IDAgMS45MS0uNDYgMi40OS0xLjIzbC0uODMtLjZxLS42Ni44NS0xLjY2Ljg0Yy0uOTcgMC0xLjc1LS43LTEuOTEtMS42NGg0Ljd2LS4zN2MwLTEuNzItMS4yMy0zLTIuOS0zbTYuMy4wN2MtLjYzIDAtMS4xLjI5LTEuMzguNzV2LS43SDIxLjF2NS43N2gxLjE0di0zLjNjMC0uOS41NS0xLjQ3IDEuMy0xLjQ3SDI0di0xLjA3em0tNi4zMi45MmMuODUgMCAxLjU3LjYgMS43NiAxLjQ3aC0zLjUyYy4yLS44OC45Mi0xLjQ3IDEuNzctMS40N20tNi43NC4wMmMxLjA5IDAgMS45OC44OCAxLjk4IDJhMiAyIDAgMCAxLTEuOTggMiAyIDIgMCAwIDEtMS45OS0yIDIgMiAwIDAgMSAyLTJ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNy45N3Y0Ljk2YzAgMS44NyAxLjMgMy4xIDMgMy4xYTMgMyAwIDAgMCAyLjEtLjg3di43NGgxLjE3VjcuOTdINS4wOHY0Ljg5YzAgMS4yNi0uODUgMi4xLTEuOTUgMi4xcy0xLjk0LS44Mi0xLjk0LTIuMVY3Ljk3em03LjQ0IDB2Ny45M2gxLjEzdi0uNzNhMyAzIDAgMCAwIDIuMDYuODYgMyAzIDAgMCAwIDMuMDMtMy4wMUEzIDMgMCAwIDAgMTAuNjMgMTBhMyAzIDAgMCAwLTIuMDUuODZWNy45N3ptOS44NyAyLjA0YTIuOTcgMi45NyAwIDAgMC0yLjk3IDMgMyAzIDAgMCAwIDMuMDcgM2MxLjA1IDAgMS45MS0uNDYgMi40OS0xLjIzbC0uODMtLjZxLS42Ni44NS0xLjY2Ljg0Yy0uOTcgMC0xLjc1LS43LTEuOTEtMS42NGg0Ljd2LS4zN2MwLTEuNzItMS4yMy0zLTIuOS0zbTYuMy4wN2MtLjYzIDAtMS4xLjI5LTEuMzguNzV2LS43SDIxLjF2NS43N2gxLjE0di0zLjNjMC0uOS41NS0xLjQ3IDEuMy0xLjQ3SDI0di0xLjA3em0tNi4zMi45MmMuODUgMCAxLjU3LjYgMS43NiAxLjQ3aC0zLjUyYy4yLS44OC45Mi0xLjQ3IDEuNzctMS40N20tNi43NC4wMmMxLjA5IDAgMS45OC44OCAxLjk4IDJhMiAyIDAgMCAxLTEuOTggMiAyIDIgMCAwIDEtMS45OS0yIDIgMiAwIDAgMSAyLTJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCA3Ljk3djQuOTZjMCAxLjg3IDEuMyAzLjEgMyAzLjFhMyAzIDAgMCAwIDIuMS0uODd2Ljc0aDEuMTdWNy45N0g1LjA4djQuODljMCAxLjI2LS44NSAyLjEtMS45NSAyLjFzLTEuOTQtLjgyLTEuOTQtMi4xVjcuOTd6bTcuNDQgMHY3LjkzaDEuMTN2LS43M2EzIDMgMCAwIDAgMi4wNi44NiAzIDMgMCAwIDAgMy4wMy0zLjAxQTMgMyAwIDAgMCAxMC42MyAxMGEzIDMgMCAwIDAtMi4wNS44NlY3Ljk3em05Ljg3IDIuMDRhMi45NyAyLjk3IDAgMCAwLTIuOTcgMyAzIDMgMCAwIDAgMy4wNyAzYzEuMDUgMCAxLjkxLS40NiAyLjQ5LTEuMjNsLS44My0uNnEtLjY2Ljg1LTEuNjYuODRjLS45NyAwLTEuNzUtLjctMS45MS0xLjY0aDQuN3YtLjM3YzAtMS43Mi0xLjIzLTMtMi45LTNtNi4zLjA3Yy0uNjMgMC0xLjEuMjktMS4zOC43NXYtLjdIMjEuMXY1Ljc3aDEuMTR2LTMuM2MwLS45LjU1LTEuNDcgMS4zLTEuNDdIMjR2LTEuMDd6bS02LjMyLjkyYy44NSAwIDEuNTcuNiAxLjc2IDEuNDdoLTMuNTJjLjItLjg4LjkyLTEuNDcgMS43Ny0xLjQ3bS02Ljc0LjAyYzEuMDkgMCAxLjk4Ljg4IDEuOTggMmEyIDIgMCAwIDEtMS45OCAyIDIgMiAwIDAgMS0xLjk5LTIgMiAyIDAgMCAxIDItMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type UberLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Uber, brand colour #000000. */
export function UberLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Uber", style, ...props }: UberLogoProps) {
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

export default UberLogo;
