// tmux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYmI5MWYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTI0IDIuMjUxVjEwLjVIMTIuNDVWMGg5LjNBMi4yNSAyLjI1IDAgMCAxIDI0IDIuMjUxTTEyLjQ1IDExLjRIMjR2MTAuNWgtLjAwOEEyLjI1IDIuMjUgMCAwIDEgMjEuNzUgMjRIMi4yNWEyLjI0NyAyLjI0NyAwIDAgMS0yLjI0Mi0yLjFIMFYyLjI1MUEyLjI1IDIuMjUgMCAwIDEgMi4yNSAwaDkuM3YyMS42aC45em0xMS4yNDIgMTAuNUguMzA4YTEuOTUgMS45NSAwIDAgMCAxLjk0MiAxLjhoMTkuNWExLjk1IDEuOTUgMCAwIDAgMS45NDItMS44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMi4yNTFWMTAuNUgxMi40NVYwaDkuM0EyLjI1IDIuMjUgMCAwIDEgMjQgMi4yNTFNMTIuNDUgMTEuNEgyNHYxMC41aC0uMDA4QTIuMjUgMi4yNSAwIDAgMSAyMS43NSAyNEgyLjI1YTIuMjQ3IDIuMjQ3IDAgMCAxLTIuMjQyLTIuMUgwVjIuMjUxQTIuMjUgMi4yNSAwIDAgMSAyLjI1IDBoOS4zdjIxLjZoLjl6bTExLjI0MiAxMC41SC4zMDhhMS45NSAxLjk1IDAgMCAwIDEuOTQyIDEuOGgxOS41YTEuOTUgMS45NSAwIDAgMCAxLjk0Mi0xLjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type TmuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** tmux, brand colour #1BB91F. */
export function TmuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "tmux", style, ...props }: TmuxLogoProps) {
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

export default TmuxLogo;
