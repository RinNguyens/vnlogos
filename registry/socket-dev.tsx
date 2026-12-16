// Socket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjOTNjZDciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuOTMgMTEuMTcxYzAgNS45MiAzLjc3OCAxMC45NTcgOS4wNjMgMTIuODI5YTEzLjY1MiAxMy42NTIgMCAwIDAgNi41MTMtNC44OSAxMy40OTcgMTMuNDk3IDAgMCAwIDIuNTY0LTcuOTM5VjMuMjc0TDExLjk5NyAwIDIuOTMzIDMuMjc0djcuODk3em03LjQ5MS02LjA5aDQuMjA4TDEzLjM0IDkuNDdoMi4yOTJsLTYuMjY0IDkuNDQ2IDEuNDg2LTYuODU4SDguMzY1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi45MyAxMS4xNzFjMCA1LjkyIDMuNzc4IDEwLjk1NyA5LjA2MyAxMi44MjlhMTMuNjUyIDEzLjY1MiAwIDAgMCA2LjUxMy00Ljg5IDEzLjQ5NyAxMy40OTcgMCAwIDAgMi41NjQtNy45MzlWMy4yNzRMMTEuOTk3IDAgMi45MzMgMy4yNzR2Ny44OTd6bTcuNDkxLTYuMDloNC4yMDhMMTMuMzQgOS40N2gyLjI5MmwtNi4yNjQgOS40NDYgMS40ODYtNi44NThIOC4zNjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SocketDevLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Socket, brand colour #C93CD7. */
export function SocketDevLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Socket", style, ...props }: SocketDevLogoProps) {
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

export default SocketDevLogo;
