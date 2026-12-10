// Google Sheets logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNGE4NTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjMxOCAxMi41NDVINy45MXYtMS45MDloMy40MXYxLjkxek0xNC43MjggMHY2aDZ6bTEuMzYzIDEwLjYzNmgtMy40MXYxLjkxaDMuNDF6bTAgMy4yNzNoLTMuNDF2MS45MWgzLjQxek0yMC43MjcgNi41djE1Ljg2NGMwIC45MDQtLjczMiAxLjYzNi0xLjYzNiAxLjYzNkg0LjkwOWExLjYzNiAxLjYzNiAwIDAgMS0xLjYzNi0xLjYzNlYxLjYzNkMzLjI3My43MzIgNC4wMDUgMCA0LjkwOSAwaDkuMzE4djYuNXptLTMuMjczIDIuNzczSDYuNTQ1djcuOTA5aDEwLjkxdi03Ljkxem0tNi4xMzYgNC42MzZINy45MXYxLjkxaDMuNDF2LTEuOTF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMzE4IDEyLjU0NUg3Ljkxdi0xLjkwOWgzLjQxdjEuOTF6TTE0LjcyOCAwdjZoNnptMS4zNjMgMTAuNjM2aC0zLjQxdjEuOTFoMy40MXptMCAzLjI3M2gtMy40MXYxLjkxaDMuNDF6TTIwLjcyNyA2LjV2MTUuODY0YzAgLjkwNC0uNzMyIDEuNjM2LTEuNjM2IDEuNjM2SDQuOTA5YTEuNjM2IDEuNjM2IDAgMCAxLTEuNjM2LTEuNjM2VjEuNjM2QzMuMjczLjczMiA0LjAwNSAwIDQuOTA5IDBoOS4zMTh2Ni41em0tMy4yNzMgMi43NzNINi41NDV2Ny45MDloMTAuOTF2LTcuOTF6bS02LjEzNiA0LjYzNkg3LjkxdjEuOTFoMy40MXYtMS45MXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GooglesheetsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Sheets, brand colour #34A853. */
export function GooglesheetsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Sheets", style, ...props }: GooglesheetsLogoProps) {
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

export default GooglesheetsLogo;
