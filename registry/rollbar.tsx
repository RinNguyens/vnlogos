// Rollbar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNCI+PHBhdGggZmlsbD0iIzNjNzJmZiIgZD0iTTI1NiA2LjM1YTcgNyAwIDAgMC0uMTItMS4yMnEtLjAyLS4xNy0uMS0uMzZjLS4wOC0uMTktLjE2LS41NS0uMjYtLjgybC0uMTgtLjRhNSA1IDAgMCAwLS40LS42N3EtLjEyLS4yLS4yNy0uNGwtLjE3LS4yMy0uMy0uMy0uMjUtLjMtLjItLjEzYTYgNiAwIDAgMC0uNTYtLjQzbC0uNDgtLjNhNiA2IDAgMCAwLS42NS0uM2wtLjUxLS4ycS0uMzYtLjEtLjcxLS4xN2wtLjUzLS4xYTcgNyAwIDAgMC0uODcgMGgtLjVjLTMuMjguMjktNDYuNyA0LjQzLTk1LjUxIDI2LjItMjkuMzEgMTMuMDQtNTIgMzMuMDUtNjYuMjcgNTcuMzVsLTMuNjggMS41OUMzMS4yMiAxMDguNDggMCAxNTMuODIgMCAyMDYuNDV2Ljg4YTYuNCA2LjQgMCAwIDAgMy42OCA1Ljc2IDYuNSA2LjUgMCAwIDAgMi42OC41OWgxNzMuNDdxLjUgMCAxLS4wOGwuNDUtLjExYy4yLS4wNy40Mi0uMS42Mi0uMThzLjMxLS4xNS40Ny0uMjIuMzctLjE1LjU0LS4yNHEuNDktLjI5LjkyLS42NWw2OS45LTU4Ljk0YTYuMyA2LjMgMCAwIDAgMi4yNi00Ljl2LTE0MnpNMTkyLjggMTg4bC02LjcxIDUuNjVWNjguMjRsNTcuMi00OC4ydjEyNS40ek03OC42IDE1NC43NGg5NC43N3Y0Ni4yMkgyMy43NXptNzkuOTktMTE2LjlhMzI4IDMyOCAwIDAgMSA2OS42Ny0yMS43OWwtNTEuMTMgNDMuMTFhMzI0IDMyNCAwIDAgMC02OS4yMSAxNi4zYzEyLjY1LTE1LjQ1IDI5LjcyLTI4LjI3IDUwLjY3LTM3LjYxbS02Mi44MiA1NS45YTMyOCAzMjggMCAwIDEgNzcuNi0yMS4yOHY2OS41NmgtOTAuNmExMTIuNCAxMTIuNCAwIDAgMSAxMy00OC4yOW0tMTcuNDUgOC4xMmExMjYgMTI2IDAgMCAwLTguNDIgNDMuNTVsLTU2LjQxIDQ3LjZjNC4yNy0zOC42NyAyNy4yNC03MS4wMiA2NC44My05MS4xNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMi41OGEuNi42IDAgMCAwLS40OC0uNThxLS4wOS0uMDItLjE4LS4wMWMtLjMuMDItNC4zOC40MS04Ljk2IDIuNDVhMTMuNCAxMy40IDAgMCAwLTYuMjEgNS4zOGwtLjM0LjE1QzIuOTMgMTIuMTUgMCAxNi40IDAgMjEuMzR2LjA4YzAgLjM0LjI4LjYuNi42aDE2LjI2YS42LjYgMCAwIDAgLjM3LS4xNGw2LjU2LTUuNTNhLjYuNiAwIDAgMCAuMi0uNDZ6bS02LjU1IDE3LjU2VjguMzhsNS4zNi00LjUydjExLjc2Wk03LjM3IDE2LjQ5aDguODh2NC4zM0gyLjIzWm03LjUtMTAuOTZBMzEgMzEgMCAwIDEgMjEuNCAzLjVsLTQuOCA0LjA0YTMwIDMwIDAgMCAwLTYuNDggMS41MyAxMyAxMyAwIDAgMSA0Ljc1LTMuNTNabS01LjkgNS4yNGEzMSAzMSAwIDAgMSA3LjI4LTJ2Ni41M0g3Ljc2YTEwLjUgMTAuNSAwIDAgMSAxLjIyLTQuNTNtLTEuNjQuNzZhMTIgMTIgMCAwIDAtLjc5IDQuMDlsLTUuMjggNC40NmMuNC0zLjYzIDIuNTUtNi42NiA2LjA3LTguNTUiLz48L3N2Zz4K\") center / contain no-repeat";

export type RollbarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rollbar, brand colour #3569F3. */
export function RollbarLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rollbar", style, ...props }: RollbarLogoProps) {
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

export default RollbarLogo;
