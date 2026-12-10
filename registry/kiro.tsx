// Kiro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMiI+PHRpdGxlPktpcm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00OS4zNzUgMjQxLjE3N2MtMzIuMTg2IDcxLjMzIDM2LjM1IDg5LjIxNSA4Ni45IDQ3LjQ3MSAxNC44NTQgNDYuODEzIDcwLjYwOSAxMS44OTQgOTAuNjAzLTI0LjM3IDQ0LjA3LTc5LjkyOCAyNi4yNzMtMTYxLjQ2NiAyMS43MDUtMTc4LjI4NS0zMS4zMjgtMTE0LjY5OC0xODcuOTEtMTE0LjgxMi0yMTQuODYuNTg1LTYuMjk0IDIwLjE5NC02LjQwNCA0My4xNjItOS45NjkgNjcuMDA5LTEuNzk3IDEyLjAyNS0zLjA2NCAxOS43LTcuNzE3IDMyLjM0OC0yLjY3NiA3LjI3Mi02LjM1NyAxMy43My0xMi4xNCAyNC42MTItOC45ODIgMTYuOTA0LTUuMTkyIDQ5LjUzIDQxLjEwMyAzMi42MXYuMDEyeiIvPjxwYXRoIGQ9Ik0xNDIuMzkzIDEzNS42MzRjLTEyLjg1MyAwLTE0Ljc3Mi0xNS4zNTktMTQuNzcyLTI0LjUxNSAwLTguMjY0IDEuNDgtMTQuODMgNC4yODYtMTguOTkzIDIuNDY3LTMuNjYzIDUuOTk2LTUuNTIgMTAuNDg2LTUuNTJzOC4zNDIgMS44ODcgMTEuMDYgNS42MWMzLjA5NSA0LjI0MyA0LjczIDEwLjc3OCA0LjczIDE4LjkwMyAwIDE1LjM1Mi01LjkwMiAyNC41MTUtMTUuNzg4IDI0LjUxNXptNTIuODc1IDBjLTEyLjg1NCAwLTE0Ljc3NC0xNS4zNTktMTQuNzc0LTI0LjUxNSAwLTguMjY0IDEuNDgyLTE0LjgzIDQuMjg3LTE4Ljk5MyAyLjQ2Ny0zLjY2MyA1Ljk5Ni01LjUyIDEwLjQ4Ny01LjUyczguMzQgMS44ODcgMTEuMDU4IDUuNjFjMy4wOTYgNC4yNDMgNC43MzMgMTAuNzc4IDQuNzMzIDE4LjkwMyAwIDE1LjM1Mi01LjkwMyAyNC41MTUtMTUuNzkgMjQuNTE1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMiI+PHRpdGxlPktpcm88L3RpdGxlPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik00OS4zNzUgMjQxLjE3N2MtMzIuMTg2IDcxLjMzIDM2LjM1IDg5LjIxNSA4Ni45IDQ3LjQ3MSAxNC44NTQgNDYuODEzIDcwLjYwOSAxMS44OTQgOTAuNjAzLTI0LjM3IDQ0LjA3LTc5LjkyOCAyNi4yNzMtMTYxLjQ2NiAyMS43MDUtMTc4LjI4NS0zMS4zMjgtMTE0LjY5OC0xODcuOTEtMTE0LjgxMi0yMTQuODYuNTg1LTYuMjk0IDIwLjE5NC02LjQwNCA0My4xNjItOS45NjkgNjcuMDA5LTEuNzk3IDEyLjAyNS0zLjA2NCAxOS43LTcuNzE3IDMyLjM0OC0yLjY3NiA3LjI3Mi02LjM1NyAxMy43My0xMi4xNCAyNC42MTItOC45ODIgMTYuOTA0LTUuMTkyIDQ5LjUzIDQxLjEwMyAzMi42MXYuMDEyeiIvPjxwYXRoIGQ9Ik0xNDIuMzkzIDEzNS42MzRjLTEyLjg1MyAwLTE0Ljc3Mi0xNS4zNTktMTQuNzcyLTI0LjUxNSAwLTguMjY0IDEuNDgtMTQuODMgNC4yODYtMTguOTkzIDIuNDY3LTMuNjYzIDUuOTk2LTUuNTIgMTAuNDg2LTUuNTJzOC4zNDIgMS44ODcgMTEuMDYgNS42MWMzLjA5NSA0LjI0MyA0LjczIDEwLjc3OCA0LjczIDE4LjkwMyAwIDE1LjM1Mi01LjkwMiAyNC41MTUtMTUuNzg4IDI0LjUxNXptNTIuODc1IDBjLTEyLjg1NCAwLTE0Ljc3NC0xNS4zNTktMTQuNzc0LTI0LjUxNSAwLTguMjY0IDEuNDgyLTE0LjgzIDQuMjg3LTE4Ljk5MyAyLjQ2Ny0zLjY2MyA1Ljk5Ni01LjUyIDEwLjQ4Ny01LjUyczguMzQgMS44ODcgMTEuMDU4IDUuNjFjMy4wOTYgNC4yNDMgNC43MzMgMTAuNzc4IDQuNzMzIDE4LjkwMyAwIDE1LjM1Mi01LjkwMyAyNC41MTUtMTUuNzkgMjQuNTE1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzEyIj48ZGVmcz48bWFzayBpZD0ia2lyby1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIzMTIiPjxnIGZpbGw9IiMwMDAiPjx0aXRsZT5LaXJvPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDkuMzc1IDI0MS4xNzdjLTMyLjE4NiA3MS4zMyAzNi4zNSA4OS4yMTUgODYuOSA0Ny40NzEgMTQuODU0IDQ2LjgxMyA3MC42MDkgMTEuODk0IDkwLjYwMy0yNC4zNyA0NC4wNy03OS45MjggMjYuMjczLTE2MS40NjYgMjEuNzA1LTE3OC4yODUtMzEuMzI4LTExNC42OTgtMTg3LjkxLTExNC44MTItMjE0Ljg2LjU4NS02LjI5NCAyMC4xOTQtNi40MDQgNDMuMTYyLTkuOTY5IDY3LjAwOS0xLjc5NyAxMi4wMjUtMy4wNjQgMTkuNy03LjcxNyAzMi4zNDgtMi42NzYgNy4yNzItNi4zNTcgMTMuNzMtMTIuMTQgMjQuNjEyLTguOTgyIDE2LjkwNC01LjE5MiA0OS41MyA0MS4xMDMgMzIuNjF2LjAxMnoiLz48cGF0aCBkPSJNMTQyLjM5MyAxMzUuNjM0Yy0xMi44NTMgMC0xNC43NzItMTUuMzU5LTE0Ljc3Mi0yNC41MTUgMC04LjI2NCAxLjQ4LTE0LjgzIDQuMjg2LTE4Ljk5MyAyLjQ2Ny0zLjY2MyA1Ljk5Ni01LjUyIDEwLjQ4Ni01LjUyczguMzQyIDEuODg3IDExLjA2IDUuNjFjMy4wOTUgNC4yNDMgNC43MyAxMC43NzggNC43MyAxOC45MDMgMCAxNS4zNTItNS45MDIgMjQuNTE1LTE1Ljc4OCAyNC41MTV6bTUyLjg3NSAwYy0xMi44NTQgMC0xNC43NzQtMTUuMzU5LTE0Ljc3NC0yNC41MTUgMC04LjI2NCAxLjQ4Mi0xNC44MyA0LjI4Ny0xOC45OTMgMi40NjctMy42NjMgNS45OTYtNS41MiAxMC40ODctNS41MnM4LjM0IDEuODg3IDExLjA1OCA1LjYxYzMuMDk2IDQuMjQzIDQuNzMzIDEwLjc3OCA0LjczMyAxOC45MDMgMCAxNS4zNTItNS45MDMgMjQuNTE1LTE1Ljc5IDI0LjUxNXoiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjMxMiIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI2tpcm8tbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KiroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kiro. */
export function KiroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kiro", style, ...props }: KiroLogoProps) {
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

export default KiroLogo;
