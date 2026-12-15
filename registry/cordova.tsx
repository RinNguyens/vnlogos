// Cordova logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iIzQ0NCIgZD0iTTIzMi43MyAyNDQuMzZoLTQxLjQ2bDIuOTEtMzQuOWgtMjAuMzZsLTIuOTEgMzQuOUg4NS4wOWwtMi45LTM0LjlINjEuODFsMi45IDM0LjlIMjMuMjhMMCA5My4xIDU4LjE4IDBoMTM5LjY0TDI1NiA5My4wOXpNMTg2LjE4IDQ2LjU0aC0zNy40bDIuNSAxNy40NmgtNDYuNTVsMi41LTE3LjQ1SDY5LjgxTDQ2LjU1IDkzLjA5bDExLjYzIDkzLjFoMTM5LjY0bDExLjYzLTkzLjF6TTE2NS44MiAxNTUuM2MtMy4yMiAwLTUuODItOS43LTUuODItMjEuNjVzMi42LTIxLjY0IDUuODItMjEuNjQgNS44MiA5LjY5IDUuODIgMjEuNjQtMi42IDIxLjY1LTUuODIgMjEuNjVtLTczLjQ2IDEuOGMtMy4yIDAtNS44MS05LjY5LTUuODEtMjEuNjRzMi42LTIxLjY1IDUuODEtMjEuNjUgNS44MiA5LjcgNS44MiAyMS42NS0yLjYgMjEuNjQtNS44MiAyMS42NCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIzMi43MyAyNDQuMzZoLTQxLjQ2bDIuOTEtMzQuOWgtMjAuMzZsLTIuOTEgMzQuOUg4NS4wOWwtMi45LTM0LjlINjEuODFsMi45IDM0LjlIMjMuMjhMMCA5My4xIDU4LjE4IDBoMTM5LjY0TDI1NiA5My4wOXpNMTg2LjE4IDQ2LjU0aC0zNy40bDIuNSAxNy40NmgtNDYuNTVsMi41LTE3LjQ1SDY5LjgxTDQ2LjU1IDkzLjA5bDExLjYzIDkzLjFoMTM5LjY0bDExLjYzLTkzLjF6TTE2NS44MiAxNTUuM2MtMy4yMiAwLTUuODItOS43LTUuODItMjEuNjVzMi42LTIxLjY0IDUuODItMjEuNjQgNS44MiA5LjY5IDUuODIgMjEuNjQtMi42IDIxLjY1LTUuODIgMjEuNjVtLTczLjQ2IDEuOGMtMy4yIDAtNS44MS05LjY5LTUuODEtMjEuNjRzMi42LTIxLjY1IDUuODEtMjEuNjUgNS44MiA5LjcgNS44MiAyMS42NS0yLjYgMjEuNjQtNS44MiAyMS42NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjMyLjczIDI0NC4zNmgtNDEuNDZsMi45MS0zNC45aC0yMC4zNmwtMi45MSAzNC45SDg1LjA5bC0yLjktMzQuOUg2MS44MWwyLjkgMzQuOUgyMy4yOEwwIDkzLjEgNTguMTggMGgxMzkuNjRMMjU2IDkzLjA5ek0xODYuMTggNDYuNTRoLTM3LjRsMi41IDE3LjQ2aC00Ni41NWwyLjUtMTcuNDVINjkuODFMNDYuNTUgOTMuMDlsMTEuNjMgOTMuMWgxMzkuNjRsMTEuNjMtOTMuMXpNMTY1LjgyIDE1NS4zYy0zLjIyIDAtNS44Mi05LjctNS44Mi0yMS42NXMyLjYtMjEuNjQgNS44Mi0yMS42NCA1LjgyIDkuNjkgNS44MiAyMS42NC0yLjYgMjEuNjUtNS44MiAyMS42NW0tNzMuNDYgMS44Yy0zLjIgMC01LjgxLTkuNjktNS44MS0yMS42NHMyLjYtMjEuNjUgNS44MS0yMS42NSA1LjgyIDkuNyA1LjgyIDIxLjY1LTIuNiAyMS42NC01LjgyIDIxLjY0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CordovaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cordova, brand colour #444444. */
export function CordovaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cordova", style, ...props }: CordovaLogoProps) {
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

export default CordovaLogo;
