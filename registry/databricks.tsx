// Databricks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPmRhdGFicmlja3M8L3RpdGxlPjxwYXRoIGZpbGw9IiNlZTNkMmMiIGQ9Im0yNDIuMjg0IDExMy42My0xMTQuMTU4IDY0LjI2Ny0xMjIuMjQtNjguNjcyTDAgMTEyLjM5OXY0OS44NjRsMTI4LjEyNiA3MS44MzRMMjQyLjI3IDE3MC4wOHYyNi4zODdsLTExNC4xNDUgNjQuMjgxLTEyMi4yNC02OC42NzJMMCAxOTUuMjV2OC41NDVsMTI4LjEyNiA3MS44NDZMMjU2IDIwMy43OTV2LTQ5Ljg1MWwtNS44ODYtMy4xNzQtMTIxLjk4OCA2OC40Mi0xMTQuNDEtNjQuMDE2di0yNi40bDExNC40MSA2NC4wMTZMMjU2IDEyMC45N1Y3MS44MmwtNi4zNzUtMy42NjQtMTIxLjUgNjguMTgzTDE5LjYwMyA3NS43MzVsMTA4LjUyNC02MC44NDIgODkuMTYgNTAuMDkgNy44NDMtNC4zOTJ2LTYuMTFMMTI4LjEyNiAwIDAgNzEuODMzdjcuODNsMTI4LjEyNiA3MS44NDdMMjQyLjI3IDg3LjIzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjk1IDE0LjE4NCAxMiAyMC40MDNsOS45MTktNS41NXYyLjIxTDEyIDIyLjY2MmwtMTAuNDg0LTUuOTYtLjU2NS4zMDh2Ljc3TDEyIDI0bDExLjA1LTYuMjE4di00LjMxN2wtLjUxNS0uMzA5TDEyIDE5LjExOGwtOS44NjctNS42NTN2LTIuMjFMMTIgMTYuODA1bDExLjA1LTYuMjE4VjYuMzJsLS41MTUtLjMwOEwxMiAxMS45NzQgMi42NDcgNi42ODEgMTIgMS4zODhsNy43NiA0LjM2OC42NjgtLjQxMXYtLjU2NkwxMiAwIC45NSA2LjI3di43MkwxMiAxMy4yMDdsOS45MTktNS41NXYyLjI2TDEyIDE1LjUyIDEuNTE2IDkuNTZsLS41NjUuMzA4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DatabricksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Databricks, brand colour #FF3621. */
export function DatabricksLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Databricks", style, ...props }: DatabricksLogoProps) {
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

export default DatabricksLogo;
