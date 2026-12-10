// Vimeo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMyI+PHBhdGggZmlsbD0iIzMyYjhlOCIgZD0iTTI1NS44NzYgNTEuNjYyYy0xLjEzOSAyNC45NjgtMTguNTQ1IDU5LjE1Ny01Mi4yMDkgMTAyLjU1cS01Mi4yMSA2Ny45OS04OC4zNDMgNjcuOTg5Yy0xNC45MTggMC0yNy41NTEtMTMuNzk5LTM3Ljg2My00MS40MDYtNi44OTItMjUuMzA2LTEzLjc3NS01MC42MS0yMC42NjQtNzUuOTE1LTcuNjYzLTI3LjU5Mi0xNS44NzgtNDEuNDA2LTI0LjY2MS00MS40MDYtMS45MTUgMC04LjYxNyA0LjAzOC0yMC4wOTEgMTIuMDgxTDAgNjAuMDA4YTMyNTcgMzI1NyAwIDAgMCAzNy4zNi0zMy4zOEM1NC4yMSAxMi4wMzggNjYuODYgNC4zNjYgNzUuMjkgMy41OXEyOS44ODYtMi44NzYgMzYuNzkgNDAuOTM4YzQuOTc0IDMxLjUxNCA4LjQxNSA1MS4xMTYgMTAuMzUgNTguNzg4IDUuNzQyIDI2LjE0NSAxMi4wNiAzOS4yMDEgMTguOTY1IDM5LjIwMSA1LjM1OCAwIDEzLjQwNy04LjQ3OCAyNC4xMzgtMjUuNDM2IDEwLjcyMi0xNi45NjMgMTYuNDY0LTI5Ljg2OCAxNy4yNC0zOC43MzMgMS41MjUtMTQuNjM4LTQuMjItMjEuOTc1LTE3LjI0LTIxLjk3NS02LjEyOCAwLTEyLjQ0NyAxLjQxMy0xOC45NDYgNC4yMDYgMTIuNTgtNDEuMjkgMzYuNjE4LTYxLjM0MyA3Mi4xLTYwLjE5OSAyNi4zMDQuNzczIDM4LjcwNSAxNy44NjcgMzcuMTkgNTEuMjgyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTc3IDYuNDE3Yy0uMTA1IDIuMzM4LTEuNzQgNS41NDMtNC44OTQgOS42MDktMy4yNjggNC4yNDctNi4wMjYgNi4zNy04LjI5IDYuMzctMS40MSAwLTIuNTc4LTEuMjk0LTMuNTUzLTMuODgxTDUuMzIyIDExLjRRNC4yNDQgNy41MjQgMy4wMSA3LjUyM3EtLjI3IDAtMS44ODEgMS4xMzJsLTEuMTMtMS40NTdBMzE1IDMxNSAwIDAgMCAzLjUwMiA0LjA3QzUuMDggMi43MDIgNi4yNjYgMS45ODUgNy4wNTUgMS45MXEyLjgtLjI3IDMuNDQ3IDMuODM5LjY5OCA0LjQzLjk3IDUuNTA3LjgxIDMuNjc1IDEuNzc3IDMuNjc0Ljc1MiAwIDIuMjY1LTIuMzg1IDEuNTA1LTIuMzgzIDEuNjEyLTMuNjI4Yy4xNDQtMS4zNzEtLjM5NS0yLjA2MS0xLjYxNC0yLjA2MS0uNTc0IDAtMS4xNjcuMTItMS43NzcuMzlDMTQuOTIgMy4zOCAxNy4xNjkgMS40OSAyMC40OTcgMS42MWMyLjQ3My4wNiAzLjYyOCAxLjY2NCAzLjQ5MyA0Ljc5N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type VimeoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vimeo, brand colour #1AB7EA. */
export function VimeoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vimeo", style, ...props }: VimeoLogoProps) {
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

export default VimeoLogo;
