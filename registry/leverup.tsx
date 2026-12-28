// LeverUp logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjY2YwIiByeD0iMTQiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMzYuOTYgMjAuMjF2MjUuM2E5LjcgOS43IDAgMCAxLTkuNyA5LjdWMzQuMDZhNC4zIDQuMyAwIDAgMC00LjMtNC4zem0tMTUgMTR2MTEuM2E5LjcgOS43IDAgMCAxLTkuNyA5Ljd2LTcuMjRhNC4zIDQuMyAwIDAgMC00LjMtNC4zem0zMC0yN3YzOC4zYTkuNyA5LjcgMCAwIDEtOS43IDkuN3YtMzQuM2E0LjMgNC4zIDAgMCAwLTQuMy00LjN6Ii8+PC9zdmc+Cg==";

export type LeverupLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** LeverUp, brand colour #CCFF00. */
export function LeverupLogo({ size = 48, alt = "LeverUp", style, ...props }: LeverupLogoProps) {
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

export default LeverupLogo;
