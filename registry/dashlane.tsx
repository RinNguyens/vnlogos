// Dashlane logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0NiI+PHBhdGggZmlsbD0iIzEwMzYzZCIgZD0iTTY3LjMgMjI2LjdjMC00LjMgNy4yLTcgMTMtNWwzNi40IDEzLjNjMi44IDEgNC42IDMgNC42IDV2MTAwYzAgNC40LTcuMSA3LjEtMTMgNWwtMzYuNC0xMy4zYy0yLjgtMS00LjYtMy00LjYtNVpNMCA5LjVjMC00LjMgNy4yLTcuMSAxMy01bDM2LjQgMTMuM2MyLjggMSA0LjYgMyA0LjYgNXYzMTMuNWMwIDQuMy03LjIgNy4xLTEzIDVMNC42IDMyOGMtMi44LTEtNC42LTMtNC42LTVaTTEzNC43IDIxMGMwLTQuNCA3LjEtNy4xIDEzLTVsMzYuMyAxMy4zYzIuOSAxIDQuNiAzIDQuNiA1djkyLjFjMCA0LjQtNy4xIDcuMS0xMyA1bC0zNi4zLTEzLjNjLTIuOS0xLTQuNi0zLTQuNi01Wk0yMDIgOTcuOGMwLTQuNCA3LjEtNy4yIDEzLTVsMzYuMyAxMy4zcTQuNiAxLjcgNC43IDV2MTUxLjNjMCA0LjMtNy4yIDctMTMgNWwtMzYuNC0xMy4zYy0yLjgtMS00LjYtMy00LjYtNVptLTY3LjMtNTMuMmMwLTQuMyA3LjEtNyAxMy01TDE4NCA1M3E0LjUgMS43IDQuNiA1djkyYzAgNC40LTcuMSA3LjItMTMgNS4xbC0zNi4zLTEzLjNjLTIuOS0xLTQuNi0zLTQuNi01Wm0tNjcuNC0zOWMwLTQuMiA3LjItNyAxMy00LjlMMTE2LjcgMTRjMi45IDEgNC43IDMgNC43IDV2MTAwLjNjMCA0LjMtNy4xIDcuMS0xMyA1TDcxLjkgMTExYy0yLjgtMS00LjYtMy00LjYtNVoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY3LjMgMjI2LjdjMC00LjMgNy4yLTcgMTMtNWwzNi40IDEzLjNjMi44IDEgNC42IDMgNC42IDV2MTAwYzAgNC40LTcuMSA3LjEtMTMgNWwtMzYuNC0xMy4zYy0yLjgtMS00LjYtMy00LjYtNVpNMCA5LjVjMC00LjMgNy4yLTcuMSAxMy01bDM2LjQgMTMuM2MyLjggMSA0LjYgMyA0LjYgNXYzMTMuNWMwIDQuMy03LjIgNy4xLTEzIDVMNC42IDMyOGMtMi44LTEtNC42LTMtNC42LTVaTTEzNC43IDIxMGMwLTQuNCA3LjEtNy4xIDEzLTVsMzYuMyAxMy4zYzIuOSAxIDQuNiAzIDQuNiA1djkyLjFjMCA0LjQtNy4xIDcuMS0xMyA1bC0zNi4zLTEzLjNjLTIuOS0xLTQuNi0zLTQuNi01Wk0yMDIgOTcuOGMwLTQuNCA3LjEtNy4yIDEzLTVsMzYuMyAxMy4zcTQuNiAxLjcgNC43IDV2MTUxLjNjMCA0LjMtNy4yIDctMTMgNWwtMzYuNC0xMy4zYy0yLjgtMS00LjYtMy00LjYtNVptLTY3LjMtNTMuMmMwLTQuMyA3LjEtNyAxMy01TDE4NCA1M3E0LjUgMS43IDQuNiA1djkyYzAgNC40LTcuMSA3LjItMTMgNS4xbC0zNi4zLTEzLjNjLTIuOS0xLTQuNi0zLTQuNi01Wm0tNjcuNC0zOWMwLTQuMiA3LjItNyAxMy00LjlMMTE2LjcgMTRjMi45IDEgNC43IDMgNC43IDV2MTAwLjNjMCA0LjMtNy4xIDcuMS0xMyA1TDcxLjkgMTExYy0yLjgtMS00LjYtMy00LjYtNVoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuODkgNy43MmMwLS4xNS0uMTUtLjMtLjM2LS4zNmwtMi41LS45MmMtLjQyLS4xOC0uOS4wMy0uOS4zM3YxMC40OGMwIC4xNS4xNi4zMy4zLjM5bDIuNTcuOTJjLjM4LjE1Ljg5LS4wNi44OS0uMzl6bS00LjY4LTMuNjZjMC0uMTUtLjE1LS4zLS4zNS0uMzZsLTIuNS0uOTJjLS40Mi0uMTgtLjkuMDMtLjkuMzJ2Ni4zOGMwIC4xNS4xNS4zMi4zLjM4bDIuNTYuOTNjLjM5LjE1LjktLjA2LjktLjR6bTAgMTEuNDZjMC0uMTUtLjE1LS4zLS4zNS0uMzVsLTIuNS0uOTNjLS40Mi0uMTgtLjkuMDMtLjkuMzN2Ni4zN2MwIC4xNS4xNS4zMy4zLjM5bDIuNTYuOTJjLjM5LjE1LjktLjA2LjktLjM5em0tNC42NyAxLjI4YzAtLjE1LS4xNS0uMy0uMzYtLjM1bC0yLjUtLjkzYy0uNDItLjE3LS45LjAzLS45LjMzdjYuOGMwIC4xNC4xNS4zMi4zLjM4bDIuNTYuOTJjLjQuMTUuOS0uMDYuOS0uMzl6bTAtMTUuNDVjMC0uMTUtLjE1LS4zLS4zNi0uMzZMOC42OC4wN2MtLjQyLS4xOC0uOS4wMy0uOS4zMnY2LjhjMCAuMTQuMTUuMzIuMy4zOGwyLjU2LjkyYy40LjE1LjktLjA2LjktLjM4em0tNC42OC4yNmMwLS4xNS0uMTUtLjMtLjM2LS4zNUw0IC4zM2MtLjQxLS4xNy0uODkuMDMtLjg5LjMzVjIyLjRjMCAuMTUuMTUuMzMuMy4zOWwyLjU2LjkyYy4zOS4xNS45LS4wNi45LS4zOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DashlaneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dashlane, brand colour #0E353D. */
export function DashlaneLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dashlane", style, ...props }: DashlaneLogoProps) {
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

export default DashlaneLogo;
