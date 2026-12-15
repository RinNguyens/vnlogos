// Clojure logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAwQzU3LjQyIDAgMCA1Ny40MiAwIDEyOGMwIDcwLjU5IDU3LjQyIDEyOCAxMjggMTI4czEyOC01Ny40MiAxMjgtMTI4UzE5OC41OCAwIDEyOCAwIi8+PHBhdGggZmlsbD0iIzkxZGM0NyIgZD0iTTEyMy4zMiAxMzAuM2E1MzUgNTM1IDAgMCAwLTMuNzMgOC4yN2MtNC42NSAxMC41My05LjggMjMuMzMtMTEuNjcgMzEuNTRhNDcgNDcgMCAwIDAtMS4wOSAxMC41NnEuMDEgMi4zOS4yMiA0Ljk1YTYxIDYxIDAgMCAwIDIxLjA3IDMuNzYgNjEgNjEgMCAwIDAgMTkuMjgtMy4xNSAzNiAzNiAwIDAgMS00LjAyLTQuMjVjLTguMjItMTAuNDktMTIuOC0yNS44NS0yMC4wNi01MS42OE05Mi45NyA3OC4yMmE2MS4yIDYxLjIgMCAwIDAtMjYuMDEgNTAgNjEuMiA2MS4yIDAgMCAwIDI1LjMgNDkuNDljMy43Ni0xNS42NCAxMy4xNy0yOS45NiAyNy4yOC01OC42NmEyMzEgMjMxIDAgMCAwLTIuODYtNy40NmMtMy45MS05LjgxLTkuNTUtMjEuMi0xNC41OS0yNi4zNmE0MSA0MSAwIDAgMC05LjEyLTciLz48cGF0aCBmaWxsPSIjNjNiMTMyIiBkPSJNMTgxLjQgMTk4LjM3Yy04LjEtMS4wMi0xNC44LTIuMjQtMjAuNjQtNC4zYTczIDczIDAgMCAxLTMyLjY0IDcuNjRBNzMuNDkgNzMuNDkgMCAwIDEgNzkuNjkgNzIuOThjLTQuMS0xLTguNC0xLjU3LTEyLjc2LTEuNTctMjEuNTcuMi00NC4zMyAxMi4xNC01My44IDQ0LjM3LS44OSA0LjY5LS42OCA4LjIzLS42OCAxMi40NCAwIDYzLjg4IDUxLjggMTE1LjY3IDExNS42NyAxMTUuNjcgMzkuMTIgMCA3My42OC0xOS40MyA5NC42MS00OS4xNi0xMS4zMiAyLjgyLTIyLjIgNC4xNy0zMS41MiA0LjJxLTUuMjUtLjAxLTkuODItLjU2Ii8+PHBhdGggZmlsbD0iIzkwYjRmZSIgZD0iTTE1OS42NiAxNzUuOTVjLjcxLjM2IDIuMzMuOTQgNC41OCAxLjU3YTYxLjIgNjEuMiAwIDAgMCAyNS4wNS00OS4zIDYxLjI1IDYxLjI1IDAgMCAwLTYxLjE3LTYxLjE3IDYxIDYxIDAgMCAwLTE5LjIgMy4xM2MxMi40MSAxNC4xNSAxOC4zOSAzNC4zOCAyNC4xNiA1Ni41MWwuMDEuMDNjLjAxLjAxIDEuODUgNi4xNCA1IDE0LjI3czcuNiAxOC4xNyAxMi40NyAyNS41YzMuMiA0LjkgNi43IDguNDMgOS4xIDkuNDYiLz48cGF0aCBmaWxsPSIjNTg4MWQ4IiBkPSJNMTI4LjEyIDEyLjU0YTExNS41IDExNS41IDAgMCAwLTk0IDQ4LjMyIDU5IDU5IDAgMCAxIDMxLjgtOS4yMmMxMy40Ni4wNCAyNC4wMyA0LjIgMjkuMSA3LjA2YTUzIDUzIDAgMCAxIDMuNTMgMi4yNCA3MyA3MyAwIDAgMSAyOS41Ny02LjIxIDczLjUgNzMuNSAwIDAgMSA3My41IDczLjQ5IDczLjMgNzMuMyAwIDAgMS0yMS44NyA1Mi4yOWMzLjMxLjM3IDYuODQuNiAxMC40NS41OCAxMi44MSAwIDI2LjY2LTIuODIgMzcuMDQtMTEuNTUgNi43Ny01LjcgMTIuNDQtMTQuMDUgMTUuNTgtMjYuNTdxLjk1LTcuMjUuOTctMTQuNzVjMC02My44OC01MS43OC0xMTUuNjgtMTE1LjY3LTExNS42OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTEuNSAxMi4yMi0uMzguODVhMjIgMjIgMCAwIDAtMS4yMSAzLjI3IDUgNSAwIDAgMC0uMTIgMS4xcTAgLjI1LjAzLjUxIDEuMDIuMzkgMi4xOC40YTYgNiAwIDAgMCAyLS4zMyA0IDQgMCAwIDEtLjQyLS40NGMtLjg1LTEuMS0xLjMyLTIuNjgtMi4wOC01LjM2bS0zLjE0LTUuNEE2LjQgNi40IDAgMCAwIDUuNjYgMTJhNi40IDYuNCAwIDAgMCAyLjYyIDUuMTNjLjQtMS42MiAxLjM3LTMuMSAyLjgzLTYuMDhsLS4zLS43N2ExMCAxMCAwIDAgMC0xLjUtMi43NCA0IDQgMCAwIDAtLjk2LS43M205LjE4IDEyLjQ3cS0xLjI1LS4xNC0yLjE0LS40NUE3LjYzIDcuNjMgMCAwIDEgNC4zOCAxMmE3LjYgNy42IDAgMCAxIDIuNi01LjczIDYgNiAwIDAgMC0xLjMzLS4xNmMtMi4yMy4wMi00LjYgMS4yNi01LjU4IDQuNi0uMDkuNDktLjA3Ljg1LS4wNyAxLjI5YTEyIDEyIDAgMCAwIDIxLjgyIDYuOSAxNCAxNCAwIDAgMS0zLjI3LjQ0cS0uNTUgMC0xLjAyLS4wNm0tMi4yNi0yLjMzcS4xMy4wNi40OC4xN2E2LjQgNi40IDAgMCAwIDIuNi01LjEyQTYuMzUgNi4zNSAwIDAgMCAxMiA1LjY2YTYgNiAwIDAgMC0yIC4zMmMxLjMgMS40NyAxLjkyIDMuNTcgMi41MiA1Ljg2YTIwIDIwIDAgMCAwIDEuODEgNC4xM2MuMzMuNS43Ljg4Ljk0Ljk4TTEyIDBhMTIgMTIgMCAwIDAtOS43NSA1LjAxIDYuNSA2LjUgMCAwIDEgNi4zMi0uMjJxLjE5LjEuMzYuMjNBNy42MyA3LjYzIDAgMCAxIDE5LjYzIDEyYTcuNiA3LjYgMCAwIDEtMi4yNyA1LjQzcS41MS4wNSAxLjA4LjA2YzEuMzMgMCAyLjc3LS4zIDMuODQtMS4yLjctLjYgMS4zLTEuNDYgMS42Mi0yLjc2cS4xLS43NS4xLTEuNTNBMTIgMTIgMCAwIDAgMTIgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ClojureLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Clojure, brand colour #5881D8. */
export function ClojureLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Clojure", style, ...props }: ClojureLogoProps) {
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

export default ClojureLogo;
