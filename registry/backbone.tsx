// Backbone logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxOCI+PHBhdGggZmlsbD0iIzAwMmE0MSIgZD0iTTAgMHYxNzEuOTQ1TDEyNy45ODQgMjQ0Ljl2LTQ5LjU5MmwtODUuNjItNDguODA3di03Ni42Nmw4NS42MiA0OC44MDZWNzIuOTU2eiIvPjxwYXRoIGZpbGw9IiMwMDcxYjUiIGQ9Ik0yNTUuOTY3IDB2MTcxLjk0NUwxMjcuOTg0IDI0NC45di00OS41OTJsODUuNjE5LTQ4LjgwN3YtNzYuNjZsLTg1LjYyIDQ4LjgwNlY3Mi45NTZ6Ii8+PHBhdGggZmlsbD0iIzAwNzFiNSIgZD0iTTAgMzE3LjkzM1YxNDUuOTg4bDEyNy45ODQtNzIuOTU2djQ5LjU5MmwtODUuNjIgNDguODA2djcyLjc2MWw4NS42Mi00OC44MDZ2NDkuNTkyeiIvPjxwYXRoIGZpbGw9IiMwMDJhNDEiIGQ9Ik0yNTUuOTY3IDMxNy45MzNWMTQ1Ljk4OEwxMjcuOTg0IDczLjAzMnY0OS41OTJsODUuNjE5IDQ4LjgwNnY3Mi43NjFsLTg1LjYyLTQ4LjgwNnY0OS41OTJ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxOCI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTAgMHYxNzEuOTQ1TDEyNy45ODQgMjQ0Ljl2LTQ5LjU5MmwtODUuNjItNDguODA3di03Ni42Nmw4NS42MiA0OC44MDZWNzIuOTU2eiIvPjxwYXRoIGZpbGw9IiMwMDcxYjUiIGQ9Ik0yNTUuOTY3IDB2MTcxLjk0NUwxMjcuOTg0IDI0NC45di00OS41OTJsODUuNjE5LTQ4LjgwN3YtNzYuNjZsLTg1LjYyIDQ4LjgwNlY3Mi45NTZ6Ii8+PHBhdGggZmlsbD0iIzAwNzFiNSIgZD0iTTAgMzE3LjkzM1YxNDUuOTg4bDEyNy45ODQtNzIuOTU2djQ5LjU5MmwtODUuNjIgNDguODA2djcyLjc2MWw4NS42Mi00OC44MDZ2NDkuNTkyeiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yNTUuOTY3IDMxNy45MzNWMTQ1Ljk4OEwxMjcuOTg0IDczLjAzMnY0OS41OTJsODUuNjE5IDQ4LjgwNnY3Mi43NjFsLTg1LjYyLTQ4LjgwNnY0OS41OTJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTc4LjgwNUE1LjMgNS4zIDAgMCAxIDkuOTcyIDIuMjlhNS4zIDUuMyAwIDAgMSAyLjAwNiAxLjQ4NyA1LjMgNS4zIDAgMCAxIDIuMDA2LTEuNDg4QTUuMyA1LjMgMCAwIDEgMTEuOTc4LjgwNG0xMC42IDE3LjI3TDE5LjQ1IDE5LjIydi02Ljg3NWMwLS40NTYuMzctLjgyNi44MjUtLjgyNmgxLjQ3OWMuNDU0IDAgLjgyNC4zNy44MjQuODI2em0tNC41NS01LjczdjcuMzk5bC0zLjg2NSAxLjQxNnYtMTRjMC0uMjIuMDg3LS40My4yNDMtLjU4NWEuODIuODIgMCAwIDEgLjU4LS4yNGguMDA4bDIuMjEzLjAxOWEuODI3LjgyNyAwIDAgMSAuODE4LjgyNHY1LjA4NmguMDA0em0zLjcyNy0yLjI0NmgtMS40OGMtLjI5MSAwLS41Ny4wNTUtLjgyNi4xNTdWNy4xNzhjMC0xLjIzLTEtMi4yMzctMi4yMy0yLjI0N2wtMi4yMTMtLjAxN2gtLjAxOWEyLjIzIDIuMjMgMCAwIDAtMS41ODIuNjUxIDIuMjMgMi4yMyAwIDAgMC0uNjY0IDEuNTk1djE2LjAzN0wyNCAxOS4wNjh2LTYuNzI1YTIuMjUgMi4yNSAwIDAgMC0yLjI0Ny0yLjI0Nk05LjgzOSAyMS4xNTlsLTMuODY1LTEuNDE2di03LjM5OGwtLjAwMS0uMDhoLjAwM1Y3LjE3NmMwLS40NS4zNjctLjgyLjgxOC0uODI0bDIuMjE0LS4wMThoLjAwN2EuODIuODIgMCAwIDEgLjU4LjI0LjgyLjgyIDAgMCAxIC4yNDQuNTg1ek00LjU1MSAxOS4yMmwtMy4xMjctMS4xNDZ2LTUuNzNjMC0uNDU2LjM3LS44MjYuODI0LS44MjZoMS40NzljLjQ1NCAwIC44MjQuMzcuODI0LjgyNnpNOS4wMTUgNC45MTNoLS4wMThsLTIuMjE0LjAxOGEyLjI1NCAyLjI1NCAwIDAgMC0yLjIzIDIuMjQ3djMuMDc2YTIuMiAyLjIgMCAwIDAtLjgyNi0uMTU3aC0xLjQ4QTIuMjUgMi4yNSAwIDAgMCAwIDEyLjM0NXY2LjcyNGwxMS4yNjIgNC4xMjdWNy4xNTdhMi4yMyAyLjIzIDAgMCAwLS42NjUtMS41OTQgMi4yMyAyLjIzIDAgMCAwLTEuNTgyLS42NTIiLz48L3N2Zz4K\") center / contain no-repeat";

export type BackboneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Backbone, brand colour #000000. */
export function BackboneLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Backbone", style, ...props }: BackboneLogoProps) {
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

export default BackboneLogo;
