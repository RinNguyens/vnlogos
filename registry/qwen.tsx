// Qwen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHRpdGxlPlF3ZW48L3RpdGxlPjxwYXRoIGZpbGw9IiM2MjNhZTciIGQ9Ik0xMjkuMjYzIDBhNi43NSA2Ljc1IDAgMCAxIDUuODggMy4zNzRsMTUuMjU2IDI2LjQyNCA2NS4yNTgtLjQ4MmE2Ljc1IDYuNzUgMCAwIDEgNS44OTIgMy4zNzNsMTYuODQzIDI5LjE3MmE2Ljc1IDYuNzUgMCAwIDEtLjAzOCA2LjgxMWwtMTUuNTY5IDI2LjI5YTYuNyA2LjcgMCAwIDEtLjg4NyAxLjE4MmwzMy4xOTUgNTYuMjhhNi43NSA2Ljc1IDAgMCAxIC4wMjEgNi43MmwtMTYuOTQgMjkuNzA2YTYuNzUgNi43NSAwIDAgMS01Ljg2IDMuNDA1aC0zMC41MTNsLTMyLjIxIDU2Ljc1NmE2Ljc1IDYuNzUgMCAwIDEtNS44NjggMy40MTdoLTMzLjY4NmE2Ljc1IDYuNzUgMCAwIDEtNS44OC0zLjQzOGwtMTUuMDIyLTI2LjctNjcuMzEuMDZhNi43NSA2Ljc1IDAgMCAxLTUuODMxLTMuMzQzbC0xNy4yNTYtMjkuNTIzYTYuNzUgNi43NSAwIDAgMS0uMDE4LTYuNzc3bDE1LjI1Ni0yNi40MjVMLjkyOSAxMDAuMDA4YTYuNzUgNi43NSAwIDAgMS0uMDI1LTYuNzlsMTYuODQzLTI5LjE3MmE2Ljc1IDYuNzUgMCAwIDEgNS45MTctMy4zNzRsMzAuNTUzLjMzOWE2LjcgNi43IDAgMCAxIDEuNzg5LjI2Mkw4OS4yNTggMy41NjJhNi43NSA2Ljc1IDAgMCAxIDUuODEtMy4zNzl6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE4MC42NzkgOTcuNDQ1IDM2LjEwOC4wMjUgMzMuMTk4IDU4Ljc0aC0zNC41MWwtMTcuMjY2LTMwLjIzOS02OC41NCAxMTkuOTQ4LTE3LjIxOC0yOS4yNjN6TTU3Ljg1IDY2Ljg5M2w2OS4wMjggMTE4LjkwMi0xNy44NzIgMzAuODYtNjcuOTA1LS42MjIgMTcuMjU1LTI5Ljg4NyAzNC44Mi4xNjZMMjMuNTY3IDY2Ljk4MXptMzcuMjQtNjAuOCAxNy4yNTYgMjkuODg3LTE3LjU1NCAzMC4wNyAxMzguMTQ3LS42MTYtMTcuMDY0IDI5LjczMy0xMzcuODk2LjMzTDU5LjkxNyA2Ni4wNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTE5IDE0LjU0NSAyMC44MTcgOS4xN2wxLjQ3LTIuNTQ0YS41Ni41NiAwIDAgMCAwLS41NjZsLTEuNjMzLTIuODNhLjU3LjU3IDAgMCAwLS40OS0uMjgzaC02LjIwN0wxMi40ODcuNDAyYS41Ny41NyAwIDAgMC0uNDktLjI4NEg4LjczMmEuNTYuNTYgMCAwIDAtLjQ5LjI4NEw1LjEzOSA1Ljc3NWgtMi45NGEuNTYuNTYgMCAwIDAtLjQ5LjI4NEwuMDc3IDguODg3YS41Ni41NiAwIDAgMCAwIC41NjdMMy4xOCAxNC44M2wtMS40NyAyLjU0NWEuNTYuNTYgMCAwIDAgMCAuNTY2bDEuNjM0IDIuODNhLjU3LjU3IDAgMCAwIC40OS4yODNoNi4yMDVsMS40NyAyLjU0NWEuNTcuNTcgMCAwIDAgLjQ5LjI4NGgzLjI2NmEuNTcuNTcgMCAwIDAgLjQ5LS4yODRsMy4xMDQtNS4zNzVoMi45NGEuNTcuNTcgMCAwIDAgLjQ5LS4yODNsMS42MzQtMi44MjhhLjU1LjU1IDAgMCAwLS4wMDQtLjU2OE04LjczMy42ODZsMS42MzQgMi44MjgtMS42MzQgMi44MjhIMjEuOEwyMC4xNjQgOS4xN0g3LjQyNUw1LjYzIDYuMDZabTEuMzA2IDE5LjgwMS02LjIwNS0uMDAyIDEuNjM0LTIuODNoMy4yNjVMMi4yMDEgNi4zNDRoMy4yNjdxMy4xODIgNS41MTcgNi4zNjcgMTEuMDMyem0xMC4xMjQtNS42NkwxOC41MyAxMmwtNi41MzIgMTEuMzE1LTEuNjM0LTIuODNjMi4xMjktMy42NzMgNC4yNS03LjM1MSA2LjM3My0xMS4wMjhoMy41OTJsMy4xMDIgNS4zNzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type QwenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qwen, brand colour #6950EF. */
export function QwenLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qwen", style, ...props }: QwenLogoProps) {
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

export default QwenLogo;
