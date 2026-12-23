// Beam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJlYW0tYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzJkNWVkYyIvPjxnIGNsaXAtcGF0aD0idXJsKCNiZWFtLWMpIj48cGF0aCBmaWxsPSIjZWM0NTBkIiBkPSJNMTUuOCA2NC4yQTEyNiAxMjYgMCAwIDAgMCAxMjMuN3YyLjVoMjUwdi0yLjVBMTI3IDEyNyAwIDAgMCAyMzIuNCA2MWwtMS4yLjYtMSAuOEgxOS44bC0xLS43LTEuMi0uOHoiLz48cGF0aCBmaWxsPSIjZmZhNTBhIiBkPSJNMCAxMjdjMCAxOS40IDYgNDEuNiAxNi4zIDU5LjcgMS44IDMuMyAxLjkgMy4zIDIuOSAyLjYgMS0uOSAyMTAuNi0uOSAyMTEuNiAwIDEgLjcgMSAuNiAyLjktMi42QTEyNiAxMjYgMCAwIDAgMjUwIDEyN3YtMkgweiIvPjxwYXRoIGZpbGw9IiMxMGEzNWQiIGQ9Im0xOC44IDE4OC4zLTEgLjggNC4xIDYuN2ExMjUgMTI1IDAgMCAwIDIxMC40LTYuN2wtMS4xLS44LTEtLjhIMTkuOHoiLz48L2c+PC9zdmc+Cg==";

export type BeamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Beam, brand colour #FFA50A. */
export function BeamLogo({ size = 48, alt = "Beam", style, ...props }: BeamLogoProps) {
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

export default BeamLogo;
