// LeetCode logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmExMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjQ4MyAwYTEuMzcgMS4zNyAwIDAgMC0uOTYxLjQzOEw3LjExNiA2LjIyNmwtMy44NTQgNC4xMjZhNS4zIDUuMyAwIDAgMC0xLjIwOSAyLjEwNCA1IDUgMCAwIDAtLjEyNS41MTMgNS41IDUuNSAwIDAgMCAuMDYyIDIuMzYyIDYgNiAwIDAgMCAuMzQ5IDEuMDE3IDUuOSA1LjkgMCAwIDAgMS4yNzEgMS44MThsNC4yNzcgNC4xOTMuMDM5LjAzOGMyLjI0OCAyLjE2NSA1Ljg1MiAyLjEzMyA4LjA2My0uMDc0bDIuMzk2LTIuMzkyYy41NC0uNTQuNTQtMS40MTQuMDAzLTEuOTU1YTEuMzggMS4zOCAwIDAgMC0xLjk1MS0uMDAzbC0yLjM5NiAyLjM5MmEzLjAyIDMuMDIgMCAwIDEtNC4yMDUuMDM4bC0uMDItLjAxOS00LjI3Ni00LjE5M2MtLjY1Mi0uNjQtLjk3Mi0xLjQ2OS0uOTQ4LTIuMjYzYTIuNyAyLjcgMCAwIDEgLjA2Ni0uNTIzIDIuNTUgMi41NSAwIDAgMSAuNjE5LTEuMTY0TDkuMTMgOC4xMTRjMS4wNTgtMS4xMzQgMy4yMDQtMS4yNyA0LjQzLS4yNzhsMy41MDEgMi44MzFjLjU5My40OCAxLjQ2MS4zODcgMS45NC0uMjA3YTEuMzg0IDEuMzg0IDAgMCAwLS4yMDctMS45NDNsLTMuNS0yLjgzMWMtLjgtLjY0Ny0xLjc2Ni0xLjA0NS0yLjc3NC0xLjIwMmwyLjAxNS0yLjE1OEExLjM4NCAxLjM4NCAwIDAgMCAxMy40ODMgMG0tMi44NjYgMTIuODE1YTEuMzggMS4zOCAwIDAgMC0xLjM4IDEuMzgyIDEuMzggMS4zOCAwIDAgMCAxLjM4IDEuMzgySDIwLjc5YTEuMzggMS4zOCAwIDAgMCAxLjM4LTEuMzgyIDEuMzggMS4zOCAwIDAgMC0xLjM4LTEuMzgyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNDgzIDBhMS4zNyAxLjM3IDAgMCAwLS45NjEuNDM4TDcuMTE2IDYuMjI2bC0zLjg1NCA0LjEyNmE1LjMgNS4zIDAgMCAwLTEuMjA5IDIuMTA0IDUgNSAwIDAgMC0uMTI1LjUxMyA1LjUgNS41IDAgMCAwIC4wNjIgMi4zNjIgNiA2IDAgMCAwIC4zNDkgMS4wMTcgNS45IDUuOSAwIDAgMCAxLjI3MSAxLjgxOGw0LjI3NyA0LjE5My4wMzkuMDM4YzIuMjQ4IDIuMTY1IDUuODUyIDIuMTMzIDguMDYzLS4wNzRsMi4zOTYtMi4zOTJjLjU0LS41NC41NC0xLjQxNC4wMDMtMS45NTVhMS4zOCAxLjM4IDAgMCAwLTEuOTUxLS4wMDNsLTIuMzk2IDIuMzkyYTMuMDIgMy4wMiAwIDAgMS00LjIwNS4wMzhsLS4wMi0uMDE5LTQuMjc2LTQuMTkzYy0uNjUyLS42NC0uOTcyLTEuNDY5LS45NDgtMi4yNjNhMi43IDIuNyAwIDAgMSAuMDY2LS41MjMgMi41NSAyLjU1IDAgMCAxIC42MTktMS4xNjRMOS4xMyA4LjExNGMxLjA1OC0xLjEzNCAzLjIwNC0xLjI3IDQuNDMtLjI3OGwzLjUwMSAyLjgzMWMuNTkzLjQ4IDEuNDYxLjM4NyAxLjk0LS4yMDdhMS4zODQgMS4zODQgMCAwIDAtLjIwNy0xLjk0M2wtMy41LTIuODMxYy0uOC0uNjQ3LTEuNzY2LTEuMDQ1LTIuNzc0LTEuMjAybDIuMDE1LTIuMTU4QTEuMzg0IDEuMzg0IDAgMCAwIDEzLjQ4MyAwbS0yLjg2NiAxMi44MTVhMS4zOCAxLjM4IDAgMCAwLTEuMzggMS4zODIgMS4zOCAxLjM4IDAgMCAwIDEuMzggMS4zODJIMjAuNzlhMS4zOCAxLjM4IDAgMCAwIDEuMzgtMS4zODIgMS4zOCAxLjM4IDAgMCAwLTEuMzgtMS4zODJ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LeetcodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LeetCode, brand colour #FFA116. */
export function LeetcodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LeetCode", style, ...props }: LeetcodeLogoProps) {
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

export default LeetcodeLogo;
