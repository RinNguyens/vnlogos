// Mattermost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzAwNThjYyIgZD0iTTYuNzkxIDg2Ljk2NUMyNS4yMzUgMzIuNDgyIDc2Ljc4My0xLjQzMiAxMzEuNDIxLjA0NkwxMTMuOTEgMjAuNzRDODEuNDk2IDI2LjYgNTMuNTA3IDQ4LjczNSA0Mi41MDcgODEuMjNjLTE2LjM2NiA0OC4zNDcgMTEuMDY2IDEwMS4zMTcgNjEuMjcyIDExOC4zMTUgNTAuMjA3IDE2Ljk5NCAxMDQuMTc0LTguNDIxIDEyMC41NC01Ni43NjYgMTAuOTY1LTMyLjM4NyAyLjI3LTY2Ljg0Ny0xOS43NTYtOTEuMThsLTEuMzQ2LTI3LjE2OWM0NC4xNTQgMzIuMDQ4IDY0LjQwNiA5MC4yMDUgNDUuOTkxIDE0NC42LTIyLjY2MiA2Ni45NDEtOTUuMjk4IDEwMi44MzctMTYyLjI0IDgwLjE3Ni02Ni45NC0yMi42NjItMTAyLjgzNy05NS4yOTktODAuMTc3LTE2Mi4yNG0xNTguMzk0LTc1LjA0MWEyLjk2IDIuOTYgMCAwIDEgMi4xMzctLjA5OCAyLjk3IDIuOTcgMCAwIDEgMS42MTQgMS4zMzRsLjA3Mi4xMTYuMDY0LjEzNGMuMTY4LjMyMS4zMTEuNjkuMzc4IDEuMTQxLjEzMi44OS4xOTIgMi45ODUuMjE2IDUuMTNsLjAwNS41ODVjLjAwNi42ODMuMDA5IDEuMzYuMDEgMS45OTR2LjUzMmMtLjAwMiAxLjczNS0uMDE3IDMuMDM1LS4wMTcgMy4wMzVsLjUwMyAxOC45MzMuNzQ0IDIxLjg1NS45MjcgMzcuOTh2LjA4M2wuMDAxLjA0NXYuMTIxYy0uMDA3IDIuMTctLjQ1MiAxOC4wNDktMTEuNzE3IDI5LjA4NS0xMi4xMTIgMTEuODY2LTI2Ljk5IDEwLjc4LTM2LjY3IDcuNTA0LTkuNjgtMy4yNzgtMjIuMTU4LTExLjQ1My0yNC41NzItMjguMjM3LTIuMDUyLTE0LjI2NiA1LjUzMy0yNi4yNTcgNy44NTQtMjkuNTMzbC4xNTUtLjIxN2MuMzE2LS40MzguNS0uNjY4LjUtLjY2OGwyMy44MDgtMjkuNjA2IDEzLjg2OC0xNi45MSAxMS45LTE0LjczNHMxLjc1LTIuMzQ1IDMuNTUxLTQuNjUzbC4zNi0uNDZhMTExIDExMSAwIDAgMSAxLjcxOC0yLjE0MWwuMzA1LS4zNjZjLjQ0NC0uNTI3LjgyLS45NTIgMS4wODUtMS4yMDguMzA4LS4zLjYyNS0uNDk0LjkzNS0uNjQ1bC4yMjctLjExNloiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDgxIDBDNy4wNDgtLjAzNCAyLjMzOSAzLjEyNS42MzcgOC4xNTNjLTIuMTI1IDYuMjc2IDEuMjQgMTMuMDg2IDcuNTE2IDE1LjIxczEzLjA4Ni0xLjI0IDE1LjIxLTcuNTE2YzEuNzI3LTUuMS0uMTcyLTEwLjU1Mi00LjMxMS0xMy41NTdsLjEyNiAyLjU0N2MyLjA2NSAyLjI4MiAyLjg4IDUuNTEyIDEuODUyIDguNTQ5LTEuNTM0IDQuNTMyLTYuNTk0IDYuOTE1LTExLjMgNS4zMjEtNC43MDgtMS41OTMtNy4yOC02LjU1OS01Ljc0NS0xMS4wOTIgMS4wMzEtMy4wNDYgMy42NTUtNS4xMjEgNi42OTQtNS42N2wxLjY0Mi0xLjk0QTUgNSAwIDAgMCAxMi4wOCAwem0zLjUyOCAxLjA5NGEuMy4zIDAgMCAwLS4xMjMuMDI0bC0uMDA0LjAwMWEuMy4zIDAgMCAwLS4xMDkuMDcxYy0uMTQ1LjE0Mi0uNjU3LjgyOC0uNjU3LjgyOEwxMy42IDMuNGwtMS4zIDEuNTg1LTIuMjMyIDIuNzc2cy0xLjAyNCAxLjI3OC0uNzk4IDIuODUxYy4yMjYgMS41NzQgMS4zOTYgMi4zNCAyLjMwNCAyLjY0OC45MDcuMzA3IDIuMzAyLjQwOCAzLjQzOC0uNzA0IDEuMTM1LTEuMTEyIDEuMDk4LTIuNzUgMS4wOTgtMi43NWwtLjA4Ny0zLjU2LS4wNy0yLjA1LS4wNDctMS43NzVzLjAxLS44NTYtLjAyLTEuMDU3YS4zLjMgMCAwIDAtLjAzNS0uMTA3bC0uMDA2LS4wMTItLjAwNy0uMDExYS4yOC4yOCAwIDAgMC0uMjI5LS4xNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MattermostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mattermost, brand colour #0058CC. */
export function MattermostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mattermost", style, ...props }: MattermostLogoProps) {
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

export default MattermostLogo;
