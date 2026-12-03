// NATS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjY2Ij48dGl0bGU+TmF0czwvdGl0bGU+PHBhdGggZmlsbD0iIzM0YTU3NCIgZD0iTTEyOCAwaDEyOHYxMDMuNzY4SDEyOHoiLz48cGF0aCBmaWxsPSIjMjdhYWUxIiBkPSJNMCAwaDEyOHYxMDMuNzY4SDB6Ii8+PHBhdGggZmlsbD0iIzhkYzYzZiIgZD0iTTI1NiAxMDMuODYzdjEwMy43NjloLTg0LjE5M3Y1Ny4zOTVsLTYyLjYyMi01Ny4yMDUgMTguODE1LS43NlYxMDMuODYzeiIvPjxwYXRoIGZpbGw9IiMzNzVjOTMiIGQ9Ik0xMjggMTAzLjg2M3YxMjAuNjc4bC0xOC44MTUtMTYuNzJIMFYxMDMuODY0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODEuMDI0IDEzNC4xNzdWNDguMjczaDMwLjU5OVYxNTkuMzZIMTY1LjI1bC05My42LTg3LjQyNHY4Ny41MTlINDAuOTU2VjQ4LjI3NGg0Ny45ODh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjY2Ij48dGl0bGU+TmF0czwvdGl0bGU+PHBhdGggZmlsbD0iIzM0YTU3NCIgZD0iTTEyOCAwaDEyOHYxMDMuNzY4SDEyOHoiLz48cGF0aCBmaWxsPSIjMjdhYWUxIiBkPSJNMCAwaDEyOHYxMDMuNzY4SDB6Ii8+PHBhdGggZmlsbD0iIzhkYzYzZiIgZD0iTTI1NiAxMDMuODYzdjEwMy43NjloLTg0LjE5M3Y1Ny4zOTVsLTYyLjYyMi01Ny4yMDUgMTguODE1LS43NlYxMDMuODYzeiIvPjxwYXRoIGZpbGw9IiMzYjYzOWUiIGQ9Ik0xMjggMTAzLjg2M3YxMjAuNjc4bC0xOC44MTUtMTYuNzJIMFYxMDMuODY0eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODEuMDI0IDEzNC4xNzdWNDguMjczaDMwLjU5OVYxNTkuMzZIMTY1LjI1bC05My42LTg3LjQyNHY4Ny41MTlINDAuOTU2VjQ4LjI3NGg0Ny45ODh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjY2Ij48dGl0bGU+TmF0czwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4IDBoMTI4djEwMy43NjhIMTI4eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgxMjh2MTAzLjc2OEgweiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1NiAxMDMuODYzdjEwMy43NjloLTg0LjE5M3Y1Ny4zOTVsLTYyLjYyMi01Ny4yMDUgMTguODE1LS43NlYxMDMuODYzeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEyOCAxMDMuODYzdjEyMC42NzhsLTE4LjgxNS0xNi43MkgwVjEwMy44NjR6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTgxLjAyNCAxMzQuMTc3VjQ4LjI3M2gzMC41OTlWMTU5LjM2SDE2NS4yNWwtOTMuNi04Ny40MjR2ODcuNTE5SDQwLjk1NlY0OC4yNzRoNDcuOTg4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NatsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NATS, brand colour #34A574. */
export function NatsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NATS", style, ...props }: NatsLogoProps) {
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

export default NatsLogo;
