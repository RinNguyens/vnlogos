// Qt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MiI+PHBhdGggZmlsbD0iIzQxY2Q1MiIgZD0iTTIzMS40IDBIMzUuNUwwIDM2djE1NS42aDIyMC41bDM1LjUtMzZWMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTUuNSAzMy41cTI1IDAgMzUgMTQuNSAxMCAxNC4zIDEwIDQ0LjQgMCAxOS44LTQuMSAzMS45YTM1IDM1IDAgMCAxLTEzLjYgMTguNmwxMy42IDIyLjMtMTYuNyA3LjktMTQuNC0yNHEtMyAxLTkuOCAxLTI1LjQgMC0zNS4zLTE0LTEwLTEzLjgtMTAtNDMuNiAwLTMwIDEwLjItNDQuNCAxMC0xNC42IDM1LTE0LjZtODUgNi40djI0aDIyLjR2MTUuM2gtMjIuNHYzNi4ycTAgMTAuMiAxLjUgMTMuMyAxLjUgMy4zIDcuNCAzLjNsMTMuMy0uNS44IDE0LjNxLTEwLjcgMi4yLTE2LjUgMi4yLTEzLjcgMC0xOC45LTYuNHQtNS4xLTI0LjJWNzloLTEyLjRWNjMuOEgxNjNWNDB6bS04NC42IDguNHEtMTUgMC0yMSAxMC40LTUuNiAxMC41LTUuNiAzMy4ydDUuNSAzMi42cTUuNiA5LjcgMjEgOS44YzE1LjUgMCAxNy40LTMuMyAyMS05LjdxNS40LTkuNiA1LjUtMzIuNSAwLTIzLTUuNi0zMy40Yy01LjYtMTAuNC0xMC43LTEwLjQtMjAuOC0xMC40Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNyAzLjE2SDMuMzJMMCA2LjV2MTQuMzVoMjAuNjdMMjQgMTcuNVYzLjE2ek0xMi43OCAxOC40bC0xLjU3LjczLTEuMzUtMi4yMnEtLjMuMS0uOTIuMS0yLjM3IDAtMy4zLTEuMjktLjk0LTEuMjctLjk0LTQuMDN0Ljk1LTQuMSAzLjI5LTEuMzQgMy4yOCAxLjM0cS45NCAxLjMyLjk0IDQuMSAwIDEuODItLjM4IDIuOTRhMy4zIDMuMyAwIDAgMS0xLjI3IDEuNzJ6bTQuNzMtMS41OXEtMS4yOSAwLTEuNzYtLjU5LS40OS0uNTgtLjQ5LTIuMjN2LTMuNTNIMTQuMXYtMS40aDEuMTZWNi44M2gxLjY1djIuMjFIMTl2MS40MmgtMi4xdjMuMzRxMCAuOTMuMTUgMS4yMy4xMy4zLjcuM2wxLjIzLS4wNS4wOCAxLjMzcS0xIC4yLTEuNTUuMk04Ljk0IDcuNzJxLTEuNDIgMC0xLjk2Ljk0YTYuNCA2LjQgMCAwIDAtLjUzIDMuMDFxMCAyLjA3LjUxIDIuOTZjLjUxLjg5IDEgLjg5IDEuOTguODlxMS40NiAwIDEuOTctLjg4LjUtLjg3LjUtMi45NXQtLjUxLTMuMDNjLS41MS0uOTQtMS4wMS0uOTQtMS45Ni0uOTQiLz48L3N2Zz4K\") center / contain no-repeat";

export type QtLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qt, brand colour #41CD52. */
export function QtLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qt", style, ...props }: QtLogoProps) {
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

export default QtLogo;
