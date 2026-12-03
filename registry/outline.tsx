// Outline logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjA4MSAyMS44NTd2LjYwMmExLjU0IDEuNTQgMCAwIDEtMi4yOTYgMS4zNDFsLTkuMjQyLTUuMTk4YTEuNTQgMS41NCAwIDAgMS0uNzg1LTEuMzQyVjYuNzQyYzAtLjU1Ny4zLTEuMDcuNzg1LTEuMzQzTDEyLjc4NS4yMDFhMS41NCAxLjU0IDAgMCAxIDIuMjk2IDEuMzQzdi42MDFsMS4wOTctLjMzMWExLjU0IDEuNTQgMCAwIDEgMS45ODQgMS40NzZ2LjYyNWwxLjM0OS0uMTY5YTEuNTQgMS41NCAwIDAgMSAxLjczMSAxLjUyOXYxMy40NTFhMS41NCAxLjU0IDAgMCAxLTEuNzMxIDEuNTI4bC0xLjM0OS0uMTY5di42MjVhMS41NCAxLjU0IDAgMCAxLTEuOTg0IDEuNDc2em0wLTEuNjA4IDEuNTQuNDYxVjMuMjlsLTEuNTQuNDYzem0zLjA4MS0xNC43ODJ2MTMuMDY3bDEuNTQuMTkyVjUuMjc1ek0yLjc1OCAxNi44MDFWNy4yem0xLjU0LTEwLjA1OVYxNy4yNmw5LjI0MiA1LjE5OVYxLjU0NHptMS41NCAxLjAyMyAxLjU0MS0uNzd2MTAuMDFsLTEuNTQxLS43N3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjA4MSAyMS44NTd2LjYwMmExLjU0IDEuNTQgMCAwIDEtMi4yOTYgMS4zNDFsLTkuMjQyLTUuMTk4YTEuNTQgMS41NCAwIDAgMS0uNzg1LTEuMzQyVjYuNzQyYzAtLjU1Ny4zLTEuMDcuNzg1LTEuMzQzTDEyLjc4NS4yMDFhMS41NCAxLjU0IDAgMCAxIDIuMjk2IDEuMzQzdi42MDFsMS4wOTctLjMzMWExLjU0IDEuNTQgMCAwIDEgMS45ODQgMS40NzZ2LjYyNWwxLjM0OS0uMTY5YTEuNTQgMS41NCAwIDAgMSAxLjczMSAxLjUyOXYxMy40NTFhMS41NCAxLjU0IDAgMCAxLTEuNzMxIDEuNTI4bC0xLjM0OS0uMTY5di42MjVhMS41NCAxLjU0IDAgMCAxLTEuOTg0IDEuNDc2em0wLTEuNjA4IDEuNTQuNDYxVjMuMjlsLTEuNTQuNDYzem0zLjA4MS0xNC43ODJ2MTMuMDY3bDEuNTQuMTkyVjUuMjc1ek0yLjc1OCAxNi44MDFWNy4yem0xLjU0LTEwLjA1OVYxNy4yNmw5LjI0MiA1LjE5OVYxLjU0NHptMS41NCAxLjAyMyAxLjU0MS0uNzd2MTAuMDFsLTEuNTQxLS43N3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMDgxIDIxLjg1N3YuNjAyYTEuNTQgMS41NCAwIDAgMS0yLjI5NiAxLjM0MWwtOS4yNDItNS4xOThhMS41NCAxLjU0IDAgMCAxLS43ODUtMS4zNDJWNi43NDJjMC0uNTU3LjMtMS4wNy43ODUtMS4zNDNMMTIuNzg1LjIwMWExLjU0IDEuNTQgMCAwIDEgMi4yOTYgMS4zNDN2LjYwMWwxLjA5Ny0uMzMxYTEuNTQgMS41NCAwIDAgMSAxLjk4NCAxLjQ3NnYuNjI1bDEuMzQ5LS4xNjlhMS41NCAxLjU0IDAgMCAxIDEuNzMxIDEuNTI5djEzLjQ1MWExLjU0IDEuNTQgMCAwIDEtMS43MzEgMS41MjhsLTEuMzQ5LS4xNjl2LjYyNWExLjU0IDEuNTQgMCAwIDEtMS45ODQgMS40NzZ6bTAtMS42MDggMS41NC40NjFWMy4yOWwtMS41NC40NjN6bTMuMDgxLTE0Ljc4MnYxMy4wNjdsMS41NC4xOTJWNS4yNzV6TTIuNzU4IDE2LjgwMVY3LjJ6bTEuNTQtMTAuMDU5VjE3LjI2bDkuMjQyIDUuMTk5VjEuNTQ0em0xLjU0IDEuMDIzIDEuNTQxLS43N3YxMC4wMWwtMS41NDEtLjc3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OutlineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Outline, brand colour #000000. */
export function OutlineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Outline", style, ...props }: OutlineLogoProps) {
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

export default OutlineLogo;
