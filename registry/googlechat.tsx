// Google Chat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNGE4NTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuNjM3IDBDLjczMyAwIDAgLjczMyAwIDEuNjM3djE2LjVjMCAuOTA0LjczMyAxLjYzNiAxLjYzNyAxLjYzNmgzLjk1NXYzLjMyM2MwIC44MDQuOTcgMS4yMDcgMS41MzkuNjM4bDMuOTYzLTMuOTZoMTEuMjdjLjkwMyAwIDEuNjM2LS43MzMgMS42MzYtMS42MzdWNS41OTJMMTguNDA4IDBabTMuOTU1IDUuNTkyaDEyLjgxNnY4LjU5SDguNDU1bC0yLjg2MyAyLjg2M1oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS42MzcgMEMuNzMzIDAgMCAuNzMzIDAgMS42Mzd2MTYuNWMwIC45MDQuNzMzIDEuNjM2IDEuNjM3IDEuNjM2aDMuOTU1djMuMzIzYzAgLjgwNC45NyAxLjIwNyAxLjUzOS42MzhsMy45NjMtMy45NmgxMS4yN2MuOTAzIDAgMS42MzYtLjczMyAxLjYzNi0xLjYzN1Y1LjU5MkwxOC40MDggMFptMy45NTUgNS41OTJoMTIuODE2djguNTlIOC40NTVsLTIuODYzIDIuODYzWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GooglechatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Chat, brand colour #34A853. */
export function GooglechatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Chat", style, ...props }: GooglechatLogoProps) {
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

export default GooglechatLogo;
