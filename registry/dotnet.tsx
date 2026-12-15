// .NET logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPi5ORVQ8L3RpdGxlPjxwYXRoIGZpbGw9IiM1MTJiZDQiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NS42IDE2My42cS0yLjcgMC00LjYtMS45dC0xLjktNC40IDItNC40IDQuNS0xLjkgNC43IDEuOSAyIDQuNC0yIDQuNC00LjcgMS45bTcyLjQtMWgtMTEuOGwtMzEtNDlhMjIgMjIgMCAwIDEtMi0zLjhINzN2LjNsLjEuM3YuOWwuMS43di44bC4xIDF2NDguN0g2M1Y5NmgxMi41bDMwIDQ3LjcuNyAxLjIuNS44LjQuNy4zLjUuMi40LjIuMy4xLjJoLjJ2LS4ybC0uMS0uNHYtLjVsLS4xLS42di0uMmwtLjEtLjdWMTQ0bC0uMS0xLjFWOTZIMTE4em01MC43IDBoLTM2LjVWOTZoMzV2OS40SDE0M3YxOC44aDIyLjN2OS4zSDE0M3YxOS43aDI1Ljd6bTUxLjctNTcuMmgtMTguNnY1Ny4xSDE5MXYtNTcuMWgtMTguNlY5Nmg0OHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPi5ORVQ8L3RpdGxlPjxwYXRoIGZpbGw9IiM2NjQ0ZDkiIGQ9Ik0wIDBoMjU2djI1NkgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NS42IDE2My42cS0yLjcgMC00LjYtMS45dC0xLjktNC40IDItNC40IDQuNS0xLjkgNC43IDEuOSAyIDQuNC0yIDQuNC00LjcgMS45bTcyLjQtMWgtMTEuOGwtMzEtNDlhMjIgMjIgMCAwIDEtMi0zLjhINzN2LjNsLjEuM3YuOWwuMS43di44bC4xIDF2NDguN0g2M1Y5NmgxMi41bDMwIDQ3LjcuNyAxLjIuNS44LjQuNy4zLjUuMi40LjIuMy4xLjJoLjJ2LS4ybC0uMS0uNHYtLjVsLS4xLS42di0uMmwtLjEtLjdWMTQ0bC0uMS0xLjFWOTZIMTE4em01MC43IDBoLTM2LjVWOTZoMzV2OS40SDE0M3YxOC44aDIyLjN2OS4zSDE0M3YxOS43aDI1Ljd6bTUxLjctNTcuMmgtMTguNnY1Ny4xSDE5MXYtNTcuMWgtMTguNlY5Nmg0OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgOC43N2gtMi40Njh2Ny41NjVoLTEuNDI1VjguNzdoLTIuNDYyVjcuNTNIMjR6bS02Ljg1MiA3LjU2NWgtNC44MjFWNy41M2g0LjYzdjEuMjRoLTMuMjA1djIuNDk0aDIuOTUzdjEuMjM0aC0yLjk1M3YyLjYwNGgzLjM5NnptLTYuNzA4IDBIOC44ODJMNC43OCA5Ljg2M2EzIDMgMCAwIDEtLjI1OC0uNTFoLS4wMzZxLjA0OC4yODMuMDQ4IDEuMjF2NS43NzJIMy4xNTdWNy41M2gxLjY1OWwzLjk2NSA2LjMycS4yNS4zOTIuMzIzLjU0aC4wMjRxLS4wNi0uMzUtLjA2LTEuMTg1VjcuNTI5aDEuMzcyem0tOC43MDMtLjY5M2EuODY4LjgyOSAwIDAgMS0uODY5LjgyOS44NjguODI5IDAgMCAxLS44NjgtLjgzLjg2OC44MjkgMCAwIDEgLjg2OC0uODI4Ljg2OC44MjkgMCAwIDEgLjg2OS44MjkiLz48L3N2Zz4K\") center / contain no-repeat";

export type DotnetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** .NET, brand colour #512BD4. */
export function DotnetLogo({ size = 48, variant = "icon", color = "currentColor", alt = ".NET", style, ...props }: DotnetLogoProps) {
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

export default DotnetLogo;
