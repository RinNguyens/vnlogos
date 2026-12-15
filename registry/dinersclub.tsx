// Diners Club logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDRjOTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjUgMTEuOThhNiA2IDAgMCAwLTMuODYtNS42MlYxNy42YTYgNiAwIDAgMCAzLjg3LTUuNjJNOC4zMyAxNy42VjYuMzZhNiA2IDAgMCAwLTMuODYgNS42MiA2IDYgMCAwIDAgMy44NiA1LjYybTIuMTYtMTUuMTJhOS41IDkuNSAwIDAgMC05LjUgOS41IDkuNSA5LjUgMCAwIDAgOS41IDkuNSA5LjUgOS41IDAgMCAwIDkuNS05LjUgOS41IDkuNSAwIDAgMC05LjUtOS41bS0uMDMgMTkuOUExMC40IDEwLjQgMCAwIDEgMCAxMi4wOEMwIDUuOTEgNC43MiAxLjYzIDEwLjQ2IDEuNjNoMi43QzE4LjgxIDEuNjMgMjQgNS45IDI0IDEyLjA5YzAgNS42Ni01LjE4IDEwLjI4LTEwLjg1IDEwLjI4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYzYzUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjUgMTEuOThhNiA2IDAgMCAwLTMuODYtNS42MlYxNy42YTYgNiAwIDAgMCAzLjg3LTUuNjJNOC4zMyAxNy42VjYuMzZhNiA2IDAgMCAwLTMuODYgNS42MiA2IDYgMCAwIDAgMy44NiA1LjYybTIuMTYtMTUuMTJhOS41IDkuNSAwIDAgMC05LjUgOS41IDkuNSA5LjUgMCAwIDAgOS41IDkuNSA5LjUgOS41IDAgMCAwIDkuNS05LjUgOS41IDkuNSAwIDAgMC05LjUtOS41bS0uMDMgMTkuOUExMC40IDEwLjQgMCAwIDEgMCAxMi4wOEMwIDUuOTEgNC43MiAxLjYzIDEwLjQ2IDEuNjNoMi43QzE4LjgxIDEuNjMgMjQgNS45IDI0IDEyLjA5YzAgNS42Ni01LjE4IDEwLjI4LTEwLjg1IDEwLjI4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNSAxMS45OGE2IDYgMCAwIDAtMy44Ni01LjYyVjE3LjZhNiA2IDAgMCAwIDMuODctNS42Mk04LjMzIDE3LjZWNi4zNmE2IDYgMCAwIDAtMy44NiA1LjYyIDYgNiAwIDAgMCAzLjg2IDUuNjJtMi4xNi0xNS4xMmE5LjUgOS41IDAgMCAwLTkuNSA5LjUgOS41IDkuNSAwIDAgMCA5LjUgOS41IDkuNSA5LjUgMCAwIDAgOS41LTkuNSA5LjUgOS41IDAgMCAwLTkuNS05LjVtLS4wMyAxOS45QTEwLjQgMTAuNCAwIDAgMSAwIDEyLjA4QzAgNS45MSA0LjcyIDEuNjMgMTAuNDYgMS42M2gyLjdDMTguODEgMS42MyAyNCA1LjkgMjQgMTIuMDljMCA1LjY2LTUuMTggMTAuMjgtMTAuODUgMTAuMjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type DinersclubLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Diners Club, brand colour #004C97. */
export function DinersclubLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Diners Club", style, ...props }: DinersclubLogoProps) {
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

export default DinersclubLogo;
