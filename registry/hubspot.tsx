// HubSpot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjdhNTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjE2NCA3LjkzVjUuMDg0YTIuMiAyLjIgMCAwIDAgMS4yNjctMS45Nzh2LS4wNjdBMi4yIDIuMiAwIDAgMCAxNy4yMzguODQ1aC0uMDY3YTIuMiAyLjIgMCAwIDAtMi4xOTMgMi4xOTN2LjA2N2EyLjIgMi4yIDAgMCAwIDEuMjUyIDEuOTczbC4wMTMuMDA2djIuODUyYTYuMiA2LjIgMCAwIDAtMi45NjkgMS4zMWwuMDEyLS4wMS03LjgyOC02LjA5NUEyLjQ5NyAyLjQ5NyAwIDEgMCA0LjMgNC42NTZsLS4wMTIuMDA2IDcuNjk3IDUuOTkxYTYuMiA2LjIgMCAwIDAtMS4wMzggMy40NDYgNi4yIDYuMiAwIDAgMCAxLjE0NyAzLjYwN2wtLjAxMy0uMDItMi4zNDIgMi4zNDNhMiAyIDAgMCAwLS41OC0uMDk1aC0uMDAyYTIuMDMzIDIuMDMzIDAgMSAwIDIuMDMzIDIuMDMzIDIgMiAwIDAgMC0uMS0uNTk1bC4wMDUuMDE0IDIuMzE3LTIuMzE3YTYuMjQ3IDYuMjQ3IDAgMSAwIDQuNzgyLTExLjEzNGwtLjAzNi0uMDA1em0tLjk2NCA5LjM3OGEzLjIwNiAzLjIwNiAwIDEgMSAzLjIxNS0zLjIwN3YuMDAyYTMuMjA2IDMuMjA2IDAgMCAxLTMuMjA3IDMuMjA3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguMTYgNy45M1Y1LjA4YTIuMiAyLjIgMCAwIDAgMS4yNy0xLjk3di0uMDdhMi4yIDIuMiAwIDAgMC0yLjItMi4yaC0uMDZhMi4yIDIuMiAwIDAgMC0yLjIgMi4ydi4wNmEyLjIgMi4yIDAgMCAwIDEuMjYgMS45OGguMDF2Mi44NmE2IDYgMCAwIDAtMi45NyAxLjNoLjAybC03LjgzLTYuMUEyLjUgMi41IDAgMSAwIDQuMyA0LjY2aC0uMDFsNy43IDZhNiA2IDAgMCAwLTEuMDQgMy40NCA2LjIgNi4yIDAgMCAwIDEuMTQgMy42di0uMDFsLTIuMzUgMi4zNGEyIDIgMCAwIDAtLjU4LS4xIDIuMDMgMi4wMyAwIDEgMCAyLjAzIDIuMDQgMiAyIDAgMCAwLS4xLS42di4wMmwyLjMyLTIuMzJBNi4yNSA2LjI1IDAgMSAwIDE4LjIgNy45NHptLS45NiA5LjM4YTMuMiAzLjIgMCAxIDEgMy4yMi0zLjIgMy4yIDMuMiAwIDAgMS0zLjIxIDMuMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HubspotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HubSpot, brand colour #FF7A59. */
export function HubspotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HubSpot", style, ...props }: HubspotLogoProps) {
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

export default HubspotLogo;
