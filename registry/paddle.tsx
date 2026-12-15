// Paddle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZGRkMzUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzYzIDcuOTA0di44NDlhMy45NSAzLjk1IDAgMCAxIDMuNjUgMi40MjVjLjE5OC40NzYuMy45ODcuMjk5IDEuNTAyaC43OTFjMC0xLjA0LjQxNi0yLjAzNyAxLjE1Ny0yLjc3MmEzLjk2IDMuOTYgMCAwIDEgMi43OTItMS4xNDlWNy45MWEzLjk2IDMuOTYgMCAwIDEtMy42NS0yLjQyNSAzLjkgMy45IDAgMCAxLS4yOTktMS41MDJoLS43OTFjMCAxLjA0LS40MTYgMi4wMzctMS4xNTcgMi43NzJhMy45NiAzLjk2IDAgMCAxLTIuNzkyIDEuMTQ5TTEzLjEwNSAyLjUxSDYuMzEyVjBoNi43OTNjNC43NzIgMCA4LjUzMiAzLjczNSA4LjUzMiA4LjMxNHMtMy43NiA4LjMxNC04LjUzMiA4LjMxNEg5LjE1NlYyNEg2LjMxMnYtOS44ODJoNi43OTNjMy4zMTkgMCA1LjY4OC0yLjM1MiA1LjY4OC01LjgwNCAwLTMuNDUxLTIuMzctNS44MDQtNS42ODgtNS44MDQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4zNiA3Ljl2Ljg1YTQgNCAwIDAgMSAzLjY1IDIuNDNxLjMuNzIuMyAxLjVoLjhhNCA0IDAgMCAxIDEuMTUtMi43NyA0IDQgMCAwIDEgMi44LTEuMTVWNy45QTQgNCAwIDAgMSA3LjQgNS40OWE0IDQgMCAwIDEtLjMtMS41aC0uNzlhNCA0IDAgMCAxLTEuMTUgMi43NyA0IDQgMCAwIDEtMi44IDEuMTRtMTAuNzUtNS4zOUg2LjNWMGg2LjhjNC43NyAwIDguNTMgMy43NCA4LjUzIDguMzFzLTMuNzYgOC4zMi04LjUzIDguMzJIOS4xNlYyNEg2LjN2LTkuODhoNi44YzMuMzEgMCA1LjY4LTIuMzUgNS42OC01LjggMC0zLjQ2LTIuMzctNS44MS01LjY4LTUuODEiLz48L3N2Zz4K\") center / contain no-repeat";

export type PaddleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Paddle, brand colour #FDDD35. */
export function PaddleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Paddle", style, ...props }: PaddleLogoProps) {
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

export default PaddleLogo;
