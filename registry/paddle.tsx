// Paddle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZGRkMzUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMzYzIDcuOTA0di44NDlhMy45NSAzLjk1IDAgMCAxIDMuNjUgMi40MjVjLjE5OC40NzYuMy45ODcuMjk5IDEuNTAyaC43OTFjMC0xLjA0LjQxNi0yLjAzNyAxLjE1Ny0yLjc3MmEzLjk2IDMuOTYgMCAwIDEgMi43OTItMS4xNDlWNy45MWEzLjk2IDMuOTYgMCAwIDEtMy42NS0yLjQyNSAzLjkgMy45IDAgMCAxLS4yOTktMS41MDJoLS43OTFjMCAxLjA0LS40MTYgMi4wMzctMS4xNTcgMi43NzJhMy45NiAzLjk2IDAgMCAxLTIuNzkyIDEuMTQ5TTEzLjEwNSAyLjUxSDYuMzEyVjBoNi43OTNjNC43NzIgMCA4LjUzMiAzLjczNSA4LjUzMiA4LjMxNHMtMy43NiA4LjMxNC04LjUzMiA4LjMxNEg5LjE1NlYyNEg2LjMxMnYtOS44ODJoNi43OTNjMy4zMTkgMCA1LjY4OC0yLjM1MiA1LjY4OC01LjgwNCAwLTMuNDUxLTIuMzctNS44MDQtNS42ODgtNS44MDQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4zNjMgNy45MDR2Ljg0OWEzLjk1IDMuOTUgMCAwIDEgMy42NSAyLjQyNWMuMTk4LjQ3Ni4zLjk4Ny4yOTkgMS41MDJoLjc5MWMwLTEuMDQuNDE2LTIuMDM3IDEuMTU3LTIuNzcyYTMuOTYgMy45NiAwIDAgMSAyLjc5Mi0xLjE0OVY3LjkxYTMuOTYgMy45NiAwIDAgMS0zLjY1LTIuNDI1IDMuOSAzLjkgMCAwIDEtLjI5OS0xLjUwMmgtLjc5MWMwIDEuMDQtLjQxNiAyLjAzNy0xLjE1NyAyLjc3MmEzLjk2IDMuOTYgMCAwIDEtMi43OTIgMS4xNDlNMTMuMTA1IDIuNTFINi4zMTJWMGg2Ljc5M2M0Ljc3MiAwIDguNTMyIDMuNzM1IDguNTMyIDguMzE0cy0zLjc2IDguMzE0LTguNTMyIDguMzE0SDkuMTU2VjI0SDYuMzEydi05Ljg4Mmg2Ljc5M2MzLjMxOSAwIDUuNjg4LTIuMzUyIDUuNjg4LTUuODA0IDAtMy40NTEtMi4zNy01LjgwNC01LjY4OC01LjgwNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
