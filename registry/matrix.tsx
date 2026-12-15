// Matrix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS42My41NXYyMi45aDEuNjVWMjRIMFYwaDIuMjh2LjU1em03LjA1IDcuMjZ2MS4xNmguMDNhMyAzIDAgMCAxIDEuMTItMS4wMyAzIDMgMCAwIDEgMS41LS4zNnEuOCAwIDEuNDguMzEuNjYuMzEgMS4wMiAxLjExLjM4LS41NiAxLjAzLTEgLjY1LS40MiAxLjU1LS40Mi42NyAwIDEuMjYuMTYuNTcuMTguOTkuNTMuNDEuMzcuNjQuOTYuMjMuNTguMjMgMS40MXY1LjczSDE2LjJ2LTQuODVxMC0uNDMtLjA0LS44MWEyIDIgMCAwIDAtLjE4LS42NiAxIDEgMCAwIDAtLjQzLS40NXEtLjMtLjE2LS43OS0uMTctLjUgMC0uOC4yYTEuNCAxLjQgMCAwIDAtLjQ4LjUgMiAyIDAgMCAwLS4yMy42OSA2IDYgMCAwIDAtLjA2Ljc4djQuNzdoLTIuMzV2LTQuOHEwLS4zOC0uMDItLjc1YTIgMiAwIDAgMC0uMTQtLjY5IDEgMSAwIDAgMC0uNDItLjVxLS4zLS4yLS44NS0uMi0uMTcgMC0uNDQuMDh0LS41My4yOGEyIDIgMCAwIDAtLjQ0LjZxLS4xOC4zOS0uMTggMS4wMnY0Ljk2SDUuNDZWNy44MXptMTUuNjkgMTUuNjRWLjU1aC0xLjY1VjBIMjR2MjRoLTIuMjh2LS41NXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTS42My41NXYyMi45aDEuNjVWMjRIMFYwaDIuMjh2LjU1em03LjA1IDcuMjZ2MS4xNmguMDNhMyAzIDAgMCAxIDEuMTItMS4wMyAzIDMgMCAwIDEgMS41LS4zNnEuOCAwIDEuNDguMzEuNjYuMzEgMS4wMiAxLjExLjM4LS41NiAxLjAzLTEgLjY1LS40MiAxLjU1LS40Mi42NyAwIDEuMjYuMTYuNTcuMTguOTkuNTMuNDEuMzcuNjQuOTYuMjMuNTguMjMgMS40MXY1LjczSDE2LjJ2LTQuODVxMC0uNDMtLjA0LS44MWEyIDIgMCAwIDAtLjE4LS42NiAxIDEgMCAwIDAtLjQzLS40NXEtLjMtLjE2LS43OS0uMTctLjUgMC0uOC4yYTEuNCAxLjQgMCAwIDAtLjQ4LjUgMiAyIDAgMCAwLS4yMy42OSA2IDYgMCAwIDAtLjA2Ljc4djQuNzdoLTIuMzV2LTQuOHEwLS4zOC0uMDItLjc1YTIgMiAwIDAgMC0uMTQtLjY5IDEgMSAwIDAgMC0uNDItLjVxLS4zLS4yLS44NS0uMi0uMTcgMC0uNDQuMDh0LS41My4yOGEyIDIgMCAwIDAtLjQ0LjZxLS4xOC4zOS0uMTggMS4wMnY0Ljk2SDUuNDZWNy44MXptMTUuNjkgMTUuNjRWLjU1aC0xLjY1VjBIMjR2MjRoLTIuMjh2LS41NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjYzLjU1djIyLjloMS42NVYyNEgwVjBoMi4yOHYuNTV6bTcuMDUgNy4yNnYxLjE2aC4wM2EzIDMgMCAwIDEgMS4xMi0xLjAzIDMgMyAwIDAgMSAxLjUtLjM2cS44IDAgMS40OC4zMS42Ni4zMSAxLjAyIDEuMTEuMzgtLjU2IDEuMDMtMSAuNjUtLjQyIDEuNTUtLjQyLjY3IDAgMS4yNi4xNi41Ny4xOC45OS41My40MS4zNy42NC45Ni4yMy41OC4yMyAxLjQxdjUuNzNIMTYuMnYtNC44NXEwLS40My0uMDQtLjgxYTIgMiAwIDAgMC0uMTgtLjY2IDEgMSAwIDAgMC0uNDMtLjQ1cS0uMy0uMTYtLjc5LS4xNy0uNSAwLS44LjJhMS40IDEuNCAwIDAgMC0uNDguNSAyIDIgMCAwIDAtLjIzLjY5IDYgNiAwIDAgMC0uMDYuNzh2NC43N2gtMi4zNXYtNC44cTAtLjM4LS4wMi0uNzVhMiAyIDAgMCAwLS4xNC0uNjkgMSAxIDAgMCAwLS40Mi0uNXEtLjMtLjItLjg1LS4yLS4xNyAwLS40NC4wOHQtLjUzLjI4YTIgMiAwIDAgMC0uNDQuNnEtLjE4LjM5LS4xOCAxLjAydjQuOTZINS40NlY3Ljgxem0xNS42OSAxNS42NFYuNTVoLTEuNjVWMEgyNHYyNGgtMi4yOHYtLjU1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MatrixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Matrix, brand colour #000000. */
export function MatrixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Matrix", style, ...props }: MatrixLogoProps) {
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

export default MatrixLogo;
