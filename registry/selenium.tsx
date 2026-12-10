// Selenium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OSI+PHBhdGggZmlsbD0iIzJjYjEzNCIgZD0iTTIzNC4xNTMuMDAzYTEuNzIgMS43MiAwIDAgMSAxLjUzMyAyLjY4M2wtNjYuMjk4IDkwLjA1N2EyLjU2IDIuNTYgMCAwIDEtMy44MzIgMGwtMjMuMzc3LTI2LjA1OWEyLjcxMyAyLjcxMyAwIDAgMC00LjIxNS4zODRsLTE0LjE4IDE4LjAxMWEzIDMgMCAwIDAgLjM4NCAzLjA2Nmw0Mi4xNTQgNDMuNjg3YTIuNTYgMi41NiAwIDAgMCAzLjgzMyAwTDI1Mi45MyAzOC43MWExLjc3IDEuNzcgMCAwIDEgMy4wNjYgMS4xNXYyMjYuNDg1YTEuODEgMS44MSAwIDAgMS0xLjkxNyAxLjkxNkgxLjkyYTEuODEgMS44MSAwIDAgMS0xLjkxNy0xLjkxNlYxLjkyQTEuODEgMS44MSAwIDAgMSAxLjkyLjAwM1pNMTY5LjAwNSAxNTIuOTFhNDEuODE3IDQxLjgxNyAwIDAgMC00Mi41MzggNDIuOTJjMCAyNi40NDMgMTkuMTYxIDQzLjMwNSA0NC4wNyA0My4zMDVhNTIuNzYgNTIuNzYgMCAwIDAgMzIuMTkyLTkuOTY0IDIuMzcgMi4zNyAwIDAgMCAuMzgzLTMuMDY2bC02Ljg5OC0xMC4zNDdhMi4zMiAyLjMyIDAgMCAwLTMuMDY2LS4zODMgMzcuNDUgMzcuNDUgMCAwIDEtMjAuMzEgNi41MTVjLTEzLjQxNCAwLTIxLjg0NS04LjQzMS0yMy4zNzctMTguMzk1YS44MjQuODI0IDAgMCAxIC43NjYtLjc2Nmg1Ny44NjdhMi40NyAyLjQ3IDAgMCAwIDIuMjk5LTIuM3YtMi4zYzAtMjYuODI1LTE2Ljg2Mi00NS4yMi00MS4zODgtNDUuMjJtLTU3LjEtMTQuNTYzYTYxLjM1IDYxLjM1IDAgMCAwLTQxLjM4OS0xMy43OTZjLTI2LjA1OSAwLTQyLjE1NCAxNS4zMjktNDIuMTU0IDMzLjcyNCAwIDQxLjc3MSA2My42MTUgMjguMzU4IDYzLjYxNSA0Ny45MDMgMCA2LjEzMS02LjEzMiAxMi4yNjMtMTkuMTYxIDEyLjI2M2E0OC4xNiA0OC4xNiAwIDAgMS0zMy4zNC0xMy4wMyAyLjU2IDIuNTYgMCAwIDAtMy44MzMuMzgzTDI1LjY4IDIxOS41OWEyLjM3IDIuMzcgMCAwIDAgLjM4NCAzLjA2NmMxMC4zNDcgOS41OCAyNC45MSAxNi4wOTYgNDUuMjIgMTYuMDk2IDI5Ljg5MSAwIDQ0LjQ1NC0xNS4zMyA0NS4yMi0zNS4yNTcgMC00MS4zODgtNjMuNjE1LTI5LjUwOC02My42MTUtNDcuMTM2IDAtNi41MTUgNS43NDktMTEuMTE0IDE1LjcxMi0xMS4xMTRhNDcuNTYgNDcuNTYgMCAwIDEgMzAuMjc1IDEwLjM0NyAyLjQyNiAyLjQyNiAwIDAgMCAzLjQ0OS0uMzgzbDkuOTY0LTEzLjQxM2EyLjQyNiAyLjQyNiAwIDAgMC0uMzgzLTMuNDQ5bTU3LjQ4MyAzMS40MjRjMTAuNDIzLS41ODMgMTkuNDIyIDcuMjI3IDIwLjMxMSAxNy42MjlhLjgyNC44MjQgMCAwIDEtLjc2Ni43NjZoLTM5LjA5YS44MjQuODI0IDAgMCAxLS43NjYtLjc2NmMxLjI4Mi0xMC4xOTggMTAuMDM1LTE3Ljc5NSAyMC4zMTEtMTcuNjI5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMTc0IDMuNDY4LTcuNDE2IDguMzIyYS4yMy4yMyAwIDAgMS0uMzMgMGwtMy43ODYtMy45YS4yMy4yMyAwIDAgMSAwLS4yODJMMTIuODcyIDZhLjIyOC4yMjggMCAwIDEgLjM2NiAwbDIuMTA2IDIuMzQ2YS4yMjguMjI4IDAgMCAwIC4zNDIgMGw1Ljk0LTguMDk0QS4xNjIuMTYyIDAgMCAwIDIxLjUgMEguNzE2YS4xNzQuMTc0IDAgMCAwLS4xNzQuMTc0djIzLjY1MkEuMTc0LjE3NCAwIDAgMCAuNzE2IDI0aDIyLjU2NmEuMTc0LjE3NCAwIDAgMCAuMTc0LS4xNzRWMy42YS4xNjIuMTYyIDAgMCAwLS4yODItLjEzMk02LjkzMiAyMS4zNjZhNS43IDUuNyAwIDAgMS00LjA1LTEuNDQuMjIuMjIgMCAwIDEgMC0uMjg4bC44ODItMS4yMzZhLjIyMi4yMjIgMCAwIDEgLjMzLS4wMzYgNC4zNCA0LjM0IDAgMCAwIDIuOTY0IDEuMTU4YzEuMTU4IDAgMS43MjItLjUzNCAxLjcyMi0xLjA5OCAwLTEuNzUyLTUuNy0uNTUyLTUuNy00LjI3OCAwLTEuNjUgMS40MjgtMyAzLjc1Ni0zYTUuNTcgNS41NyAwIDAgMSAzLjcwOCAxLjI0Mi4yMi4yMiAwIDAgMSAwIC4zbC0uOTA2IDEuMmEuMjIuMjIgMCAwIDEtLjMxOC4wMzYgNC4zIDQuMyAwIDAgMC0yLjcwNi0uOTM2Yy0uOTA2IDAtMS40MS40MDItMS40MS45OTYgMCAxLjU3MiA1LjY4OC41MjIgNS42ODggNC4yLjAwNiAxLjgxMi0xLjI4NCAzLjE4LTMuOTYgMy4xOG0xMi40MzgtMy40MzJhLjE5LjE5IDAgMCAxLS4xOTIuMTkyaC01LjIwMmEuMDYuMDYgMCAwIDAtLjA2LjA2NiAxLjk4NiAxLjk4NiAwIDAgMCAyLjEwNiAxLjYzOCAzLjI2IDMuMjYgMCAwIDAgMS44LS42LjE5LjE5IDAgMCAxIC4yNzYuMDQybC42MzYuOTNhLjIuMiAwIDAgMS0uMDQyLjI2NCA0LjcgNC43IDAgMCAxLTIuODkyLjkgMy43MjYgMy43MjYgMCAwIDEtMy45My0zLjg3IDMuNzQ0IDMuNzQ0IDAgMCAxIDMuODEtMy44NTJjMi4xOTYgMCAzLjY4NCAxLjY0NCAzLjY4NCA0LjA1em0tMy42ODQtMi43NDhhMS43NiAxLjc2IDAgMCAwLTEuOCAxLjU2LjA2LjA2IDAgMCAwIC4wNi4wNjZoMy40OTJhLjA2LjA2IDAgMCAwIC4wNi0uMDY2IDEuNyAxLjcgMCAwIDAtMS44MTItMS41NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SeleniumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Selenium, brand colour #43B02A. */
export function SeleniumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Selenium", style, ...props }: SeleniumLogoProps) {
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

export default SeleniumLogo;
