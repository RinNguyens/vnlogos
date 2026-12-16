// Snapcraft logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlOTU0MjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMTcgMTEuMzRhLjEuMSAwIDAgMC0uMTcuMDJsLTYuMjUgMTIuMWEuMS4xIDAgMCAwIC4wNC4xNHEuMDcuMDUuMTMtLjAxbDguOS05LjExYS4xLjEgMCAwIDAgMC0uMTV6bTkuNzYtMy41MkwuMTUuMzlDLjA1LjM1LS4wNS40OC4wMy41NmwxMi4wMyAxMi44Ny4wOC4wNC4wNy0uMDMgNS43NS01LjQ1YS4xLjEgMCAwIDAtLjAzLS4xN202LjA1LjU0LTIuMi00LjRhLjIuMiAwIDAgMC0uMTgtLjEyaC04Ljc3YS4yMS4yMSAwIDAgMC0uMDguNGwxMC45NiA0LjQxYS4yMS4yMSAwIDAgMCAuMjctLjI5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4xNyAxMS4zNGEuMS4xIDAgMCAwLS4xNy4wMmwtNi4yNSAxMi4xYS4xLjEgMCAwIDAgLjA0LjE0cS4wNy4wNS4xMy0uMDFsOC45LTkuMTFhLjEuMSAwIDAgMCAwLS4xNXptOS43Ni0zLjUyTC4xNS4zOUMuMDUuMzUtLjA1LjQ4LjAzLjU2bDEyLjAzIDEyLjg3LjA4LjA0LjA3LS4wMyA1Ljc1LTUuNDVhLjEuMSAwIDAgMC0uMDMtLjE3bTYuMDUuNTQtMi4yLTQuNGEuMi4yIDAgMCAwLS4xOC0uMTJoLTguNzdhLjIxLjIxIDAgMCAwLS4wOC40bDEwLjk2IDQuNDFhLjIxLjIxIDAgMCAwIC4yNy0uMjkiLz48L3N2Zz4K\") center / contain no-repeat";

export type SnapcraftLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Snapcraft, brand colour #E95420. */
export function SnapcraftLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Snapcraft", style, ...props }: SnapcraftLogoProps) {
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

export default SnapcraftLogo;
