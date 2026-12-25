// Phantom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0xLjIgMjkuOSA1MTUuMiA0NTEuMSI+PHRpdGxlPlBoYW50b208L3RpdGxlPjxwYXRoIGZpbGw9IiNhYjlmZjIiIGQ9Ik05IDQwMi4zQzkgNDU4LjEgMzcuNyA0NzEgNjcuNiA0NzFjNjMuMSAwIDExMC42LTU3LjQgMTM5LTEwMi44cS01LjMgMTUtNS40IDI5LjdjMCAyNi41IDE0LjUgNDUuNCA0My4yIDQ1LjQgMzkuNSAwIDgxLjYtMzYuMiAxMDMuNC03NS4xYTYwIDYwIDAgMCAwLTIuMyAxNS42YzAgMTguNSAxMCAzMC4yIDMwLjMgMzAuMkM0MzkuNyA0MTQgNTA0IDI5NS41IDUwNCAxOTEuOCA1MDQgMTExLjEgNDY1IDQwIDM2NyA0MCAxOTQuNiA0MCA5IDI2MC4xIDkgNDAyLjNNMzA3LjYgMTgzYzAtMjAgMTAuNy0zNC4xIDI2LjQtMzQuMSAxNS4zIDAgMjYgMTQgMjYgMzQuMSAwIDIwLTEwLjcgMzQuNS0yNiAzNC41LTE1LjcgMC0yNi40LTE0LjQtMjYuNC0zNC41bTgyIDBjMC0yMCAxMC43LTM0LjEgMjYuMy0zNC4xIDE1LjQgMCAyNiAxNCAyNiAzNC4xIDAgMjAtMTAuNiAzNC41LTI2IDM0LjUtMTUuNiAwLTI2LjQtMTQuNC0yNi40LTM0LjUiLz48L3N2Zz4K";

export type PhantomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Phantom, brand colour #AB9FF2. */
export function PhantomLogo({ size = 48, alt = "Phantom", style, ...props }: PhantomLogoProps) {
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

export default PhantomLogo;
