// BigCommerce logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxMjExMTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjY1IDEzLjY2aDMuMDJjLjg2IDAgMS40LS40NyAxLjQtMS4yMyAwLS43Mi0uNTQtMS4yNC0xLjQtMS4yNGgtMy4wM2MtLjEgMC0uMTguMDktLjE4LjE4djIuMTJxLjAyLjE2LjE4LjE3bTAgNC45aDMuMTNjLjk2IDAgMS41NC0uNDkgMS41NC0xLjM1IDAtLjc1LS41NS0xLjM1LTEuNTQtMS4zNWgtMy4xMmMtLjEgMC0uMi4wOS0uMi4xN3YyLjM0cS4wNC4xOS4yLjE5TTIzLjcyLjA2bC04Ljk1IDguOTJoMS40NmMyLjI4IDAgMy42MyAxLjQ0IDMuNjMgMyAwIDEuMjQtLjgzIDIuMTQtMS43MiAyLjU0YS4xNy4xNyAwIDAgMCAuMDEuMzIgMi45IDIuOSAwIDAgMSAxLjc3IDIuNzRjMCAxLjc4LTEuMiAzLjItMy41IDMuMmgtNi4zNGMtLjEgMC0uMi0uMDgtLjItLjE3di02Ljc2TC4wNyAyMy42NGMtLjEzLjEzLS4wNC4zNi4xNC4zNmgyMy42NGEuMTYuMTYgMCAwIDAgLjE1LS4xNlYuMThjLjA1LS4xNi0uMTUtLjI0LS4yNy0uMTN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjY0NSAxMy42NjNoMy4wMjdjLjg2MSAwIDEuNDA2LS40NzQgMS40MDYtMS4yMzUgMC0uNzE3LS41NDUtMS4yMzQtMS40MDYtMS4yMzRoLTMuMDI3Yy0uMSAwLS4xODcuMDg2LS4xODcuMTcydjIuMTI1Yy4wMTUuMS4wODYuMTcyLjE4Ny4xNzJtMCA0Ljg5NmgzLjEyOGMuOTYxIDAgMS41MzUtLjQ4OCAxLjUzNS0xLjM1IDAtLjc0Ni0uNTQ1LTEuMzUtMS41MzUtMS4zNWgtMy4xMjhjLS4xIDAtLjE4Ny4wODctLjE4Ny4xNzN2Mi4zNGMuMDE1LjExNS4wODYuMTg3LjE4Ny4xODdNMjMuNzIuMDUzbC04Ljk1MyA4LjkzaDEuNDY0YzIuMjgxIDAgMy42MyAxLjQzNSAzLjYzIDMgMCAxLjIzNS0uODMyIDIuMTQtMS43MjIgMi41NDEtLjE0My4wNTgtLjE0My4yNTkuMDE0LjMxNiAxLjAzMy40MDIgMS43NjUgMS40OCAxLjc2NSAyLjc0MiAwIDEuNzgtMS4xOSAzLjIwMi0zLjUgMy4yMDJoLTYuMzQyYy0uMSAwLS4xODctLjA4Ni0uMTg3LS4xNzJWMTMuODVMLjA2MiAyMy42NGMtLjEzLjEzLS4wNDMuMzU5LjE0My4zNTloMjMuNjMxYS4xNi4xNiAwIDAgMCAuMTU4LS4xNThWLjE4MmMuMDQzLS4xNTgtLjE1OC0uMjQ0LS4yNzMtLjEzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNjUgMTMuNjZoMy4wMmMuODYgMCAxLjQtLjQ3IDEuNC0xLjIzIDAtLjcyLS41NC0xLjI0LTEuNC0xLjI0aC0zLjAzYy0uMSAwLS4xOC4wOS0uMTguMTh2Mi4xMnEuMDIuMTYuMTguMTdtMCA0LjloMy4xM2MuOTYgMCAxLjU0LS40OSAxLjU0LTEuMzUgMC0uNzUtLjU1LTEuMzUtMS41NC0xLjM1aC0zLjEyYy0uMSAwLS4yLjA5LS4yLjE3djIuMzRxLjA0LjE5LjIuMTlNMjMuNzIuMDZsLTguOTUgOC45MmgxLjQ2YzIuMjggMCAzLjYzIDEuNDQgMy42MyAzIDAgMS4yNC0uODMgMi4xNC0xLjcyIDIuNTRhLjE3LjE3IDAgMCAwIC4wMS4zMiAyLjkgMi45IDAgMCAxIDEuNzcgMi43NGMwIDEuNzgtMS4yIDMuMi0zLjUgMy4yaC02LjM0Yy0uMSAwLS4yLS4wOC0uMi0uMTd2LTYuNzZMLjA3IDIzLjY0Yy0uMTMuMTMtLjA0LjM2LjE0LjM2aDIzLjY0YS4xNi4xNiAwIDAgMCAuMTUtLjE2Vi4xOGMuMDUtLjE2LS4xNS0uMjQtLjI3LS4xM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type BigcommerceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** BigCommerce, brand colour #121118. */
export function BigcommerceLogo({ size = 48, variant = "icon", color = "currentColor", alt = "BigCommerce", style, ...props }: BigcommerceLogoProps) {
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

export default BigcommerceLogo;
