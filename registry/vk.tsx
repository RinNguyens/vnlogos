// VK logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwN2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTkuNDg5LjAwNC43MjktLjAwM2gzLjU2NGwuNzMuMDAzLjkxNC4wMS40MzMuMDA3LjQxOC4wMTEuNDAzLjAxNC4zODguMDE2LjM3NC4wMjEuMzYuMDI1LjM0NS4wMy4zMzMuMDMzYzEuNzQuMTk2IDIuOTMzLjYxNiAzLjgzMyAxLjUxNnMxLjMyIDIuMDkyIDEuNTE2IDMuODMzbC4wMzQuMzMzLjAyOS4zNDYuMDI1LjM2LjAyLjM3My4wMjUuNTg4LjAxMi40MS4wMTMuNjQ0LjAwOS45MTUuMDA0Ljk4LS4wMDEgMy4zMTMtLjAwMy43My0uMDEuOTE0LS4wMDcuNDMzLS4wMTEuNDE4LS4wMTQuNDAzLS4wMTYuMzg4LS4wMjEuMzc0LS4wMjUuMzYtLjAzLjM0NS0uMDMzLjMzM2MtLjE5NiAxLjc0LS42MTYgMi45MzMtMS41MTYgMy44MzNzLTIuMDkyIDEuMzItMy44MzMgMS41MTZsLS4zMzMuMDM0LS4zNDYuMDI5LS4zNi4wMjUtLjM3My4wMi0uNTg4LjAyNS0uNDEuMDEyLS42NDQuMDEzLS45MTUuMDA5LS45OC4wMDQtMy4zMTMtLjAwMS0uNzMtLjAwMy0uOTE0LS4wMS0uNDMzLS4wMDctLjQxOC0uMDExLS40MDMtLjAxNC0uMzg4LS4wMTYtLjM3NC0uMDIxLS4zNi0uMDI1LS4zNDUtLjAzLS4zMzMtLjAzM2MtMS43NC0uMTk2LTIuOTMzLS42MTYtMy44MzMtMS41MTZTLjM2NyAyMC4yMjEuMTcxIDE4LjQ4bC0uMDM0LS4zMzMtLjAyOS0uMzQ2LS4wMjUtLjM2LS4wMi0uMzczLS4wMjUtLjU4OC0uMDEyLS40MS0uMDEzLS42NDQtLjAwOS0uOTE1LS4wMDQtLjk4LjAwMS0zLjMxMy4wMDMtLjczLjAxLS45MTQuMDA3LS40MzMuMDExLS40MTguMDE0LS40MDMuMDE2LS4zODguMDIxLS4zNzQuMDI1LS4zNi4wMy0uMzQ1LjAzMy0uMzMzYy4xOTYtMS43NC42MTYtMi45MzMgMS41MTYtMy44MzNTMy43NzkuMzY3IDUuNTIuMTcxbC4zMzMtLjAzNC4zNDYtLjAyOS4zNi0uMDI1LjM3My0uMDIuNTg4LS4wMjUuNDEtLjAxMi42NDQtLjAxM3pNNi43OSA3LjNINC4wNWMuMTMgNi4yNCAzLjI1IDkuOTkgOC43MiA5Ljk5aC4zMXYtMy41N2MyLjAxLjIgMy41MyAxLjY3IDQuMTQgMy41N2gyLjg0Yy0uNzgtMi44NC0yLjgzLTQuNDEtNC4xMS01LjAxIDEuMjgtLjc0IDMuMDgtMi41NCAzLjUxLTQuOThoLTIuNThjLS41NiAxLjk4LTIuMjIgMy43OC0zLjggMy45NVY3LjNIMTAuNXY2LjkyYy0xLjYtLjQtMy42Mi0yLjM0LTMuNzEtNi45MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS40OSAwaDUuMDJsLjkyLjAxLjQzLjAxLjQyLjAxLjQuMDIuMzkuMDEuMzcuMDIuMzYuMDMuMzUuMDMuMzMuMDNjMS43NC4yIDIuOTMuNjIgMy44MyAxLjUyczEuMzIgMi4wOSAxLjUyIDMuODNsLjAzLjMzLjAzLjM1LjAzLjM2LjAyLjM3LjAyLjU5LjAxLjQxLjAyLjY0di45MmwuMDEuOTh2NC4wNGwtLjAxLjkyLS4wMS40My0uMDEuNDItLjAyLjQtLjAxLjM5LS4wMi4zNy0uMDMuMzYtLjAzLjM1LS4wMy4zM2MtLjIgMS43NC0uNjIgMi45My0xLjUyIDMuODNzLTIuMDkgMS4zMi0zLjgzIDEuNTJsLS4zMy4wMy0uMzUuMDMtLjM2LjAzLS4zNy4wMi0uNTkuMDItLjQxLjAxLS42NC4wMmgtLjkybC0uOTguMDFIOS41bC0uOTItLjAxLS40My0uMDEtLjQyLS4wMS0uNC0uMDItLjM5LS4wMS0uMzctLjAyLS4zNi0uMDMtLjM1LS4wMy0uMzMtLjAzYy0xLjc0LS4yLTIuOTMtLjYyLTMuODMtMS41MlMuMzcgMjAuMjIuMTcgMTguNDhsLS4wMy0uMzMtLjAzLS4zNS0uMDMtLjM2LS4wMi0uMzctLjAyLS41OS0uMDEtLjQxLS4wMi0uNjR2LS45MkwwIDEzLjUzVjkuNWwuMDEtLjkyLjAxLS40My4wMS0uNDIuMDItLjQuMDEtLjM5LjAyLS4zNy4wMy0uMzYuMDMtLjM1LjAzLS4zM0MuMzcgMy43OC44IDIuNTkgMS43IDEuNjlTMy43OC4zNyA1LjUyLjE3bC4zMy0uMDNMNi4yLjFsLjM2LS4wMy4zNy0uMDIuNTktLjAyLjQxLS4wMS42NC0uMDJ6bS0yLjcgNy4zSDQuMDVjLjEzIDYuMjQgMy4yNSA5Ljk5IDguNzIgOS45OWguMzF2LTMuNTdhNC45IDQuOSAwIDAgMSA0LjE0IDMuNTdoMi44NGE4IDggMCAwIDAtNC4xMS01LjAxIDcuNiA3LjYgMCAwIDAgMy41MS00Ljk4aC0yLjU4Yy0uNTYgMS45OC0yLjIyIDMuNzgtMy44IDMuOTVWNy4zSDEwLjV2Ni45MmMtMS42LS40LTMuNjItMi4zNC0zLjcxLTYuOTIiLz48L3N2Zz4K\") center / contain no-repeat";

export type VkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VK, brand colour #0077FF. */
export function VkLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VK", style, ...props }: VkLogoProps) {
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

export default VkLogo;
