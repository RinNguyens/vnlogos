// Discord logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5OSI+PHBhdGggZmlsbD0iIzU4NjVmMiIgZD0iTTIxNi44NiAxNi42QTIwOSAyMDkgMCAwIDAgMTY0LjA0IDBhMTU1IDE1NSAwIDAgMC02Ljc2IDE0LjA1cS0yOS41NC00LjQ1LTU4LjU0IDBDOTYuOTEgOS42NSA5NC4yIDQuMSA5MS45IDBhMjA4IDIwOCAwIDAgMC01Mi44NiAxNi42NEM1LjYyIDY3LjE0LTMuNDQgMTE2LjQgMS4xIDE2NC45NmMyMi4xNyAxNi41NSA0My42NSAyNi42IDY0Ljc3IDMzLjE5YTE2MSAxNjEgMCAwIDAgMTMuODgtMjIuODUgMTM2IDEzNiAwIDAgMS0yMS44NS0xMC42MyAxMDkgMTA5IDAgMCAwIDUuMzUtNC4yNGM0Mi4xMyAxOS43IDg3LjkgMTkuNyAxMjkuNTEgMGExMzIgMTMyIDAgMCAwIDUuMzYgNC4yNCAxMzYgMTM2IDAgMCAxLTIxLjg5IDEwLjY1IDE2MSAxNjEgMCAwIDAgMTMuODggMjIuODVjMjEuMTQtNi41OCA0Mi42NC0xNi42NCA2NC44MS0zMy4yMSA1LjMyLTU2LjMtOS4wOC0xMDUuMS0zOC4wNS0xNDguMzZNODUuNDcgMTM1LjFjLTEyLjY0IDAtMjMuMDEtMTEuODEtMjMuMDEtMjYuMThzMTAuMTUtMjYuMiAyMy4wMS0yNi4yIDIzLjI0IDExLjggMjMuMDIgMjYuMmMuMDIgMTQuMzctMTAuMTUgMjYuMTctMjMuMDIgMjYuMTdtODUuMDYgMGMtMTIuNjUgMC0yMy4wMi0xMS44LTIzLjAyLTI2LjE4czEwLjE1LTI2LjIgMjMuMDEtMjYuMiAyMy4yNCAxMS44IDIzLjAyIDI2LjJjMCAxNC4zOC0xMC4xNSAyNi4xOC0yMy4wMiAyNi4xOCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAxMjYuNjQgOTYiPjxwYXRoIGQ9Ik04MS4xNSAwYTc0IDc0IDAgMCAwLTMuMzYgNi44IDk4IDk4IDAgMCAwLTI5IDBBNjggNjggMCAwIDAgNDUuNDUgMCAxMDYgMTA2IDAgMCAwIDE5LjMgOC4wNkMyLjc4IDMyLjUzLTEuNyA1Ni4zNy41MyA3OS44OWM5LjY3IDcuMTQgMjAuNSAxMi42IDMyLjA1IDE2LjA4IDIuNi0zLjQ4IDQuOS03LjIgNi44Ny0xMS4wNmE3MCA3MCAwIDAgMS0xMC44LTUuMTVxMS4zNS0xIDIuNjQtMmE3NS4zIDc1LjMgMCAwIDAgNjQuMDggMHExLjI5IDEuMDggMi42NSAyYTY5IDY5IDAgMCAxLTEwLjgzIDUuMThBNzcgNzcgMCAwIDAgOTQuMDYgOTZhMTA1IDEwNSAwIDAgMCAzMi4wNS0xNi4wNmMyLjYyLTI3LjI4LTQuNS01MC45Mi0xOC44Mi03MS44NkExMDQgMTA0IDAgMCAwIDgxLjE4LjA1ek00Mi4yOCA2NS40MWMtNi4yNCAwLTExLjQyLTUuNjUtMTEuNDItMTIuNjVzNC45OC0xMi42OCAxMS40LTEyLjY4IDExLjUxIDUuNzEgMTEuNDEgMTIuNjgtNS4wMyAxMi42NS0xMS4zOSAxMi42NW00Mi4wOCAwYy02LjI3IDAtMTEuNC01LjY1LTExLjQtMTIuNjVzNC45OC0xMi42OCAxMS40LTEyLjY4IDExLjQ5IDUuNzEgMTEuMzkgMTIuNjgtNS4wMyAxMi42NS0xMS40IDEyLjY1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMzIgNC4zN2EyMCAyMCAwIDAgMC00Ljg5LTEuNTFsLS4wOC4wM2MtLjIuMzgtLjQ0Ljg3LS42IDEuMjVhMTggMTggMCAwIDAtNS41IDAgMTMgMTMgMCAwIDAtLjYtMS4yNS4xLjEgMCAwIDAtLjA5LS4wMyAyMCAyMCAwIDAgMC00Ljg4IDEuNTFsLS4wNC4wM0EyMC4zIDIwLjMgMCAwIDAgLjEgMTguMDZsLjAzLjA1YTIwIDIwIDAgMCAwIDYgMy4wM2wuMDgtLjAyYTE0IDE0IDAgMCAwIDEuMjItMiAuMS4xIDAgMCAwLS4wNC0uMSAxMyAxMyAwIDAgMS0xLjg3LS45LjEuMSAwIDAgMSAwLS4xMmwuMzYtLjNoLjA4YTE0LjIgMTQuMiAwIDAgMCAxMi4wNiAwaC4wOGwuMzcuM2EuMS4xIDAgMCAxIDAgLjEyIDEyIDEyIDAgMCAxLTEuODcuOS4xLjEgMCAwIDAtLjA1LjFxLjU1IDEuMDQgMS4yMyAybC4wOC4wMmEyMCAyMCAwIDAgMCA2LTMuMDNsLjA0LS4wNWMuNS01LjE4LS44NC05LjY4LTMuNTUtMTMuNjZ6TTguMDIgMTUuMzNjLTEuMTggMC0yLjE2LTEuMDktMi4xNi0yLjQycy45Ni0yLjQyIDIuMTYtMi40MiAyLjE4IDEuMSAyLjE2IDIuNDJjMCAxLjMzLS45NiAyLjQyLTIuMTYgMi40Mm03Ljk4IDBjLTEuMTkgMC0yLjE2LTEuMDktMi4xNi0yLjQycy45NS0yLjQyIDIuMTUtMi40MmMxLjIxIDAgMi4xOCAxLjEgMi4xNiAyLjQyIDAgMS4zMy0uOTQgMi40Mi0yLjE1IDIuNDIiLz48L3N2Zz4K\") center / contain no-repeat";

export type DiscordLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Discord, brand colour #5865F2. */
export function DiscordLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Discord", style, ...props }: DiscordLogoProps) {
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

export default DiscordLogo;
