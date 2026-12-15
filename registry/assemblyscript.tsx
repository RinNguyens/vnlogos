// AssemblyScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDdhY2MiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwaC05LjIyYzAgMS40LTEuMDQgMi44MS0yLjc2IDIuODFBMi43NyAyLjc3IDAgMCAxIDkuMjMgMHptMTguMiAxMC45NXExLjA2IDAgMS44Mi40Ljc4LjQgMS4zMyAxLjM3bC0xLjcyIDEuMXEtLjI5LS41LS42Mi0uNzJhMS40IDEuNCAwIDAgMC0uOC0uMjJxLS41IDAtLjc4LjI3YTEgMSAwIDAgMC0uMjkuNjhxMCAuNS4zMi43Ny4zMy4yNiAxLjA1LjU3bC41NS4yNHEuNzEuMyAxLjI1LjYzLjU1LjMyLjkyLjczYTMgMyAwIDAgMSAuNTcuOTJxLjIuNS4yIDEuMmEzIDMgMCAwIDEtLjI4IDEuMzNxLS4yNy41Ny0uNzYuOTdhMyAzIDAgMCAxLTEuMTcuNnEtLjY3LjE5LTEuNDYuMTlhNSA1IDAgMCAxLTEuNC0uMTggNSA1IDAgMCAxLTEuMTUtLjQ3IDQgNCAwIDAgMS0uODgtLjcxIDUgNSAwIDAgMS0uNi0uOWwxLjgtMS4wNXEuMzYuNTkuODYuOTd0MS4zMy4zOHEuNjkgMCAxLjA5LS4zLjQtLjMyLjQtLjggMC0uNTctLjQyLS44NS0uNDMtLjI5LTEuMTktLjYybC0uNTUtLjI0YTggOCAwIDAgMS0xLjEtLjU1IDQgNCAwIDAgMS0uODMtLjcgMyAzIDAgMCAxLS41NC0uOSAzIDMgMCAwIDEtLjE5LTEuMTkgMyAzIDAgMCAxIC4yMi0xLjE1IDMgMyAwIDAgMSAuNjUtLjkzcS40My0uNCAxLjAzLS42MnQxLjM1LS4yMnptLTguOC4wM2guMmw0LjkyIDEwLjg2aC0yLjMzbC0uNS0xLjIySDcuMzJsLS41IDEuMjJINC42NnptLjA3IDMuOTktLjIuNy0uMjEuNjQtLjIyLjU5LS43OCAxLjg3aDIuODRsLS43OC0xLjg3LS4yNC0uNjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjBoLTkuMjJjMCAxLjQtMS4wNCAyLjgxLTIuNzYgMi44MUEyLjc3IDIuNzcgMCAwIDEgOS4yMyAwem0xOC4yIDEwLjk1cTEuMDYgMCAxLjgyLjQuNzguNCAxLjMzIDEuMzdsLTEuNzIgMS4xcS0uMjktLjUtLjYyLS43MmExLjQgMS40IDAgMCAwLS44LS4yMnEtLjUgMC0uNzguMjdhMSAxIDAgMCAwLS4yOS42OHEwIC41LjMyLjc3LjMzLjI2IDEuMDUuNTdsLjU1LjI0cS43MS4zIDEuMjUuNjMuNTUuMzIuOTIuNzNhMyAzIDAgMCAxIC41Ny45MnEuMi41LjIgMS4yYTMgMyAwIDAgMS0uMjggMS4zM3EtLjI3LjU3LS43Ni45N2EzIDMgMCAwIDEtMS4xNy42cS0uNjcuMTktMS40Ni4xOWE1IDUgMCAwIDEtMS40LS4xOCA1IDUgMCAwIDEtMS4xNS0uNDcgNCA0IDAgMCAxLS44OC0uNzEgNSA1IDAgMCAxLS42LS45bDEuOC0xLjA1cS4zNi41OS44Ni45N3QxLjMzLjM4cS42OSAwIDEuMDktLjMuNC0uMzIuNC0uOCAwLS41Ny0uNDItLjg1LS40My0uMjktMS4xOS0uNjJsLS41NS0uMjRhOCA4IDAgMCAxLTEuMS0uNTUgNCA0IDAgMCAxLS44My0uNyAzIDMgMCAwIDEtLjU0LS45IDMgMyAwIDAgMS0uMTktMS4xOSAzIDMgMCAwIDEgLjIyLTEuMTUgMyAzIDAgMCAxIC42NS0uOTNxLjQzLS40IDEuMDMtLjYydDEuMzUtLjIyem0tOC44LjAzaC4ybDQuOTIgMTAuODZoLTIuMzNsLS41LTEuMjJINy4zMmwtLjUgMS4yMkg0LjY2em0uMDcgMy45OS0uMi43LS4yMS42NC0uMjIuNTktLjc4IDEuODdoMi44NGwtLjc4LTEuODctLjI0LS42M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type AssemblyscriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AssemblyScript, brand colour #007ACC. */
export function AssemblyscriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AssemblyScript", style, ...props }: AssemblyscriptLogoProps) {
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

export default AssemblyscriptLogo;
