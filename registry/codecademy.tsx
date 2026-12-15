// Codecademy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxZjQwNTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjgzIDE5LjczaC01LjZxLS4xNiAwLS4xNy4xN3YxLjUycTAgLjE1LjE3LjE3aDUuNnEuMTYgMCAuMTctLjE3di0xLjUxcTAtLjE2LS4xNy0uMTd6TTE2LjQ2IDIuNDZsLjA1LjEydjE4LjhxMCAuMDgtLjA0LjFhLjIuMiAwIDAgMS0uMTMuMDdILjE1cS0uMDYgMC0uMS0uMDJhLjIuMiAwIDAgMS0uMDUtLjE0VjIuNTZxMC0uMTEuMS0uMTVoMTYuMjRxLjA4IDAgLjExLjA0ek0xLjgyIDE5LjU3cTAgLjEzLjEuMTZoMTIuNjRxLjA5LS4wMy4xLS4xNlY0LjRxLS4wMS0uMTEtLjEtLjE1SDEuOXEtLjA5LjA0LS4xLjE1em01LjE3LTguMzdjLjY1IDAgMS4wMi4xOCAxLjQuNjJxLjEuMTIuMjMuMDNsMS4wMy0uOTJjLjA4LS4wNC4wNi0uMTYuMDItLjIyYTMuNCAzLjQgMCAwIDAtMi43NC0xLjI1Yy0xLjU5IDAtMi43OS44LTMuMjUgMi4yMS0uMTcuNS0uMjQgMS4xMy0uMjQgMS45OHMuMDcgMS40OC4yNSAxLjk4Yy40NyAxLjQzIDEuNjcgMi4yIDMuMjYgMi4yIDEuMiAwIDIuMTEtLjQ4IDIuNzQtMS4yMXEuMDktLjEzLS4wMS0uMjNsLTEuMDQtLjkxcS0uMTItLjA4LS4yMi4wMmMtLjQuNDUtLjguNy0xLjQ2LjctLjcgMC0xLjI0LS4zNS0xLjQ3LTEuMDRhNSA1IDAgMCAxLS4xNi0xLjQ4YzAtLjYyLjA0LTEuMDcuMTgtMS40N3EuMzgtMSAxLjQ4LTEuMDEiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzZjgzYjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjgyNyAxOS43MjloLTUuNTk1Yy0uMDk0IDAtLjE3LjA1OC0uMTcuMTcydjEuNTE1YzAgLjA5NC4wNTguMTcuMTcyLjE3aDUuNTk0Yy4wOTYgMCAuMTcyLS4wNDQuMTcyLS4xNjR2LTEuNTE1YzAtLjEwNS0uMDU3LS4xNjYtLjE3My0uMTY2di0uMDE0ek0xNi40NjMgMi40NjNjLjAxNi4wMzQuMDMuMDY3LjA0Ny4xMnYxOC43OWMwIC4wNi0uMDIuMDk2LS4wMzcuMTE0YS4xNy4xNyAwIDAgMS0uMTM1LjA2SC4xNTNjLS4wMzggMC0uMDc1IDAtLjA5Ny0uMDJBLjE4LjE4IDAgMCAxIDAgMjEuMzkzVjIuNTY0YzAtLjA3Ni4wNC0uMTM0LjA5Ni0uMTVoMTYuMjQyYy4wNCAwIC4wOTYuMDE3LjExNS4wMzR2LjAxNnpNMS44MTggMTkuNTczYzAgLjA3Mi4wMzguMTM1LjA5Ni4xNTJoMTIuNjQzYy4wNTgtLjAxOS4wOTYtLjA3Ni4wOTYtLjE1NFY0LjQwMmMwLS4wNzMtLjAzOS0uMTM0LS4wOTgtLjE1SDEuOTE1Yy0uMDU2LjAyLS4wOTYuMDczLS4wOTYuMTVsLS4wMDMgMTUuMTd6bTUuMTc0LTguMzc1Yy42NSAwIDEuMDE0LjE3NyAxLjM5Ni42Mi4wNTguMDc0LjE1My4wOTMuMjMuMDM0bDEuMDM0LS45MmMuMDc1LS4wNDQuMDU4LS4xNjQuMDItLjIyNC0uNjM1LS43NjQtMS41NTQtMS4yNDQtMi43NC0xLjI0NC0xLjU5IDAtMi43OS43OTUtMy4yNTUgMi4yMDYtLjE2NS40OTUtLjI0IDEuMTI2LS4yNCAxLjk4cy4wNzUgMS40ODMuMjU1IDEuOThjLjQ2NSAxLjQyNSAxLjY2NSAyLjIwNCAzLjI1NSAyLjIwNCAxLjIgMCAyLjExNS0uNDggMi43NDUtMS4yMTYuMDQ1LS4wNzQuMDYtLjE2NS0uMDE1LS4yMjZsLTEuMDM3LS45MTVjLS4wNzMtLjA0Ny0uMTYzLS4wNDctLjIyNC4wMjctLjM5LjQ1LS43OTUuNjktMS40NTQuNjktLjcwNiAwLTEuMjQ1LS4zNDUtMS40Ny0xLjAzNS0uMTM2LS4zOS0uMTY2LS44Ny0uMTY2LTEuNDgzIDAtLjYxNS4wNDUtMS4wNjguMTgtMS40Ny4yNC0uNjYuNzY2LTEuMDA4IDEuNDg2LTEuMDA4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuODMgMTkuNzNoLTUuNnEtLjE2IDAtLjE3LjE3djEuNTJxMCAuMTUuMTcuMTdoNS42cS4xNiAwIC4xNy0uMTd2LTEuNTFxMC0uMTYtLjE3LS4xN3pNMTYuNDYgMi40NmwuMDUuMTJ2MTguOHEwIC4wOC0uMDQuMWEuMi4yIDAgMCAxLS4xMy4wN0guMTVxLS4wNiAwLS4xLS4wMmEuMi4yIDAgMCAxLS4wNS0uMTRWMi41NnEwLS4xMS4xLS4xNWgxNi4yNHEuMDggMCAuMTEuMDR6TTEuODIgMTkuNTdxMCAuMTMuMS4xNmgxMi42NHEuMDktLjAzLjEtLjE2VjQuNHEtLjAxLS4xMS0uMS0uMTVIMS45cS0uMDkuMDQtLjEuMTV6bTUuMTctOC4zN2MuNjUgMCAxLjAyLjE4IDEuNC42MnEuMS4xMi4yMy4wM2wxLjAzLS45MmMuMDgtLjA0LjA2LS4xNi4wMi0uMjJhMy40IDMuNCAwIDAgMC0yLjc0LTEuMjVjLTEuNTkgMC0yLjc5LjgtMy4yNSAyLjIxLS4xNy41LS4yNCAxLjEzLS4yNCAxLjk4cy4wNyAxLjQ4LjI1IDEuOThjLjQ3IDEuNDMgMS42NyAyLjIgMy4yNiAyLjIgMS4yIDAgMi4xMS0uNDggMi43NC0xLjIxcS4wOS0uMTMtLjAxLS4yM2wtMS4wNC0uOTFxLS4xMi0uMDgtLjIyLjAyYy0uNC40NS0uOC43LTEuNDYuNy0uNyAwLTEuMjQtLjM1LTEuNDctMS4wNGE1IDUgMCAwIDEtLjE2LTEuNDhjMC0uNjIuMDQtMS4wNy4xOC0xLjQ3cS4zOC0xIDEuNDgtMS4wMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodecademyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codecademy, brand colour #1F4056. */
export function CodecademyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codecademy", style, ...props }: CodecademyLogoProps) {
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

export default CodecademyLogo;
