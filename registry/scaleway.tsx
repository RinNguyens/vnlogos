// Scaleway logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZjA1OTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjYwNSAxMS4xMXY1LjcyYTEuNzcgMS43NyAwIDAgMS0xLjU0IDEuNjloLTRhMS40MyAxLjQzIDAgMCAxLTEuMzEtMS4yMiAxIDEgMCAwIDEgMC0uMTggMS4zNyAxLjM3IDAgMCAxIDEuMzctMS4zNmgxLjc0YTEgMSAwIDAgMCAxLTF2LTMuNjJhMS40IDEuNCAwIDAgMSAxLjE4LTEuMzloLjE3YTEuMzcgMS4zNyAwIDAgMSAxLjM5IDEuMzZtLTYuNDYgMS43NFY5LjI2YTEgMSAwIDAgMSAxLTFoMS44NWExLjM3IDEuMzcgMCAwIDAgMS4zNy0xLjM3IDEgMSAwIDAgMCAwLS4xNyAxLjQ1IDEuNDUgMCAwIDAtMS40MS0xLjJoLTMuOTZhMS44MSAxLjgxIDAgMCAwLTEuNTggMS42NnY1LjdhMS4zNyAxLjM3IDAgMCAwIDEuMzcgMS4zN2guMjFhMS40IDEuNCAwIDAgMCAxLjE1LTEuNG0xMi00LjI5VjIwYTQuNTMgNC41MyAwIDAgMS00LjE1IDRoLTcuNThhOC41NyA4LjU3IDAgMCAxLTguNTYtOC41N1Y0LjU0QTQuNTQgNC41NCAwIDAgMSA2LjM5NSAwaDcuMThhOC41NiA4LjU2IDAgMCAxIDguNTYgOC41NnptLTIuNzQgMGE1LjgzIDUuODMgMCAwIDAtNS44Mi01LjgyaC03LjE5YTEuNzkgMS43OSAwIDAgMC0xLjggMS44djEwLjg5YTUuODMgNS44MyAwIDAgMCA1LjgyIDUuOGg3LjQ0YTEuNzkgMS43OSAwIDAgMCAxLjU0LTEuNDh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZDA4ZjIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjYwNSAxMS4xMXY1LjcyYTEuNzcgMS43NyAwIDAgMS0xLjU0IDEuNjloLTRhMS40MyAxLjQzIDAgMCAxLTEuMzEtMS4yMiAxIDEgMCAwIDEgMC0uMTggMS4zNyAxLjM3IDAgMCAxIDEuMzctMS4zNmgxLjc0YTEgMSAwIDAgMCAxLTF2LTMuNjJhMS40IDEuNCAwIDAgMSAxLjE4LTEuMzloLjE3YTEuMzcgMS4zNyAwIDAgMSAxLjM5IDEuMzZtLTYuNDYgMS43NFY5LjI2YTEgMSAwIDAgMSAxLTFoMS44NWExLjM3IDEuMzcgMCAwIDAgMS4zNy0xLjM3IDEgMSAwIDAgMCAwLS4xNyAxLjQ1IDEuNDUgMCAwIDAtMS40MS0xLjJoLTMuOTZhMS44MSAxLjgxIDAgMCAwLTEuNTggMS42NnY1LjdhMS4zNyAxLjM3IDAgMCAwIDEuMzcgMS4zN2guMjFhMS40IDEuNCAwIDAgMCAxLjE1LTEuNG0xMi00LjI5VjIwYTQuNTMgNC41MyAwIDAgMS00LjE1IDRoLTcuNThhOC41NyA4LjU3IDAgMCAxLTguNTYtOC41N1Y0LjU0QTQuNTQgNC41NCAwIDAgMSA2LjM5NSAwaDcuMThhOC41NiA4LjU2IDAgMCAxIDguNTYgOC41NnptLTIuNzQgMGE1LjgzIDUuODMgMCAwIDAtNS44Mi01LjgyaC03LjE5YTEuNzkgMS43OSAwIDAgMC0xLjggMS44djEwLjg5YTUuODMgNS44MyAwIDAgMCA1LjgyIDUuOGg3LjQ0YTEuNzkgMS43OSAwIDAgMCAxLjU0LTEuNDh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNjA1IDExLjExdjUuNzJhMS43NyAxLjc3IDAgMCAxLTEuNTQgMS42OWgtNGExLjQzIDEuNDMgMCAwIDEtMS4zMS0xLjIyIDEgMSAwIDAgMSAwLS4xOCAxLjM3IDEuMzcgMCAwIDEgMS4zNy0xLjM2aDEuNzRhMSAxIDAgMCAwIDEtMXYtMy42MmExLjQgMS40IDAgMCAxIDEuMTgtMS4zOWguMTdhMS4zNyAxLjM3IDAgMCAxIDEuMzkgMS4zNm0tNi40NiAxLjc0VjkuMjZhMSAxIDAgMCAxIDEtMWgxLjg1YTEuMzcgMS4zNyAwIDAgMCAxLjM3LTEuMzcgMSAxIDAgMCAwIDAtLjE3IDEuNDUgMS40NSAwIDAgMC0xLjQxLTEuMmgtMy45NmExLjgxIDEuODEgMCAwIDAtMS41OCAxLjY2djUuN2ExLjM3IDEuMzcgMCAwIDAgMS4zNyAxLjM3aC4yMWExLjQgMS40IDAgMCAwIDEuMTUtMS40bTEyLTQuMjlWMjBhNC41MyA0LjUzIDAgMCAxLTQuMTUgNGgtNy41OGE4LjU3IDguNTcgMCAwIDEtOC41Ni04LjU3VjQuNTRBNC41NCA0LjU0IDAgMCAxIDYuMzk1IDBoNy4xOGE4LjU2IDguNTYgMCAwIDEgOC41NiA4LjU2em0tMi43NCAwYTUuODMgNS44MyAwIDAgMC01LjgyLTUuODJoLTcuMTlhMS43OSAxLjc5IDAgMCAwLTEuOCAxLjh2MTAuODlhNS44MyA1LjgzIDAgMCAwIDUuODIgNS44aDcuNDRhMS43OSAxLjc5IDAgMCAwIDEuNTQtMS40OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ScalewayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Scaleway, brand colour #4F0599. */
export function ScalewayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Scaleway", style, ...props }: ScalewayLogoProps) {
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

export default ScalewayLogo;
