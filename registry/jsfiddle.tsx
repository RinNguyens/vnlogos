// JSFiddle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDg0ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjkgMy42MDJjLTIuNzQ5IDAtNS4xMDMgMS41NDQtNi4zNSAzLjc3OS0uNTM2LS4zMTctMS4xMzktLjU0LTEuODA2LS41NC0xLjk4MSAwLTMuNiAxLjYwNi0zLjYgMy41NzkgMCAuMjYzLjA2My41MTMuMTE4Ljc2MkMuOTEyIDEyLjA5IDAgMTMuNjAyIDAgMTUuMzQ0YzAgMi43NjMgMi4yNDEgNS4wMTIgNS4wMDggNS4wNTRoMTQuMDA4YzIuNzQ2LjAxNyA0Ljk4NC0yLjIwNiA0Ljk4NC00LjkzNyAwLTEuOTQ2LTEuMTUzLTMuNjAyLTIuNzk5LTQuNDEuMDAzLS4wNjIuMDEtLjExNS4wMS0uMTg0IDAtNC4wMDgtMy4yOC03LjI2NS03LjMxLTcuMjY1em0wIC44NDNjMy41OCAwIDYuNDcgMi44NzIgNi40NyA2LjQyMiAwIC4xMTUtLjAxMi4yNDItLjAyLjM4N2EuNDIuNDIgMCAwIDAgLjI2LjQxNCA0LjEgNC4xIDAgMCAxIDIuNTQ2IDMuNzkzIDQuMDk0IDQuMDk0IDAgMCAxLTQuMTM1IDQuMDk2SDUuMDJDMi43MDIgMTkuNTIuODQ0IDE3LjY1My44NDQgMTUuMzQ0YzAtMS41NDUuODM0LTIuODgzIDIuMDgtMy42MmEuNDIuNDIgMCAwIDAgLjE4Ny0uNDkgMi43IDIuNyAwIDAgMS0uMTI1LS44MTQgMi43NCAyLjc0IDAgMCAxIDIuNzU4LTIuNzM2IDIuNzUgMi43NSAwIDAgMSAxLjY4Ni41NzYuNDIuNDIgMCAwIDAgLjYzNi0uMTVBNi40NiA2LjQ2IDAgMCAxIDEzLjkgNC40NDR6bS01LjMzIDYuODc3Yy0xLjU4NiAwLTIuOTEgMS4yMTMtMi45MSAyLjczNyAwIDEuNTIzIDEuMzI0IDIuNzM2IDIuOTEgMi43MzYgMS40MTEgMCAyLjE4Mi0uOTMxIDIuNDk2LTEuMjY2YS40MjEuNDIxIDAgMSAwLS42MTMtLjU3OGMtLjM3OC40MDItLjgxOSAxLjAwMi0xLjg4MyAxLjAwMi0xLjE2MiAwLTIuMDY4LS44Ni0yLjA2OC0xLjg5NCAwLTEuMDM1LjkwNi0xLjg5NSAyLjA2OC0xLjg5NS41MzMgMCAxLjEwNS4yOTcgMS42ODYuNzcuMzcyLjMwMy43MzcuNjY4IDEuMDk4IDEuMDQzYS40LjQgMCAwIDAgLjA4NS4xMjNjLjUzMy41NTIgMS4xMjIgMS4yMDUgMS43NzQgMS43MzZzMS4zODYuOTU5IDIuMjE3Ljk1OWMxLjU4NiAwIDIuOTEtMS4yMTMgMi45MS0yLjczNnMtMS4zMjQtMi43MzctMi45MS0yLjczN2MtMS40MTEgMC0yLjE4Mi45MzEtMi40OTYgMS4yNjZhLjQyMS40MjEgMCAxIDAgLjYxMy41NzhjLjM3OC0uNDAyLjgxOS0xLjAwMiAxLjg4My0xLjAwMiAxLjE2MiAwIDIuMDY4Ljg2IDIuMDY4IDEuODk1IDAgMS4wMzQtLjkwNiAxLjg5NC0yLjA2OCAxLjg5NC0uNTMzIDAtMS4xMDUtLjI5Ny0xLjY4Ni0uNzctLjM3Mi0uMzAzLS43MzctLjY3LTEuMDk4LTEuMDQ0YS40LjQgMCAwIDAtLjA4NS0uMTIxYy0uNTMzLS41NTItMS4xMjItMS4yMDgtMS43NzQtMS43MzktLjY1Mi0uNTMtMS4zODYtLjk1Ny0yLjIxNy0uOTU3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOSAzLjZhNy4zIDcuMyAwIDAgMC02LjM1IDMuNzggMy41IDMuNSAwIDAgMC0xLjgtLjU0IDMuNiAzLjYgMCAwIDAtMy42IDMuNThxLjAyLjM5LjExLjc2YTUuMDIgNS4wMiAwIDAgMCAyLjc1IDkuMjJoMTRhNC45MiA0LjkyIDAgMCAwIDIuMTktOS4zNWwuMDEtLjE4YTcuMyA3LjMgMCAwIDAtNy4zLTcuMjd6bTAgLjg0YTYuNDQgNi40NCAwIDAgMSA2LjQ3IDYuNDNsLS4wMi4zOGEuNC40IDAgMCAwIC4yNi40MiA0LjEgNC4xIDAgMCAxIDIuNTUgMy44IDQuMSA0LjEgMCAwIDEtNC4xNCA0LjA5aC0xNGE0LjIgNC4yIDAgMCAxLTIuMS03LjgzLjQuNCAwIDAgMCAuMi0uNSAzIDMgMCAwIDEtLjEzLS44MSAyLjc0IDIuNzQgMCAwIDEgMi43NS0yLjc0IDIuOCAyLjggMCAwIDEgMS42OS41OC40Mi40MiAwIDAgMCAuNjQtLjE1IDYuNSA2LjUgMCAwIDEgNS44My0zLjY3bS01LjMzIDYuODhjLTEuNTkgMC0yLjkxIDEuMjEtMi45MSAyLjc0IDAgMS41MiAxLjMyIDIuNzMgMi45MSAyLjczIDEuNDEgMCAyLjE4LS45MyAyLjUtMS4yNmEuNDIuNDIgMCAxIDAtLjYyLS41OGMtLjM3LjQtLjgyIDEtMS44OCAxLTEuMTYgMC0yLjA3LS44Ni0yLjA3LTEuOSAwLTEuMDMuOS0xLjg5IDIuMDctMS44OS41MyAwIDEuMS4zIDEuNjkuNzdxLjU1LjQ2IDEuMSAxLjA1bC4wOC4xMmMuNTMuNTUgMS4xMiAxLjIgMS43NyAxLjc0czEuMzkuOTUgMi4yMi45NWMxLjU5IDAgMi45MS0xLjIgMi45MS0yLjczcy0xLjMyLTIuNzQtMi45MS0yLjc0Yy0xLjQxIDAtMi4xOC45My0yLjUgMS4yN2EuNDIuNDIgMCAxIDAgLjYyLjU4Yy4zOC0uNC44Mi0xIDEuODgtMSAxLjE2IDAgMi4wNy44NSAyLjA3IDEuODkgMCAxLjAzLS45IDEuOS0yLjA3IDEuOS0uNTMgMC0xLjEtLjMtMS42OS0uNzhxLS41NS0uNDctMS4xLTEuMDRsLS4wOC0uMTJjLS41My0uNTUtMS4xMi0xLjIxLTEuNzctMS43NGEzLjYgMy42IDAgMCAwLTIuMjItLjk2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type JsfiddleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JSFiddle, brand colour #0084FF. */
export function JsfiddleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JSFiddle", style, ...props }: JsfiddleLogoProps) {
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

export default JsfiddleLogo;
