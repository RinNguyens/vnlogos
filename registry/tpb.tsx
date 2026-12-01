// TPBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/png;base64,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";
const mask = color;

export type TpbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** TPBank wordmark, brand colour #573380. The colour logo is made for light backgrounds. */
export function TpbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "TPBank", style, ...props }: TpbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 4.438), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default TpbLogo;
