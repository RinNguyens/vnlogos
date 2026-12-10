// Visa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYTFmNzEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuMTEyIDguMjYyIDUuOTcgMTUuNzU4SDMuOTJMMi4zNzQgOS43NzVjLS4wOTQtLjM2OC0uMTc1LS41MDMtLjQ2MS0uNjU4QzEuNDQ3IDguODY0LjY3NyA4LjYyNyAwIDguNDc5bC4wNDYtLjIxN2gzLjNhLjkwNC45MDQgMCAwIDEgLjg5NC43NjRsLjgxNyA0LjMzOCAyLjAxOC01LjEwMnptOC4wMzMgNS4wNDljLjAwOC0xLjk3OS0yLjczNi0yLjA4OC0yLjcxNy0yLjk3Mi4wMDYtLjI2OS4yNjItLjU1NS44MjItLjYyOGEzLjY2IDMuNjYgMCAwIDEgMS45MTMuMzM2bC4zNC0xLjU5YTUuMiA1LjIgMCAwIDAtMS44MTQtLjMzM2MtMS45MTcgMC0zLjI2NiAxLjAyLTMuMjc4IDIuNDc5LS4wMTIgMS4wNzkuOTYzIDEuNjggMS42OTggMi4wNC43NTYuMzY3IDEuMDEuNjAzIDEuMDA2LjkzMS0uMDA1LjUwNC0uNjAyLjcyNS0xLjE2LjczNC0uOTc1LjAxNS0xLjU0LS4yNjMtMS45OTItLjQ3M2wtLjM1MSAxLjY0MmMuNDUzLjIwOCAxLjI4OS4zOSAyLjE1Ni4zOTggMi4wMzcgMCAzLjM3LTEuMDA2IDMuMzc3LTIuNTY0bTUuMDYxIDIuNDQ3SDI0bC0xLjU2NS03LjQ5NmgtMS42NTZhLjg4Ljg4IDAgMCAwLS44MjYuNTVsLTIuOTA5IDYuOTQ2aDIuMDM2bC40MDUtMS4xMmgyLjQ4OHptLTIuMTYzLTIuNjU2IDEuMDItMi44MTUuNTg4IDIuODE1em0tOC4xNi00Ljg0LTEuNjAzIDcuNDk2SDguMzRsMS42MDUtNy40OTZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZTU2ZDYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuMTEyIDguMjYyIDUuOTcgMTUuNzU4SDMuOTJMMi4zNzQgOS43NzVjLS4wOTQtLjM2OC0uMTc1LS41MDMtLjQ2MS0uNjU4QzEuNDQ3IDguODY0LjY3NyA4LjYyNyAwIDguNDc5bC4wNDYtLjIxN2gzLjNhLjkwNC45MDQgMCAwIDEgLjg5NC43NjRsLjgxNyA0LjMzOCAyLjAxOC01LjEwMnptOC4wMzMgNS4wNDljLjAwOC0xLjk3OS0yLjczNi0yLjA4OC0yLjcxNy0yLjk3Mi4wMDYtLjI2OS4yNjItLjU1NS44MjItLjYyOGEzLjY2IDMuNjYgMCAwIDEgMS45MTMuMzM2bC4zNC0xLjU5YTUuMiA1LjIgMCAwIDAtMS44MTQtLjMzM2MtMS45MTcgMC0zLjI2NiAxLjAyLTMuMjc4IDIuNDc5LS4wMTIgMS4wNzkuOTYzIDEuNjggMS42OTggMi4wNC43NTYuMzY3IDEuMDEuNjAzIDEuMDA2LjkzMS0uMDA1LjUwNC0uNjAyLjcyNS0xLjE2LjczNC0uOTc1LjAxNS0xLjU0LS4yNjMtMS45OTItLjQ3M2wtLjM1MSAxLjY0MmMuNDUzLjIwOCAxLjI4OS4zOSAyLjE1Ni4zOTggMi4wMzcgMCAzLjM3LTEuMDA2IDMuMzc3LTIuNTY0bTUuMDYxIDIuNDQ3SDI0bC0xLjU2NS03LjQ5NmgtMS42NTZhLjg4Ljg4IDAgMCAwLS44MjYuNTVsLTIuOTA5IDYuOTQ2aDIuMDM2bC40MDUtMS4xMmgyLjQ4OHptLTIuMTYzLTIuNjU2IDEuMDItMi44MTUuNTg4IDIuODE1em0tOC4xNi00Ljg0LTEuNjAzIDcuNDk2SDguMzRsMS42MDUtNy40OTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS4xMTIgOC4yNjIgNS45NyAxNS43NThIMy45MkwyLjM3NCA5Ljc3NWMtLjA5NC0uMzY4LS4xNzUtLjUwMy0uNDYxLS42NThDMS40NDcgOC44NjQuNjc3IDguNjI3IDAgOC40NzlsLjA0Ni0uMjE3aDMuM2EuOTA0LjkwNCAwIDAgMSAuODk0Ljc2NGwuODE3IDQuMzM4IDIuMDE4LTUuMTAyem04LjAzMyA1LjA0OWMuMDA4LTEuOTc5LTIuNzM2LTIuMDg4LTIuNzE3LTIuOTcyLjAwNi0uMjY5LjI2Mi0uNTU1LjgyMi0uNjI4YTMuNjYgMy42NiAwIDAgMSAxLjkxMy4zMzZsLjM0LTEuNTlhNS4yIDUuMiAwIDAgMC0xLjgxNC0uMzMzYy0xLjkxNyAwLTMuMjY2IDEuMDItMy4yNzggMi40NzktLjAxMiAxLjA3OS45NjMgMS42OCAxLjY5OCAyLjA0Ljc1Ni4zNjcgMS4wMS42MDMgMS4wMDYuOTMxLS4wMDUuNTA0LS42MDIuNzI1LTEuMTYuNzM0LS45NzUuMDE1LTEuNTQtLjI2My0xLjk5Mi0uNDczbC0uMzUxIDEuNjQyYy40NTMuMjA4IDEuMjg5LjM5IDIuMTU2LjM5OCAyLjAzNyAwIDMuMzctMS4wMDYgMy4zNzctMi41NjRtNS4wNjEgMi40NDdIMjRsLTEuNTY1LTcuNDk2aC0xLjY1NmEuODguODggMCAwIDAtLjgyNi41NWwtMi45MDkgNi45NDZoMi4wMzZsLjQwNS0xLjEyaDIuNDg4em0tMi4xNjMtMi42NTYgMS4wMi0yLjgxNS41ODggMi44MTV6bS04LjE2LTQuODQtMS42MDMgNy40OTZIOC4zNGwxLjYwNS03LjQ5NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VisaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Visa, brand colour #1A1F71. */
export function VisaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Visa", style, ...props }: VisaLogoProps) {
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

export default VisaLogo;
