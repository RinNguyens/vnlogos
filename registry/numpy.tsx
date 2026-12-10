// NumPy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHBhdGggZmlsbD0iIzRkYWJjZiIgZD0ibTE5MS41NDggMTg2LjI5Mi4wNiA2MC41Mi01My43MDUgMjYuOHYtNjAuNDk0ek0yNTYgMTUzLjk0N3Y2MC43MzFsLTQ1LjgwNSAyMi44Ni0uMDMzLTYwLjQ1NHptLTY0LjUzMy00OC42Ni4wNiA1OS44ODUtNTMuNjI1IDI2LjY0N3YtNTkuOTA1ek0yNTYgNzMuMjA1djU5LjUwOWwtNDUuODUxIDIzLjMwOS0uMDQtNjAuMDA1em0tMTI2LjI2Mi03LjA0IDQ3LjkzMyAyNC4xOTUtNDkuNzMxIDI0Ljk3NS00Ny4wMjgtMjMuNjJ6TTYzLjA2NSAzMi41MTFsNDUuNzE4IDIzLjA3Ny00OC45MzggMjUuNTQzLTQ2Ljk1NC0yMy41OHptMTMwLjY5LjM1IDQ5LjI0MyAyNC42OS00NC4wNCAyMi4xMi00OC4wMzItMjQuMjI4ek0xMjguMjMzIDBsNDQuMzMgMjIuMjI1LTQyLjUwNiAyMi42OTQtNDUuNjgtMjMuMDM5eiIvPjxwYXRoIGZpbGw9IiM0ZDc3Y2YiIGQ9Ik0xMTguOTQ0IDEzMS45MTQgODIuNzcgMTEzLjcyOHY3OC42MDZTMzguNTMzIDk4LjIwNyAzNC40MzQgODkuNzUyYy0uNTI4LTEuMDkxLTIuNzAzLTIuMjg4LTMuMjU5LTIuNTc4QzIzLjI0MyA4My4wMDkgMCA3MS4yMzUgMCA3MS4yMzVWMjEwLjExbDMyLjE1NCAxNy4xODh2LTcyLjU5czQzLjc2OCA4NC4xMDUgNDQuMjExIDg1LjAyNGMuNDQzLjkyIDQuODQgOS43ODQgOS41MzMgMTIuODk3IDYuMjUzIDQuMTM5IDMzLjA1MyAyMC4yNTUgMzMuMDUzIDIwLjI1NXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTAuMzE1IDQuODc2LTQuMDEtMi4wMjQtNC40MDEgMi4xOTYgNC4xMTggMi4wNjh6bTEuODM4LjkyOCA0LjIwNSAyLjEyMi00LjM2MyAyLjE5LTQuMTI1LTIuMDd6bTUuNjE1LTIuOTIyIDQuMzIgMi4xNjYtMy44NjMgMS45NC00LjIxMy0yLjEyNXpNMTUuOTEgMS45NSAxMi4wMjEgMCA4LjE3NCAxLjkybDQuMDA3IDIuMDJ6bS0zLjA0IDE2Ljc0NFYyNGw0LjcxMS0yLjM1LS4wMDUtNS4zMXptNC43MDQtNC4yMDYtLjAwNS01LjI1My00LjY5OSAyLjMzNnY1LjI1NHptNS42NTUtLjk4NHY1LjMyN2wtNC4wMTggMi4wMDUtLjAwMi01LjMwM3ptMC0xLjg2M3YtNS4yMmwtNC4wMjUgMi4wMDEuMDAzIDUuMjY0em0tMTIuMDIyLS4wN0w4LjAzMyA5Ljk3NnY2Ljg5NXMtMy44OC04LjI1Ny00LjI0LTguOTk4Yy0uMDQ2LS4wOTYtLjIzNy0uMjAxLS4yODUtLjIyN0EzNTggMzU4IDAgMCAwIC43NzMgNi4yNXYxMi4xOGwyLjgyIDEuNTA4VjEzLjU3czMuODQgNy4zNzggMy44NzggNy40NThjLjA0LjA4LjQyNS44NTguODM3IDEuMTMyLjU0OC4zNjMgMi44OTkgMS43NzYgMi44OTkgMS43NzZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NumpyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NumPy, brand colour #013243. */
export function NumpyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NumPy", style, ...props }: NumpyLogoProps) {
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

export default NumpyLogo;
