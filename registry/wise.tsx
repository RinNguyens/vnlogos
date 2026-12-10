// Wise logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5ZmU4NzAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuNDg4IDcuNDY5IDAgMTUuMDVoMTEuNTg1bDEuMzAxLTMuNTc2SDcuOTIybDMuMDMzLTMuNTA3LjAxLS4wOTJMOC45OTMgNC40OGg4Ljg3M2wtNi44NzggMTguOTI1aDQuNzA2TDI0IC41OTVIMi41NDN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi40ODggNy40NjkgMCAxNS4wNWgxMS41ODVsMS4zMDEtMy41NzZINy45MjJsMy4wMzMtMy41MDcuMDEtLjA5Mkw4Ljk5MyA0LjQ4aDguODczbC02Ljg3OCAxOC45MjVoNC43MDZMMjQgLjU5NUgyLjU0M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type WiseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wise, brand colour #9FE870. */
export function WiseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wise", style, ...props }: WiseLogoProps) {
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

export default WiseLogo;
