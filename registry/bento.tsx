// Bento logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3NjhjZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTAuNDRxMC0uNC4xNS0uNzZjLjI0LS41Ni44Ni0xLjA1IDIuMS0yLjAybDYuMi00Ljg2YzEuMjUtLjk3IDEuODctMS40NSAyLjU4LTEuNjRxLjk2LS4yNCAxLjk0IDBjLjcxLjE5IDEuMzQuNjcgMi41OCAxLjY0bDYuMiA0Ljg2YzEuMjQuOTcgMS44NiAxLjQ2IDIuMSAyLjAycS4xNS4zNy4xNS43NXYzLjEzcTAgLjQtLjE1Ljc2Yy0uMjQuNTYtLjg2IDEuMDUtMi4xIDIuMDJsLTYuMiA0Ljg2Yy0xLjI0Ljk3LTEuODcgMS40NS0yLjU4IDEuNjRxLS45Ni4yNC0xLjk0IDBjLS43MS0uMTktMS4zMy0uNjctMi41OC0xLjY0bC02LjItNC44NkMxIDE1LjM3LjM5IDE0Ljg4LjE1IDE0LjMyYTIgMiAwIDAgMS0uMTUtLjc2ek05LjM0IDcuMmwuODkuN2MuNjIuNDguOTMuNzIgMS4yOS44MXEuNDguMTIuOTYgMGMuMzYtLjEuNjctLjMzIDEuMy0uODJsLjg4LS43Yy42Mi0uNDguOTMtLjcyIDEuMDUtMWExIDEgMCAwIDAgMC0uNzZjLS4xMi0uMjgtLjQzLS41Mi0xLjA1LTFsLS44OS0uN2E0IDQgMCAwIDAtMS4yOS0uODIgMiAyIDAgMCAwLS45NiAwIDQgNCAwIDAgMC0xLjMuODJsLS44OC43Yy0uNjIuNDgtLjkzLjcyLTEuMDUgMWExIDEgMCAwIDAgMCAuNzZjLjEyLjI4LjQzLjUyIDEuMDUgMW01LjkxIDQuNjMuODkuN2MuNjIuNDguOTMuNzMgMS4yOS44MnEuNDguMTIuOTYgMGMuMzYtLjEuNjctLjM0IDEuMy0uODJsLjg4LS43Yy42Mi0uNDguOTMtLjczIDEuMDUtMWExIDEgMCAwIDAgMC0uNzZjLS4xMi0uMjgtLjQzLS41My0xLjA1LTEuMDFsLS44OS0uN2MtLjYyLS40OC0uOTMtLjcyLTEuMjgtLjgyYTIgMiAwIDAgMC0uOTcgMGMtLjM2LjEtLjY3LjM0LTEuMy44MmwtLjg4LjdjLS42Mi40OC0uOTMuNzMtMS4wNSAxYTEgMSAwIDAgMCAwIC43NmMuMTIuMjguNDMuNTMgMS4wNSAxLjAxbS0xMS44MiAwIDYuOCA1LjMyYy42Mi40OS45My43MyAxLjI5LjgycS40OC4xMi45NiAwYTQgNCAwIDAgMCAxLjMtLjgybC44OC0uN2MuNjItLjQ4LjkzLS43MiAxLjA1LTFhMSAxIDAgMCAwIDAtLjc2Yy0uMTItLjI4LS40My0uNTItMS4wNS0xbC02LjgtNS4zM2E0IDQgMCAwIDAtMS4yOS0uODIgMiAyIDAgMCAwLS45NiAwYy0uMzYuMS0uNjcuMzQtMS4zLjgybC0uODguN2MtLjYyLjQ4LS45My43My0xLjA1IDFhMSAxIDAgMCAwIDAgLjc2Yy4xMi4yOC40My41MyAxLjA1IDEuMDEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMC40NHEwLS40LjE1LS43NmMuMjQtLjU2Ljg2LTEuMDUgMi4xLTIuMDJsNi4yLTQuODZjMS4yNS0uOTcgMS44Ny0xLjQ1IDIuNTgtMS42NHEuOTYtLjI0IDEuOTQgMGMuNzEuMTkgMS4zNC42NyAyLjU4IDEuNjRsNi4yIDQuODZjMS4yNC45NyAxLjg2IDEuNDYgMi4xIDIuMDJxLjE1LjM3LjE1Ljc1djMuMTNxMCAuNC0uMTUuNzZjLS4yNC41Ni0uODYgMS4wNS0yLjEgMi4wMmwtNi4yIDQuODZjLTEuMjQuOTctMS44NyAxLjQ1LTIuNTggMS42NHEtLjk2LjI0LTEuOTQgMGMtLjcxLS4xOS0xLjMzLS42Ny0yLjU4LTEuNjRsLTYuMi00Ljg2QzEgMTUuMzcuMzkgMTQuODguMTUgMTQuMzJhMiAyIDAgMCAxLS4xNS0uNzZ6TTkuMzQgNy4ybC44OS43Yy42Mi40OC45My43MiAxLjI5LjgxcS40OC4xMi45NiAwYy4zNi0uMS42Ny0uMzMgMS4zLS44MmwuODgtLjdjLjYyLS40OC45My0uNzIgMS4wNS0xYTEgMSAwIDAgMCAwLS43NmMtLjEyLS4yOC0uNDMtLjUyLTEuMDUtMWwtLjg5LS43YTQgNCAwIDAgMC0xLjI5LS44MiAyIDIgMCAwIDAtLjk2IDAgNCA0IDAgMCAwLTEuMy44MmwtLjg4LjdjLS42Mi40OC0uOTMuNzItMS4wNSAxYTEgMSAwIDAgMCAwIC43NmMuMTIuMjguNDMuNTIgMS4wNSAxbTUuOTEgNC42My44OS43Yy42Mi40OC45My43MyAxLjI5LjgycS40OC4xMi45NiAwYy4zNi0uMS42Ny0uMzQgMS4zLS44MmwuODgtLjdjLjYyLS40OC45My0uNzMgMS4wNS0xYTEgMSAwIDAgMCAwLS43NmMtLjEyLS4yOC0uNDMtLjUzLTEuMDUtMS4wMWwtLjg5LS43Yy0uNjItLjQ4LS45My0uNzItMS4yOC0uODJhMiAyIDAgMCAwLS45NyAwYy0uMzYuMS0uNjcuMzQtMS4zLjgybC0uODguN2MtLjYyLjQ4LS45My43My0xLjA1IDFhMSAxIDAgMCAwIDAgLjc2Yy4xMi4yOC40My41MyAxLjA1IDEuMDFtLTExLjgyIDAgNi44IDUuMzJjLjYyLjQ5LjkzLjczIDEuMjkuODJxLjQ4LjEyLjk2IDBhNCA0IDAgMCAwIDEuMy0uODJsLjg4LS43Yy42Mi0uNDguOTMtLjcyIDEuMDUtMWExIDEgMCAwIDAgMC0uNzZjLS4xMi0uMjgtLjQzLS41Mi0xLjA1LTFsLTYuOC01LjMzYTQgNCAwIDAgMC0xLjI5LS44MiAyIDIgMCAwIDAtLjk2IDBjLS4zNi4xLS42Ny4zNC0xLjMuODJsLS44OC43Yy0uNjIuNDgtLjkzLjczLTEuMDUgMWExIDEgMCAwIDAgMCAuNzZjLjEyLjI4LjQzLjUzIDEuMDUgMS4wMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BentoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bento, brand colour #768CFF. */
export function BentoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bento", style, ...props }: BentoLogoProps) {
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

export default BentoLogo;
