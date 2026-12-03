// Cloudflare logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDExNyI+PHRpdGxlPkNsb3VkZmxhcmU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmYmFkNDEiIGQ9Ik0yMDUuNTIgNTAuODEzYy0uODU4IDAtMS43MDUuMDMtMi41NTEuMDU4cS0uMjA3LjAxMi0uMzk4LjA5NGExLjQyIDEuNDIgMCAwIDAtLjkyLjk5NGwtMy42MjggMTIuNjcyYy0xLjU2NSA1LjQ0OS0uOTgzIDEwLjQ4IDEuNjQ2IDE0LjE3NCAyLjQxIDMuNDE2IDYuNDIgNS40MjEgMTEuMjg5IDUuNjU1bDE5LjY3OSAxLjE5NGMuNTg1LjAzIDEuMDkyLjMxMiAxLjQuNzc2YTEuOTIgMS45MiAwIDAgMSAuMiAxLjY5MiAyLjUgMi41IDAgMCAxLTIuMTM0IDEuNjYybC0yMC40NDggMS4xOTNjLTExLjExLjUxNS0yMy4wNjIgOS41OC0yNy4yNTUgMjAuNjMzbC0xLjQ3NCAzLjlhMS4wOTIgMS4wOTIgMCAwIDAgLjk2NyAxLjQ5aDcwLjQyNWExLjg3IDEuODcgMCAwIDAgMS44MS0xLjM2NUE1MS4yIDUxLjIgMCAwIDAgMjU2IDEwMS44MjhjMC0yOC4xNi0yMi41ODItNTAuOTg0LTUwLjQ0OS01MC45ODQiLz48cGF0aCBmaWxsPSIjZjY4MjFmIiBkPSJtMTc0Ljc4MiAxMTUuMzYyIDEuMzAzLTQuNTgzYzEuNTY4LTUuNDQ5Ljk4Ny0xMC40OC0xLjYzOS0xNC4xNzMtMi40MTgtMy40MTctNi40MjQtNS40MjItMTEuMjk2LTUuNjU2bC05Mi4zMTItMS4xOTNhMS44MiAxLjgyIDAgMCAxLTEuNDU5LS43NzYgMS45MiAxLjkyIDAgMCAxLS4yMDMtMS42OTMgMi41IDIuNSAwIDAgMSAyLjE1NC0xLjY2Mmw5My4xNzMtMS4xOTNjMTEuMDYzLS41MTEgMjMuMDE1LTkuNTggMjcuMjA4LTIwLjYzM2w1LjMxMy0xNC4wNGMuMjE0LS41OTYuMjctMS4yMzguMTU2LTEuODZDMTkxLjEyNiAyMC41MSAxNjYuOTEgMCAxMzcuOTYgMCAxMTEuMjY5IDAgODguNjI2IDE3LjQwMyA4MC41IDQxLjU5NmEyNyAyNyAwIDAgMC0xOS4xNTYtNS4zNTlDNDguNTQ5IDM3LjUyNCAzOC4yNSA0Ny45NDYgMzYuOTc5IDYwLjg4YTI3LjkgMjcuOSAwIDAgMCAuNzAyIDkuNjQyQzE2Ljc3MyA3MS4xNDUgMCA4OC40NTQgMCAxMDkuNzI2YzAgMS45MjMuMTM3IDMuODE4LjQxMyA1LjY2Ny4xMTUuODk3Ljg3OSAxLjU3IDEuNzgzIDEuNTY4aDE3MC40OGEyLjIyIDIuMjIgMCAwIDAgMi4xMDYtMS42MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNTA5IDE2Ljg0NWMuMTQ3LS41MDcuMDktLjk3MS0uMTU1LTEuMzE2LS4yMjUtLjMxNi0uNjA1LS40OTktMS4wNjItLjUybC04LjY2LS4xMTNhLjE2LjE2IDAgMCAxLS4xMzMtLjA3LjIuMiAwIDAgMS0uMDItLjE1Ni4yNC4yNCAwIDAgMSAuMjAzLS4xNTZsOC43MzYtLjExM2MxLjAzNS0uMDQ5IDIuMTYtLjg4NiAyLjU1NC0xLjkxM2wuNDk5LTEuMzAyYS4yNy4yNyAwIDAgMCAuMDE0LS4xNjggNS42ODkgNS42ODkgMCAwIDAtMTAuOTM3LS41ODQgMi41OCAyLjU4IDAgMCAwLTEuNzk0LS40OTggMi41NiAyLjU2IDAgMCAwLTIuMjIzIDMuMThBMy42MzQgMy42MzQgMCAwIDAgMCAxNi43NTFxLjAwMi4yNjQuMDM1LjUyN2EuMTc0LjE3NCAwIDAgMCAuMTcuMTQ4aDE1Ljk4YS4yMi4yMiAwIDAgMCAuMjA0LS4xNTV6bTIuNzU3LTUuNTY0Yy0uMDc3IDAtLjE2MSAwLS4yMzkuMDExLS4wNTYgMC0uMTA1LjA0Mi0uMTI3LjA5OGwtLjMzNyAxLjE3NGMtLjE0OC41MDctLjA5Mi45NzEuMTU0IDEuMzE3LjIyNS4zMTYuNjA1LjQ5OCAxLjA2Mi41MmwxLjg0NC4xMTNjLjA1NiAwIC4xMDUuMDI2LjEzMy4wN2EuMi4yIDAgMCAxIC4wMjEuMTU2LjI0LjI0IDAgMCAxLS4yMDQuMTU2bC0xLjkyLjExMmMtMS4wNDIuMDQ5LTIuMTU5Ljg4Ny0yLjU1MyAxLjkxNGwtLjE0MS4zNThjLS4wMjguMDcyLjAyMS4xNDIuMDk5LjE0Mmg2LjU5N2EuMTc0LjE3NCAwIDAgMCAuMTctLjEyNiA1IDUgMCAwIDAgLjE3NS0xLjI4IDQuNzQgNC43NCAwIDAgMC00LjczNC00LjcyNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CloudflareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cloudflare, brand colour #F38020. */
export function CloudflareLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cloudflare", style, ...props }: CloudflareLogoProps) {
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

export default CloudflareLogo;
