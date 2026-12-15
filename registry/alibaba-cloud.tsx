// Alibaba Cloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjZhMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTMuOTk2IDQuNTE3aDUuMjkxTDguMDEgNi4zMjQgNC4xNTMgNy41MDZhMS42NyAxLjY3IDAgMCAwLTEuMTY1IDEuNjAxdjUuNzg2YTEuNjcgMS42NyAwIDAgMCAxLjE2NSAxLjZsMy44NTcgMS4xODMgMS4yNzcgMS44MDdIMy45OTZBMy45OTYgMy45OTYgMCAwIDEgMCAxNS40ODdWOC41MTNhMy45OTYgMy45OTYgMCAwIDEgMy45OTYtMy45OTZtMTYuMDA4IDBoLTUuMjkxbDEuMjc3IDEuODA3IDMuODU3IDEuMTgyYy43MTUuMjI3IDEuMTcuODg5IDEuMTY1IDEuNjAxdjUuNzg2YTEuNjcgMS42NyAwIDAgMS0xLjE2NSAxLjZsLTMuODU3IDEuMTgzLTEuMjc3IDEuODA3aDUuMjkxQTMuOTk2IDMuOTk2IDAgMCAwIDI0IDE1LjQ4N1Y4LjUxM2EzLjk5NiAzLjk5NiAwIDAgMC0zLjk5Ni0zLjk5Nm0tNC4wMDcgOC4zNDVIOC4wMDJ2LTEuODA0aDcuOTk1WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNCA0LjUyaDUuMjlMOCA2LjMyIDQuMTUgNy41MUExLjcgMS43IDAgMCAwIDMgOS4xdjUuNzhhMS43IDEuNyAwIDAgMCAxLjE2IDEuNmwzLjg2IDEuMTkgMS4yOCAxLjhINGE0IDQgMCAwIDEtMy45OS00VjguNTJhNCA0IDAgMCAxIDQtNG0xNiAwaC01LjI5TDE2IDYuMzNsMy44NiAxLjE5Yy43MS4yMiAxLjE3Ljg5IDEuMTYgMS42djUuNzhhMS43IDEuNyAwIDAgMS0xLjE2IDEuNkwxNiAxNy42OWwtMS4yOCAxLjhoNS4zYTQgNCAwIDAgMCAzLjk5LTRWOC41MmE0IDQgMCAwIDAtNC00bS00IDguMzVIOHYtMS44aDhaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AlibabaCloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Alibaba Cloud, brand colour #FF6A00. */
export function AlibabaCloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Alibaba Cloud", style, ...props }: AlibabaCloudLogoProps) {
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

export default AlibabaCloudLogo;
