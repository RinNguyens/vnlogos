// Cartesia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPkNhcnRlc2lhPC90aXRsZT48cGF0aCBmaWxsPSIjMzA5ZDRiIiBkPSJNMjU2IDgxLjA1M3Y2NC4wMmgtMzIuMTkybC00LjIyNC01Ljc2Mi0xMC4xMjgtMTMuODE0LTYuODk2LTkuNDA2LTExLjc5LTE2LjA3NyAzLjU2NyAxNi4wNzcgNS4xNTEgMjMuMjIgMS4yNzcgNS43NjMgMy44NzYgMTcuNDU2IDQuODE1IDIxLjcyLjMzMyAxLjUgNS4xNDggMjMuMjE2IDUuMTUzIDIzLjIyaC03Mi42OTVsLTUuMTUyLTIzLjIyLTIuNjA4LTExLjc2MS0yLjU0LTExLjQ1NS01LjE1My0yMy4yMi0zLjg3Mi0xNy40NTYtMy44NzIgMTcuNDU2LTUuMTUyIDIzLjIyLTIuNjgxIDEyLjA5LTIuNDY3IDExLjEyNi01LjE1MiAyMy4yMkgzNS45MWw1LjE1Mi0yMy4yMiA1LjAwOC0yMi41ODh2LS4wMDNsLjQ3NC0uMzQzLjM4Ny0uMjgyIDIyLjg4Ny0xNi43MDQgOC45My02LjUxNiAxNC4zNDMtMTAuNDY3IDkuNTc4LTYuOTlIMHYtNjQuMDJoNjkuNDM0bC4zODQtMS43MjQgMi4xNDctOS42NzMgNS4xNDktMjMuMjIgNS4xNTItMjMuMjJMODcuNDE0IDBoODEuMTdsNS4xNSAyMy4yMTYgMS4wNzggNC44Ni0xMS45MDQgOC42ODYtMTMuMjU3IDkuNjc0LTEwLjAxNiA3LjMxLTIxLjc5OCAxNS45MS0xLjQ3MiAxLjA3Mi0xNC4xNDcgMTAuMzI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPkNhcnRlc2lhPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTYgODEuMDUzdjY0LjAyaC0zMi4xOTJsLTQuMjI0LTUuNzYyLTEwLjEyOC0xMy44MTQtNi44OTYtOS40MDYtMTEuNzktMTYuMDc3IDMuNTY3IDE2LjA3NyA1LjE1MSAyMy4yMiAxLjI3NyA1Ljc2MyAzLjg3NiAxNy40NTYgNC44MTUgMjEuNzIuMzMzIDEuNSA1LjE0OCAyMy4yMTYgNS4xNTMgMjMuMjJoLTcyLjY5NWwtNS4xNTItMjMuMjItMi42MDgtMTEuNzYxLTIuNTQtMTEuNDU1LTUuMTUzLTIzLjIyLTMuODcyLTE3LjQ1Ni0zLjg3MiAxNy40NTYtNS4xNTIgMjMuMjItMi42ODEgMTIuMDktMi40NjcgMTEuMTI2LTUuMTUyIDIzLjIySDM1LjkxbDUuMTUyLTIzLjIyIDUuMDA4LTIyLjU4OHYtLjAwM2wuNDc0LS4zNDMuMzg3LS4yODIgMjIuODg3LTE2LjcwNCA4LjkzLTYuNTE2IDE0LjM0My0xMC40NjcgOS41NzgtNi45OUgwdi02NC4wMmg2OS40MzRsLjM4NC0xLjcyNCAyLjE0Ny05LjY3MyA1LjE0OS0yMy4yMiA1LjE1Mi0yMy4yMkw4Ny40MTQgMGg4MS4xN2w1LjE1IDIzLjIxNiAxLjA3OCA0Ljg2LTExLjkwNCA4LjY4Ni0xMy4yNTcgOS42NzQtMTAuMDE2IDcuMzEtMjEuNzk4IDE1LjkxLTEuNDcyIDEuMDcyLTE0LjE0NyAxMC4zMjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CartesiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cartesia, brand colour #309D4B. */
export function CartesiaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cartesia", style, ...props }: CartesiaLogoProps) {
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

export default CartesiaLogo;
