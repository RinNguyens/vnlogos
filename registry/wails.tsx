// Wails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNkZjAwMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE5LjY3IDUuMjUyLTcuODU2IDUuMDM5LS4zNjktLjQ1OS04LjY5LS4yODMgMS44OTEgMS45MDQgNS4yMjEuMTA2IDEuNjMgMS42NTYtNS44NzguNjYyIDEuNzcgMS43ODMgNS4zNC0xLjE4NS4wMDMtLjAwNi45OTMgMS4xNjgtMy4wNzkgMy4xMSA3LjM5OS4wMDEtMS41ODItNS4wMDIgMi4yMDkgMy4xNEgyNGwtNS4zODUtMi40MTVoNC4xMjFsLTUuMzg0LTIuNDE4aDQuMTE3TDE2LjI5NyA5LjczbDEuMDg4LTEuNDQzIDQuMDktMS4wNzYtMy40NjcuMjQ4em0tMy42MzUgMi4zMjItNi4wMzkuNDMgMS40NTUgMS44MjYgMS44MTMtLjQ3NnptLS4yNTIgMi44NC0uODYgMS4xNDUtLjAwMS0uMDAyLjE1NC0uMjA1ek0wIDEyLjJsNS42MTUgMS4wMzMtMS4wMTctMS4wMjd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTkuNjcgNS4yNTItNy44NTYgNS4wMzktLjM2OS0uNDU5LTguNjktLjI4MyAxLjg5MSAxLjkwNCA1LjIyMS4xMDYgMS42MyAxLjY1Ni01Ljg3OC42NjIgMS43NyAxLjc4MyA1LjM0LTEuMTg1LjAwMy0uMDA2Ljk5MyAxLjE2OC0zLjA3OSAzLjExIDcuMzk5LjAwMS0xLjU4Mi01LjAwMiAyLjIwOSAzLjE0SDI0bC01LjM4NS0yLjQxNWg0LjEyMWwtNS4zODQtMi40MThoNC4xMTdMMTYuMjk3IDkuNzNsMS4wODgtMS40NDMgNC4wOS0xLjA3Ni0zLjQ2Ny4yNDh6bS0zLjYzNSAyLjMyMi02LjAzOS40MyAxLjQ1NSAxLjgyNiAxLjgxMy0uNDc2em0tLjI1MiAyLjg0LS44NiAxLjE0NS0uMDAxLS4wMDIuMTU0LS4yMDV6TTAgMTIuMmw1LjYxNSAxLjAzMy0xLjAxNy0xLjAyN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type WailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Wails, brand colour #DF0000. */
export function WailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Wails", style, ...props }: WailsLogoProps) {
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

export default WailsLogo;
