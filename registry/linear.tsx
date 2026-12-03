// Linear logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbmVhcjwvdGl0bGU+PHBhdGggZmlsbD0iIzIyMjMyNiIgZD0ibTguMTc0IDEwMi42MTMgMTQ1LjIxMyAxNDUuMjEzYzIuMTIgMi4xMiAxLjA5NyA1LjcyLTEuODUgNi4yN2ExMjggMTI4IDAgMCAxLTE1LjAyIDEuODk2IDMuNzggMy43OCAwIDAgMS0yLjkyLTEuMTA5TDEuMTE3IDEyMi40MDNhMy43OCAzLjc4IDAgMCAxLTEuMTA5LTIuOTJjLjM0LTUuMDk1Ljk3OC0xMC4xMDcgMS44OTYtMTUuMDIuNTUtMi45NDcgNC4xNS0zLjk3IDYuMjctMS44NW0tNC4wOTIgNTguNzk2Yy0uOTctMy42MTQgMy4zLTUuODk0IDUuOTQ2LTMuMjQ4bDg3LjgxIDg3LjgxMWMyLjY0NyAyLjY0Ni4zNjcgNi45MTUtMy4yNDcgNS45NDYtNDQuMDMtMTEuODA1LTc4LjcwNC00Ni40NzgtOTAuNTEtOTAuNTA5bTEyLjcyNy05Ny4yNDVjMS4yMzMtMi4xMzUgNC4xNDctMi40NjMgNS44OS0uNzE5TDE5Mi41NTYgMjMzLjNjMS43NDQgMS43NDQgMS40MTcgNC42NTgtLjcyIDUuODkxYTEyOCAxMjggMCAwIDEtMTEuMSA1LjcwNWMtMS40My42NS0zLjExLjMyMi00LjIyLS43OUwxMS44OTMgNzkuNDg3Yy0xLjExMS0xLjExMi0xLjQzOS0yLjc5LS43OS00LjIyMWExMjggMTI4IDAgMCAxIDUuNzA2LTExLjFNMTI3Ljg2IDBDMTk4LjYzIDAgMjU2IDU3LjM3IDI1NiAxMjguMTRjMCAzNy41Ny0xNi4xNjggNzEuMzYyLTQxLjkyNiA5NC44LTEuNDg3IDEuMzU0LTMuNzY4IDEuMjY0LTUuMTktLjE1N0wzMy4yMTcgNDcuMTE2Yy0xLjQyMS0xLjQyMi0xLjUxLTMuNzAzLS4xNTgtNS4xOUM1Ni40OTggMTYuMTY4IDkwLjI5MSAwIDEyNy44NiAwIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpbmVhcjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTguMTc0IDEwMi42MTMgMTQ1LjIxMyAxNDUuMjEzYzIuMTIgMi4xMiAxLjA5NyA1LjcyLTEuODUgNi4yN2ExMjggMTI4IDAgMCAxLTE1LjAyIDEuODk2IDMuNzggMy43OCAwIDAgMS0yLjkyLTEuMTA5TDEuMTE3IDEyMi40MDNhMy43OCAzLjc4IDAgMCAxLTEuMTA5LTIuOTJjLjM0LTUuMDk1Ljk3OC0xMC4xMDcgMS44OTYtMTUuMDIuNTUtMi45NDcgNC4xNS0zLjk3IDYuMjctMS44NW0tNC4wOTIgNTguNzk2Yy0uOTctMy42MTQgMy4zLTUuODk0IDUuOTQ2LTMuMjQ4bDg3LjgxIDg3LjgxMWMyLjY0NyAyLjY0Ni4zNjcgNi45MTUtMy4yNDcgNS45NDYtNDQuMDMtMTEuODA1LTc4LjcwNC00Ni40NzgtOTAuNTEtOTAuNTA5bTEyLjcyNy05Ny4yNDVjMS4yMzMtMi4xMzUgNC4xNDctMi40NjMgNS44OS0uNzE5TDE5Mi41NTYgMjMzLjNjMS43NDQgMS43NDQgMS40MTcgNC42NTgtLjcyIDUuODkxYTEyOCAxMjggMCAwIDEtMTEuMSA1LjcwNWMtMS40My42NS0zLjExLjMyMi00LjIyLS43OUwxMS44OTMgNzkuNDg3Yy0xLjExMS0xLjExMi0xLjQzOS0yLjc5LS43OS00LjIyMWExMjggMTI4IDAgMCAxIDUuNzA2LTExLjFNMTI3Ljg2IDBDMTk4LjYzIDAgMjU2IDU3LjM3IDI1NiAxMjguMTRjMCAzNy41Ny0xNi4xNjggNzEuMzYyLTQxLjkyNiA5NC44LTEuNDg3IDEuMzU0LTMuNzY4IDEuMjY0LTUuMTktLjE1N0wzMy4yMTcgNDcuMTE2Yy0xLjQyMS0xLjQyMi0xLjUxLTMuNzAzLS4xNTgtNS4xOUM1Ni40OTggMTYuMTY4IDkwLjI5MSAwIDEyNy44NiAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi44ODYgNC4xOEExMS45OCAxMS45OCAwIDAgMSAxMS45OSAwQzE4LjYyNCAwIDI0IDUuMzc2IDI0IDEyLjAwOWMwIDMuNjQtMS42MiA2LjkwMy00LjE4IDkuMTA1TDIuODg3IDQuMThaTTEuODE3IDUuNjI2bDE2LjU1NiAxNi41NTZxLS43ODcuNDk2LTEuNjUuODY2TC45NTEgNy4yNzdxLjM3MS0uODYzLjg2Ni0xLjY1Wk0uMzIyIDkuMTYzbDE0LjUxNSAxNC41MTVxLTEuMDY2LjI2LTIuMTk1LjMyMkwwIDExLjM1OGExMiAxMiAwIDAgMSAuMzIyLTIuMTk1bS0uMTcgNC44NjIgOS44MjMgOS44MjRhMTIuMDIgMTIuMDIgMCAwIDEtOS44MjQtOS44MjRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LinearLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Linear, brand colour #5E6AD2. */
export function LinearLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Linear", style, ...props }: LinearLogoProps) {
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

export default LinearLogo;
