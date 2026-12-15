// Directus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNjMyMzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5LjE5IDEzLjktLjI5LS4wOC0uMi0uMTRjLjA1LS40OSAwLS45MS4wNS0xLjQuMTgtMS44NiAxLjM1LTEuMjcgMi40LTEuNTcuNjYtLjE4IDEuMzEtLjU2IDEuNDgtMS4zNGExNCAxNCAwIDAgMC0yLjQtMi4yIDEzLjcgMTMuNyAwIDAgMC05Ljk2LTIuMjggNSA1IDAgMCAwIDIuMjQgMi4wOHMtLjkyIDAtMS43LS42Yy0uMjMuMS0uNy4yOC0uOTIuNGE1LjEgNS4xIDAgMCAwIDYuNjMuMzZjMCAuMDItLjE4LjI5LS40IDEuNC0uNDYgMi4zOC0xLjgyIDIuMi0zLjUgMS42LTMuNDgtMS4yNi01LjQtLjEtNy4xNC0yLjVhMS42IDEuNiAwIDAgMC0uMDIgMi43OWMuMjctLjM0LjM5LS40NC44NC0uNDQtLjcuNC0uNzkuNzUtMS4xIDEuNzItLjM2IDEuMTctLjIgMi4zNy0xLjkzIDIuNjgtLjkxLjA0LS45LjY2LTEuMjIgMS41OC0uNDIgMS4yLS45NyAxLjY4LTIuMDUgMi44Mi40NC41My45LjYgMS4zNy40Ljk3LS40IDEuNzItMS42NiAyLjQyLTIuNDcuNzgtLjkgMi42Ni0uNTIgNC4wOC0xLjQuOTgtLjYgMS40Ni0xLjQxLjgyLTIuNzhhMi43IDIuNyAwIDAgMSAuNyAxLjY2YzEuNjQtLjIyIDMuODMgMS43OCA1LjgzIDIuMTJhNCA0IDAgMCAxLS40OS0uODIgMyAzIDAgMCAxLS4yNS0xLjUgMy40IDMuNCAwIDAgMCAzLjA3IDIuNjNxLjY4LjA2IDEuNDYtLjE4Yy42Mi0uMTggMS4yLS40MiAxLjg3LS4zLjUxLjEuOTguMzYgMS4yOC44LjQ0LjY0IDEuNC43OCAxLjg0LS4wMi0uOTgtMi41NS0zLjY3LTIuNzItNC44MS0zLjAxIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5LjE5IDEzLjktLjI5LS4wOC0uMi0uMTRjLjA1LS40OSAwLS45MS4wNS0xLjQuMTgtMS44NiAxLjM1LTEuMjcgMi40LTEuNTcuNjYtLjE4IDEuMzEtLjU2IDEuNDgtMS4zNGExNCAxNCAwIDAgMC0yLjQtMi4yIDEzLjcgMTMuNyAwIDAgMC05Ljk2LTIuMjggNSA1IDAgMCAwIDIuMjQgMi4wOHMtLjkyIDAtMS43LS42Yy0uMjMuMS0uNy4yOC0uOTIuNGE1LjEgNS4xIDAgMCAwIDYuNjMuMzZjMCAuMDItLjE4LjI5LS40IDEuNC0uNDYgMi4zOC0xLjgyIDIuMi0zLjUgMS42LTMuNDgtMS4yNi01LjQtLjEtNy4xNC0yLjVhMS42IDEuNiAwIDAgMC0uMDIgMi43OWMuMjctLjM0LjM5LS40NC44NC0uNDQtLjcuNC0uNzkuNzUtMS4xIDEuNzItLjM2IDEuMTctLjIgMi4zNy0xLjkzIDIuNjgtLjkxLjA0LS45LjY2LTEuMjIgMS41OC0uNDIgMS4yLS45NyAxLjY4LTIuMDUgMi44Mi40NC41My45LjYgMS4zNy40Ljk3LS40IDEuNzItMS42NiAyLjQyLTIuNDcuNzgtLjkgMi42Ni0uNTIgNC4wOC0xLjQuOTgtLjYgMS40Ni0xLjQxLjgyLTIuNzhhMi43IDIuNyAwIDAgMSAuNyAxLjY2YzEuNjQtLjIyIDMuODMgMS43OCA1LjgzIDIuMTJhNCA0IDAgMCAxLS40OS0uODIgMyAzIDAgMCAxLS4yNS0xLjUgMy40IDMuNCAwIDAgMCAzLjA3IDIuNjNxLjY4LjA2IDEuNDYtLjE4Yy42Mi0uMTggMS4yLS40MiAxLjg3LS4zLjUxLjEuOTguMzYgMS4yOC44LjQ0LjY0IDEuNC43OCAxLjg0LS4wMi0uOTgtMi41NS0zLjY3LTIuNzItNC44MS0zLjAxIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTkuMTkgMTMuOS0uMjktLjA4LS4yLS4xNGMuMDUtLjQ5IDAtLjkxLjA1LTEuNC4xOC0xLjg2IDEuMzUtMS4yNyAyLjQtMS41Ny42Ni0uMTggMS4zMS0uNTYgMS40OC0xLjM0YTE0IDE0IDAgMCAwLTIuNC0yLjIgMTMuNyAxMy43IDAgMCAwLTkuOTYtMi4yOCA1IDUgMCAwIDAgMi4yNCAyLjA4cy0uOTIgMC0xLjctLjZjLS4yMy4xLS43LjI4LS45Mi40YTUuMSA1LjEgMCAwIDAgNi42My4zNmMwIC4wMi0uMTguMjktLjQgMS40LS40NiAyLjM4LTEuODIgMi4yLTMuNSAxLjYtMy40OC0xLjI2LTUuNC0uMS03LjE0LTIuNWExLjYgMS42IDAgMCAwLS4wMiAyLjc5Yy4yNy0uMzQuMzktLjQ0Ljg0LS40NC0uNy40LS43OS43NS0xLjEgMS43Mi0uMzYgMS4xNy0uMiAyLjM3LTEuOTMgMi42OC0uOTEuMDQtLjkuNjYtMS4yMiAxLjU4LS40MiAxLjItLjk3IDEuNjgtMi4wNSAyLjgyLjQ0LjUzLjkuNiAxLjM3LjQuOTctLjQgMS43Mi0xLjY2IDIuNDItMi40Ny43OC0uOSAyLjY2LS41MiA0LjA4LTEuNC45OC0uNiAxLjQ2LTEuNDEuODItMi43OGEyLjcgMi43IDAgMCAxIC43IDEuNjZjMS42NC0uMjIgMy44MyAxLjc4IDUuODMgMi4xMmE0IDQgMCAwIDEtLjQ5LS44MiAzIDMgMCAwIDEtLjI1LTEuNSAzLjQgMy40IDAgMCAwIDMuMDcgMi42M3EuNjguMDYgMS40Ni0uMThjLjYyLS4xOCAxLjItLjQyIDEuODctLjMuNTEuMS45OC4zNiAxLjI4LjguNDQuNjQgMS40Ljc4IDEuODQtLjAyLS45OC0yLjU1LTMuNjctMi43Mi00LjgxLTMuMDEiLz48L3N2Zz4K\") center / contain no-repeat";

export type DirectusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Directus, brand colour #263238. */
export function DirectusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Directus", style, ...props }: DirectusLogoProps) {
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

export default DirectusLogo;
