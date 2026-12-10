// Codeception logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MCI+PHRpdGxlPkNvZGVjZXB0aW9uPC90aXRsZT48cGF0aCBmaWxsPSIjMjM2YmZkIiBkPSJNMTEyLjUzMiA5Mi4zOCA3MS4xNyA2Mi4xODZsMzkgNjUuMTA2TDI1NiA2Ljk4NnptLTE3Ljc0NCA3OS44NDNjLTQyLjk1MiAwLTc3Ljc3LTM0Ljc1MS03Ny43Ny03Ny42MiAwLTQyLjg2NyAzNC44MTgtNzcuNjIgNzcuNzctNzcuNjIgMTkuMDIgMCAzNi40MzYgNi44MjUgNDkuOTQ5IDE4LjE0bDEwLjkwMS0xMi45ODNDMTM5LjE2MSA4LjMzNSAxMTcuOTM2IDAgOTQuNzg4IDAgNDIuNTIxIDAgMCA0Mi40NCAwIDk0LjYwNHM0Mi41MjEgOTQuNjA0IDk0Ljc4OCA5NC42MDRjMjcuMTA1IDAgNTEuNTcyLTExLjQzMSA2OC44NjQtMjkuNjk3bC0xMi4zMzctMTEuNjI4Yy0xNC4xNzggMTQuOTc4LTM0LjI1MSAyNC4zNC01Ni41MjcgMjQuMzRtMC0yMi40OThjLTMwLjUwMiAwLTU1LjIyOC0yNC42NzgtNTUuMjI4LTU1LjEyMXMyNC43MjYtNTUuMTIxIDU1LjIyOC01NS4xMjFjMTMuNTA2IDAgMjUuODY3IDQuODU0IDM1LjQ2MyAxMi44OWw4LjE4NS05Ljc0OGMtMTEuODItOS45MDItMjcuMDQ1LTE1Ljg4LTQzLjY0OC0xNS44OC0zNy40OSAwLTY3Ljk5MiAzMC40NC02Ny45OTIgNjcuODU5IDAgMzcuNDE3IDMwLjUwMSA2Ny44NTkgNjcuOTkyIDY3Ljg1OSAxOS40NDIgMCAzNi45OTItOC4yIDQ5LjM5Ni0yMS4zMDJsLTkuMjgyLTguNzQ3Yy0xMC4wNjcgMTAuNjM2LTI0LjI5NSAxNy4zMS00MC4xMTQgMTcuMzEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MCI+PHRpdGxlPkNvZGVjZXB0aW9uPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMTIuNTMyIDkyLjM4IDcxLjE3IDYyLjE4NmwzOSA2NS4xMDZMMjU2IDYuOTg2em0tMTcuNzQ0IDc5Ljg0M2MtNDIuOTUyIDAtNzcuNzctMzQuNzUxLTc3Ljc3LTc3LjYyIDAtNDIuODY3IDM0LjgxOC03Ny42MiA3Ny43Ny03Ny42MiAxOS4wMiAwIDM2LjQzNiA2LjgyNSA0OS45NDkgMTguMTRsMTAuOTAxLTEyLjk4M0MxMzkuMTYxIDguMzM1IDExNy45MzYgMCA5NC43ODggMCA0Mi41MjEgMCAwIDQyLjQ0IDAgOTQuNjA0czQyLjUyMSA5NC42MDQgOTQuNzg4IDk0LjYwNGMyNy4xMDUgMCA1MS41NzItMTEuNDMxIDY4Ljg2NC0yOS42OTdsLTEyLjMzNy0xMS42MjhjLTE0LjE3OCAxNC45NzgtMzQuMjUxIDI0LjM0LTU2LjUyNyAyNC4zNG0wLTIyLjQ5OGMtMzAuNTAyIDAtNTUuMjI4LTI0LjY3OC01NS4yMjgtNTUuMTIxczI0LjcyNi01NS4xMjEgNTUuMjI4LTU1LjEyMWMxMy41MDYgMCAyNS44NjcgNC44NTQgMzUuNDYzIDEyLjg5bDguMTg1LTkuNzQ4Yy0xMS44Mi05LjkwMi0yNy4wNDUtMTUuODgtNDMuNjQ4LTE1Ljg4LTM3LjQ5IDAtNjcuOTkyIDMwLjQ0LTY3Ljk5MiA2Ny44NTkgMCAzNy40MTcgMzAuNTAxIDY3Ljg1OSA2Ny45OTIgNjcuODU5IDE5LjQ0MiAwIDM2Ljk5Mi04LjIgNDkuMzk2LTIxLjMwMmwtOS4yODItOC43NDdjLTEwLjA2NyAxMC42MzYtMjQuMjk1IDE3LjMxLTQwLjExNCAxNy4zMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodeceptionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Codeception, brand colour #236BFD. */
export function CodeceptionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Codeception", style, ...props }: CodeceptionLogoProps) {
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

export default CodeceptionLogo;
