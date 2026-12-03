// Coolify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2YjE2ZWQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTQuMzY0IDQuMzY0VjBoMTcuNDU0djQuMzY0em0wIDEzLjA5SDBWNC4zNjVoNC4zNjR6bTAgMGgxNy40NTR2NC4zNjRINC4zNjRaTTYuNTQ1IDYuNTQ2di0xLjdIMjIuM1YyLjE4MkgyNHY0LjM2M3ptMCAwdjEwLjRoLTEuN3YtMTAuNFptLTIuNjYzIDExLjM5djEuN2gtMS43di0xLjdaTTI0IDI0SDYuNTQ1di0xLjdIMjIuM3YtMi42NjRIMjRaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3NDI0ZWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTQuMzY0IDQuMzY0VjBoMTcuNDU0djQuMzY0em0wIDEzLjA5SDBWNC4zNjVoNC4zNjR6bTAgMGgxNy40NTR2NC4zNjRINC4zNjRaTTYuNTQ1IDYuNTQ2di0xLjdIMjIuM1YyLjE4MkgyNHY0LjM2M3ptMCAwdjEwLjRoLTEuN3YtMTAuNFptLTIuNjYzIDExLjM5djEuN2gtMS43di0xLjdaTTI0IDI0SDYuNTQ1di0xLjdIMjIuM3YtMi42NjRIMjRaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4zNjQgNC4zNjRWMGgxNy40NTR2NC4zNjR6bTAgMTMuMDlIMFY0LjM2NWg0LjM2NHptMCAwaDE3LjQ1NHY0LjM2NEg0LjM2NFpNNi41NDUgNi41NDZ2LTEuN0gyMi4zVjIuMTgySDI0djQuMzYzem0wIDB2MTAuNGgtMS43di0xMC40Wm0tMi42NjMgMTEuMzl2MS43aC0xLjd2LTEuN1pNMjQgMjRINi41NDV2LTEuN0gyMi4zdi0yLjY2NEgyNFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type CoolifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coolify, brand colour #6B16ED. */
export function CoolifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coolify", style, ...props }: CoolifyLogoProps) {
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

export default CoolifyLogo;
