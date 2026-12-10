// BigCommerce logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxMjExMTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjY0NSAxMy42NjNoMy4wMjdjLjg2MSAwIDEuNDA2LS40NzQgMS40MDYtMS4yMzUgMC0uNzE3LS41NDUtMS4yMzQtMS40MDYtMS4yMzRoLTMuMDI3Yy0uMSAwLS4xODcuMDg2LS4xODcuMTcydjIuMTI1Yy4wMTUuMS4wODYuMTcyLjE4Ny4xNzJtMCA0Ljg5NmgzLjEyOGMuOTYxIDAgMS41MzUtLjQ4OCAxLjUzNS0xLjM1IDAtLjc0Ni0uNTQ1LTEuMzUtMS41MzUtMS4zNWgtMy4xMjhjLS4xIDAtLjE4Ny4wODctLjE4Ny4xNzN2Mi4zNGMuMDE1LjExNS4wODYuMTg3LjE4Ny4xODdNMjMuNzIuMDUzbC04Ljk1MyA4LjkzaDEuNDY0YzIuMjgxIDAgMy42MyAxLjQzNSAzLjYzIDMgMCAxLjIzNS0uODMyIDIuMTQtMS43MjIgMi41NDEtLjE0My4wNTgtLjE0My4yNTkuMDE0LjMxNiAxLjAzMy40MDIgMS43NjUgMS40OCAxLjc2NSAyLjc0MiAwIDEuNzgtMS4xOSAzLjIwMi0zLjUgMy4yMDJoLTYuMzQyYy0uMSAwLS4xODctLjA4Ni0uMTg3LS4xNzJWMTMuODVMLjA2MiAyMy42NGMtLjEzLjEzLS4wNDMuMzU5LjE0My4zNTloMjMuNjMxYS4xNi4xNiAwIDAgMCAuMTU4LS4xNThWLjE4MmMuMDQzLS4xNTgtLjE1OC0uMjQ0LS4yNzMtLjEzeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjY0NSAxMy42NjNoMy4wMjdjLjg2MSAwIDEuNDA2LS40NzQgMS40MDYtMS4yMzUgMC0uNzE3LS41NDUtMS4yMzQtMS40MDYtMS4yMzRoLTMuMDI3Yy0uMSAwLS4xODcuMDg2LS4xODcuMTcydjIuMTI1Yy4wMTUuMS4wODYuMTcyLjE4Ny4xNzJtMCA0Ljg5NmgzLjEyOGMuOTYxIDAgMS41MzUtLjQ4OCAxLjUzNS0xLjM1IDAtLjc0Ni0uNTQ1LTEuMzUtMS41MzUtMS4zNWgtMy4xMjhjLS4xIDAtLjE4Ny4wODctLjE4Ny4xNzN2Mi4zNGMuMDE1LjExNS4wODYuMTg3LjE4Ny4xODdNMjMuNzIuMDUzbC04Ljk1MyA4LjkzaDEuNDY0YzIuMjgxIDAgMy42MyAxLjQzNSAzLjYzIDMgMCAxLjIzNS0uODMyIDIuMTQtMS43MjIgMi41NDEtLjE0My4wNTgtLjE0My4yNTkuMDE0LjMxNiAxLjAzMy40MDIgMS43NjUgMS40OCAxLjc2NSAyLjc0MiAwIDEuNzgtMS4xOSAzLjIwMi0zLjUgMy4yMDJoLTYuMzQyYy0uMSAwLS4xODctLjA4Ni0uMTg3LS4xNzJWMTMuODVMLjA2MiAyMy42NGMtLjEzLjEzLS4wNDMuMzU5LjE0My4zNTloMjMuNjMxYS4xNi4xNiAwIDAgMCAuMTU4LS4xNThWLjE4MmMuMDQzLS4xNTgtLjE1OC0uMjQ0LS4yNzMtLjEzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNjQ1IDEzLjY2M2gzLjAyN2MuODYxIDAgMS40MDYtLjQ3NCAxLjQwNi0xLjIzNSAwLS43MTctLjU0NS0xLjIzNC0xLjQwNi0xLjIzNGgtMy4wMjdjLS4xIDAtLjE4Ny4wODYtLjE4Ny4xNzJ2Mi4xMjVjLjAxNS4xLjA4Ni4xNzIuMTg3LjE3Mm0wIDQuODk2aDMuMTI4Yy45NjEgMCAxLjUzNS0uNDg4IDEuNTM1LTEuMzUgMC0uNzQ2LS41NDUtMS4zNS0xLjUzNS0xLjM1aC0zLjEyOGMtLjEgMC0uMTg3LjA4Ny0uMTg3LjE3M3YyLjM0Yy4wMTUuMTE1LjA4Ni4xODcuMTg3LjE4N00yMy43Mi4wNTNsLTguOTUzIDguOTNoMS40NjRjMi4yODEgMCAzLjYzIDEuNDM1IDMuNjMgMyAwIDEuMjM1LS44MzIgMi4xNC0xLjcyMiAyLjU0MS0uMTQzLjA1OC0uMTQzLjI1OS4wMTQuMzE2IDEuMDMzLjQwMiAxLjc2NSAxLjQ4IDEuNzY1IDIuNzQyIDAgMS43OC0xLjE5IDMuMjAyLTMuNSAzLjIwMmgtNi4zNDJjLS4xIDAtLjE4Ny0uMDg2LS4xODctLjE3MlYxMy44NUwuMDYyIDIzLjY0Yy0uMTMuMTMtLjA0My4zNTkuMTQzLjM1OWgyMy42MzFhLjE2LjE2IDAgMCAwIC4xNTgtLjE1OFYuMTgyYy4wNDMtLjE1OC0uMTU4LS4yNDQtLjI3My0uMTN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
