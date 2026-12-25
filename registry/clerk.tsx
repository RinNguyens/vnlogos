// Clerk logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2YzQ3ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIxLjQ3IDIwLjgyOS0yLjg4MS0yLjg4MWEuNTcuNTcgMCAwIDAtLjctLjA4NCA2Ljg1IDYuODUgMCAwIDEtNy4wODEgMCAuNTc2LjU3NiAwIDAgMC0uNy4wODRsLTIuODgxIDIuODgxYS41NzYuNTc2IDAgMCAwLS4xMDMuNjkuNi42IDAgMCAwIC4xNjYuMTg2IDEyIDEyIDAgMCAwIDE0LjExMyAwIC41OC41OCAwIDAgMCAuMjM5LS40MjMuNTguNTggMCAwIDAtLjE3Mi0uNDUzbS4wMDItMTcuNjY4LTIuODggMi44OGEuNTcuNTcgMCAwIDEtLjcwMS4wODRBNi44NTcgNi44NTcgMCAwIDAgOC43MjQgOC4wOGE2Ljg2IDYuODYgMCAwIDAtMS4yMjIgMy42OTIgNi44NiA2Ljg2IDAgMCAwIC45NzggMy43NjQuNTcuNTcgMCAwIDEtLjA4My42OTlsLTIuODgxIDIuODhhLjU2Ny41NjcgMCAwIDEtLjg2NC0uMDYzQTExLjk5MyAxMS45OTMgMCAwIDEgNi43NzEgMi43YTExLjk5IDExLjk5IDAgMCAxIDE0LjYzNy0uNDA1LjU3LjU3IDAgMCAxIC4yMzIuNDE4LjU3LjU3IDAgMCAxLS4xNjguNDQ4bS03LjExOCAxMi4yNjFhMy40MjcgMy40MjcgMCAxIDAgMC02Ljg1NCAzLjQyNyAzLjQyNyAwIDAgMCAwIDYuODU0Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJub25lIiB2aWV3Qm94PSItMTMuMyAwIDEyOCAxMjgiPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjQiIGQ9Ik05OS42IDEwLjhjMiAxLjMgMi4xIDQuMS40IDUuOEw4NS40IDMxLjNhNCA0IDAgMCAxLTUgLjZRNzIuOSAyOC4xIDY0IDI4YTM2IDM2IDAgMCAwLTMyIDUyLjRjLjggMS43LjYgMy43LS43IDVMMTYuNiAxMDBhMy44IDMuOCAwIDAgMS01LjgtLjQgNjQgNjQgMCAwIDEgODguOC04OC44Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTg0IDY0YTIwIDIwIDAgMSAxLTQwIDAgMjAgMjAgMCAwIDEgNDAgMG0xNiA0Ny40YTMuOCAzLjggMCAwIDEtLjQgNS44IDY0IDY0IDAgMCAxLTcxLjIgMCAzLjggMy44IDAgMCAxLS40LTUuOGwxNC42LTE0LjdhNCA0IDAgMCAxIDUtLjYgMzYgMzYgMCAwIDAgMzIuOCAwYzEuNy0uOSAzLjctLjcgNSAuNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjEuNDcgMjAuODI5LTIuODgxLTIuODgxYS41Ny41NyAwIDAgMC0uNy0uMDg0IDYuODUgNi44NSAwIDAgMS03LjA4MSAwIC41NzYuNTc2IDAgMCAwLS43LjA4NGwtMi44ODEgMi44ODFhLjU3Ni41NzYgMCAwIDAtLjEwMy42OS42LjYgMCAwIDAgLjE2Ni4xODYgMTIgMTIgMCAwIDAgMTQuMTEzIDAgLjU4LjU4IDAgMCAwIC4yMzktLjQyMy41OC41OCAwIDAgMC0uMTcyLS40NTNtLjAwMi0xNy42NjgtMi44OCAyLjg4YS41Ny41NyAwIDAgMS0uNzAxLjA4NEE2Ljg1NyA2Ljg1NyAwIDAgMCA4LjcyNCA4LjA4YTYuODYgNi44NiAwIDAgMC0xLjIyMiAzLjY5MiA2Ljg2IDYuODYgMCAwIDAgLjk3OCAzLjc2NC41Ny41NyAwIDAgMS0uMDgzLjY5OWwtMi44ODEgMi44OGEuNTY3LjU2NyAwIDAgMS0uODY0LS4wNjNBMTEuOTkzIDExLjk5MyAwIDAgMSA2Ljc3MSAyLjdhMTEuOTkgMTEuOTkgMCAwIDEgMTQuNjM3LS40MDUuNTcuNTcgMCAwIDEgLjIzMi40MTguNTcuNTcgMCAwIDEtLjE2OC40NDhtLTcuMTE4IDEyLjI2MWEzLjQyNyAzLjQyNyAwIDEgMCAwLTYuODU0IDMuNDI3IDMuNDI3IDAgMCAwIDAgNi44NTQiLz48L3N2Zz4K\") center / contain no-repeat";

export type ClerkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Clerk, brand colour #6C47FF. */
export function ClerkLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Clerk", style, ...props }: ClerkLogoProps) {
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

export default ClerkLogo;
