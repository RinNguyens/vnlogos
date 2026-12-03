// Graylog logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPmdyYXlsb2c8L3RpdGxlPjxwYXRoIGZpbGw9IiMwM2MzZmYiIGQ9Ik0xMjggMGM3MC44MDkgMCAxMjggNTcuMTkxIDEyOCAxMjhzLTU3LjE5MSAxMjgtMTI4IDEyOFMwIDE5OC44MDkgMCAxMjggNTcuMTkxIDAgMTI4IDBtMCA0My41NzRBODQuMTUgODQuMTUgMCAwIDAgNDMuNTc0IDEyOCA4NC4xNSA4NC4xNSAwIDAgMCAxMjggMjEyLjQyNiA4NC4xNSA4NC4xNSAwIDAgMCAyMTIuNDI2IDEyOCA4NC4xNSA4NC4xNSAwIDAgMCAxMjggNDMuNTc0bTExLjk4MyAyNy4yMzUgMjMuNDIxIDQ3LjkzMWMuNTQ1IDEuMDkgMS42MzQgMS42MzQgMi4xNzkgMS42MzRoMTkuMDY0YzQuMzU3IDAgOC4xNyAzLjgxMyA4LjE3IDguMTcgMCA0LjM1OC0zLjI2OCA3LjYyNi03LjYyNiA3LjYyNkgxNTUuNzhjLTEuMDkgMC0yLjE3OS0uNTQ0LTIuMTc5LTEuNjM0bC0xMS45ODMtMjQuNTEtMjAuMTUzIDc0LjYyYy0uNTQ1IDIuMTgtMy44MTMgMi43MjQtNC45MDIuNTQ1TDkzLjE0IDEzNy4yNmMtLjU0NC0xLjA5LTEuNjM0LTEuNjM0LTIuMTc4LTEuNjM0SDcwLjgwOWMtNC4zNTggMC04LjE3LTMuODEzLTguMTctOC4xNyAwLTQuMzU4IDMuODEyLTguMTcgOC4xNy04LjE3aDI5LjQxMmMxLjA5IDAgMi4xNzkuNTQ0IDIuMTc5IDEuNjMzbDExLjk4MyAyNC41MSAyMC42OTgtNzQuMDc2Yy41NDUtMi4xNzkgMy44MTMtMi43MjMgNC45MDItLjU0NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi45MyAxMS4zNjlhLjg0Ljg0IDAgMCAxIC43NS40NWguNzA1bDEuMTEyLTIuNjc1YS40OC40OCAwIDAgMSAuMy0uMjc4Yy4yMzUtLjA0Mi40Ny4wODYuNTEzLjMyMWwxLjE3NyA1LjE3NyAxLjE5OC02Ljk3NGEuNDEuNDEgMCAwIDEgLjMyLS4zNDIuNDQuNDQgMCAwIDEgLjUzNS4zMjFsMS4yODQgNS4yNC42NjMtMS45NDZhLjQ1LjQ1IDAgMCAxIC4xNy0uMjM1Yy4xOTMtLjEyOS40NzEtLjA4Ni42LjEwN2wuNTU2Ljc5MWMuMDIxLjE5My4wMjEuMzg1LjAyMS41NzhhOCA4IDAgMCAxLS4wNDMuNzQ4LjUuNSAwIDAgMS0uMjEzLS4xNWwtLjU1Ny0uNzctLjg1NSAyLjU4OWEuNDUuNDUgMCAwIDEtLjU1Ni4yNzguMzkuMzkgMCAwIDEtLjI3OC0uM2wtMS4xNTYtNC42NjMtMS4yMTkgNy4wOGEuNDUuNDUgMCAwIDEtLjQ5Mi4zNjRjLS4xOTItLjAyMS0uMzItLjE3LS4zNjMtLjM2M2wtMS4zMDUtNS45OS0uNzA2IDEuNjlhLjQ0LjQ0IDAgMCAxLS40MDYuMjc4SDcuNjc5YS44Ni44NiAwIDAgMS0uNzQ4LjQyOC44OC44OCAwIDAgMS0uODc3LS44NzdjLjAyLS40Ny40MDYtLjg3Ny44NzctLjg3N3pNMTIgLjM5NmM2Ljk3MyAwIDEyIDUuMzY5IDEyIDExLjYxNSAwIDYuMzUzLTQuNzcgMTEuNTkzLTEyIDExLjU5M1MwIDE4LjM2NCAwIDEyLjAxMUMtLjAyIDUuNzY1IDUuMDA1LjM5NiAxMiAuMzk2TTQuMDY0IDEyLjAxYzAgNC4yNTYgMy42NTggOCA3LjkxNSA4czcuOTE0LTMuNzQ0IDcuOTE0LThjMC00LjYtMy42NTgtOC4wNDMtNy45MTQtOC4wNDMtNC4yMzYgMC03LjkxNSAzLjQ0NC03LjkxNSA4LjA0MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GraylogLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Graylog, brand colour #FF3633. */
export function GraylogLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Graylog", style, ...props }: GraylogLogoProps) {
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

export default GraylogLogo;
