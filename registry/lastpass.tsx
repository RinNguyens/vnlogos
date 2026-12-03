// LastPass logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkMzJkMjciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjYyOSA2Ljg1N2MwLS4zNzkuMzA0LS42ODYuNjg2LS42ODYuMzc4IDAgLjY4NS4zMTIuNjg1LjY4NnYxMC4yODZhLjY4NC42ODQgMCAwIDEtLjY4Ni42ODYuNjkuNjkgMCAwIDEtLjY4Ni0uNjg2VjYuODU3ek0yLjA1NyAxMC4yODZhMi4wNTcgMi4wNTcgMCAxIDEgMCA0LjExNCAyLjA1NyAyLjA1NyAwIDAgMSAwLTQuMTE0bTcuNTQzIDBhMi4wNTcgMi4wNTcgMCAxIDEgMCA0LjExNCAyLjA1NyAyLjA1NyAwIDAgMSAwLTQuMTE0bTcuNTQzIDBhMi4wNTcgMi4wNTcgMCAxIDEgMCA0LjExNCAyLjA1NyAyLjA1NyAwIDAgMSAwLTQuMTE0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNjI5IDYuODU3YzAtLjM3OS4zMDQtLjY4Ni42ODYtLjY4Ni4zNzggMCAuNjg1LjMxMi42ODUuNjg2djEwLjI4NmEuNjg0LjY4NCAwIDAgMS0uNjg2LjY4Ni42OS42OSAwIDAgMS0uNjg2LS42ODZWNi44NTd6TTIuMDU3IDEwLjI4NmEyLjA1NyAyLjA1NyAwIDEgMSAwIDQuMTE0IDIuMDU3IDIuMDU3IDAgMCAxIDAtNC4xMTRtNy41NDMgMGEyLjA1NyAyLjA1NyAwIDEgMSAwIDQuMTE0IDIuMDU3IDIuMDU3IDAgMCAxIDAtNC4xMTRtNy41NDMgMGEyLjA1NyAyLjA1NyAwIDEgMSAwIDQuMTE0IDIuMDU3IDIuMDU3IDAgMCAxIDAtNC4xMTQiLz48L3N2Zz4K\") center / contain no-repeat";

export type LastpassLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LastPass, brand colour #D32D27. */
export function LastpassLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LastPass", style, ...props }: LastpassLogoProps) {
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

export default LastpassLogo;
