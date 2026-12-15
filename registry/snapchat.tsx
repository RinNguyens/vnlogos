// Snapchat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NDkyMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjIuOGMxIDAgNC4zNS4yNyA1Ljk0IDMuODEuNTIgMS4yLjQgMy4yMi4zIDQuODV2LjA2bC0uMDQuNTFxLjExLjA5LjQuMS40Ni0uMDQgMS4wNC0uMzFhMSAxIDAgMCAxIC40Ni0uMXEuMjggMCAuNS4wOWMuNDYuMTUuNzQuNDguNzQuODNxLjAzLjY4LTEuMjEgMS4xN2wtLjM0LjEyYy0uNDUuMTQtMS4xNC4zNi0xLjM0LjgxcS0uMTQuMzQuMTIuODdsLjAyLjAxYy4wNi4xNCAxLjUyIDMuNDggNC43OSA0LjAyYS41LjUgMCAwIDEgLjQyLjVsLS4wNS4yM3EtLjM1Ljg1LTMuMTQgMS4yN2MtLjA2LjEtLjEyLjM4LS4xNy41N3EtLjA0LjI2LS4xMy41Ni0uMTIuNC0uNTYuNGgtLjAzYTMgMyAwIDAgMS0uNTMtLjA3IDYgNiAwIDAgMC0xLjI4LS4xNHEtLjQ1IDAtLjkuMDhjLS42LjEtMS4xMy40Ni0xLjczLjg4LS44Ni42LTEuODMgMS4yOS0zLjMgMS4yOWwtLjE4LS4wMmgtLjE1YTUuMyA1LjMgMCAwIDEtMy4yNy0xLjI4Yy0uNi0uNDItMS4xMS0uNzgtMS43MS0uODlhNyA3IDAgMCAwLS45My0uMDdjLS41NCAwLS45Ni4wOS0xLjI3LjE1YTMgMyAwIDAgMS0uNTQuMDdjLS4zOCAwLS41Mi0uMjItLjU4LS40MnEtLjEtLjMtLjE0LS41N2MtLjA1LS4xOC0uMS0uNS0uMTctLjU3US40IDE5LjI3LjA2IDE4LjRMMCAxOC4xN2EuNS41IDAgMCAxIC40Mi0uNWMzLjI2LS41NSA0LjczLTMuODkgNC44LTQuMDN2LS4wM3EuMjgtLjUyLjEzLS44NmMtLjItLjQ0LS44OS0uNjYtMS4zNC0uODFsLS4zNC0uMTJjLTEuMS0uNDQtMS4yNi0uOTMtMS4yLTEuMjguMS0uNDcuNjgtLjc5IDEuMTctLjc5cS4yMiAwIC4zOC4wOC42NC4zIDEuMS4zLjM2LS4wMi40Ny0uMTFsLS4wNC0uNTdjLS4xLTEuNjItLjIzLTMuNjUuMy00Ljg0QTYuMyA2LjMgMCAwIDEgMTEuNzMuOGguNDh6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZjMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjIuOGMxIDAgNC4zNS4yNyA1Ljk0IDMuODEuNTIgMS4yLjQgMy4yMi4zIDQuODV2LjA2bC0uMDQuNTFxLjExLjA5LjQuMS40Ni0uMDQgMS4wNC0uMzFhMSAxIDAgMCAxIC40Ni0uMXEuMjggMCAuNS4wOWMuNDYuMTUuNzQuNDguNzQuODNxLjAzLjY4LTEuMjEgMS4xN2wtLjM0LjEyYy0uNDUuMTQtMS4xNC4zNi0xLjM0LjgxcS0uMTQuMzQuMTIuODdsLjAyLjAxYy4wNi4xNCAxLjUyIDMuNDggNC43OSA0LjAyYS41LjUgMCAwIDEgLjQyLjVsLS4wNS4yM3EtLjM1Ljg1LTMuMTQgMS4yN2MtLjA2LjEtLjEyLjM4LS4xNy41N3EtLjA0LjI2LS4xMy41Ni0uMTIuNC0uNTYuNGgtLjAzYTMgMyAwIDAgMS0uNTMtLjA3IDYgNiAwIDAgMC0xLjI4LS4xNHEtLjQ1IDAtLjkuMDhjLS42LjEtMS4xMy40Ni0xLjczLjg4LS44Ni42LTEuODMgMS4yOS0zLjMgMS4yOWwtLjE4LS4wMmgtLjE1YTUuMyA1LjMgMCAwIDEtMy4yNy0xLjI4Yy0uNi0uNDItMS4xMS0uNzgtMS43MS0uODlhNyA3IDAgMCAwLS45My0uMDdjLS41NCAwLS45Ni4wOS0xLjI3LjE1YTMgMyAwIDAgMS0uNTQuMDdjLS4zOCAwLS41Mi0uMjItLjU4LS40MnEtLjEtLjMtLjE0LS41N2MtLjA1LS4xOC0uMS0uNS0uMTctLjU3US40IDE5LjI3LjA2IDE4LjRMMCAxOC4xN2EuNS41IDAgMCAxIC40Mi0uNWMzLjI2LS41NSA0LjczLTMuODkgNC44LTQuMDN2LS4wM3EuMjgtLjUyLjEzLS44NmMtLjItLjQ0LS44OS0uNjYtMS4zNC0uODFsLS4zNC0uMTJjLTEuMS0uNDQtMS4yNi0uOTMtMS4yLTEuMjguMS0uNDcuNjgtLjc5IDEuMTctLjc5cS4yMiAwIC4zOC4wOC42NC4zIDEuMS4zLjM2LS4wMi40Ny0uMTFsLS4wNC0uNTdjLS4xLTEuNjItLjIzLTMuNjUuMy00Ljg0QTYuMyA2LjMgMCAwIDEgMTEuNzMuOGguNDh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMi44YzEgMCA0LjM1LjI3IDUuOTQgMy44MS41MiAxLjIuNCAzLjIyLjMgNC44NXYuMDZsLS4wNC41MXEuMTEuMDkuNC4xLjQ2LS4wNCAxLjA0LS4zMWExIDEgMCAwIDEgLjQ2LS4xcS4yOCAwIC41LjA5Yy40Ni4xNS43NC40OC43NC44M3EuMDMuNjgtMS4yMSAxLjE3bC0uMzQuMTJjLS40NS4xNC0xLjE0LjM2LTEuMzQuODFxLS4xNC4zNC4xMi44N2wuMDIuMDFjLjA2LjE0IDEuNTIgMy40OCA0Ljc5IDQuMDJhLjUuNSAwIDAgMSAuNDIuNWwtLjA1LjIzcS0uMzUuODUtMy4xNCAxLjI3Yy0uMDYuMS0uMTIuMzgtLjE3LjU3cS0uMDQuMjYtLjEzLjU2LS4xMi40LS41Ni40aC0uMDNhMyAzIDAgMCAxLS41My0uMDcgNiA2IDAgMCAwLTEuMjgtLjE0cS0uNDUgMC0uOS4wOGMtLjYuMS0xLjEzLjQ2LTEuNzMuODgtLjg2LjYtMS44MyAxLjI5LTMuMyAxLjI5bC0uMTgtLjAyaC0uMTVhNS4zIDUuMyAwIDAgMS0zLjI3LTEuMjhjLS42LS40Mi0xLjExLS43OC0xLjcxLS44OWE3IDcgMCAwIDAtLjkzLS4wN2MtLjU0IDAtLjk2LjA5LTEuMjcuMTVhMyAzIDAgMCAxLS41NC4wN2MtLjM4IDAtLjUyLS4yMi0uNTgtLjQycS0uMS0uMy0uMTQtLjU3Yy0uMDUtLjE4LS4xLS41LS4xNy0uNTdRLjQgMTkuMjcuMDYgMTguNEwwIDE4LjE3YS41LjUgMCAwIDEgLjQyLS41YzMuMjYtLjU1IDQuNzMtMy44OSA0LjgtNC4wM3YtLjAzcS4yOC0uNTIuMTMtLjg2Yy0uMi0uNDQtLjg5LS42Ni0xLjM0LS44MWwtLjM0LS4xMmMtMS4xLS40NC0xLjI2LS45My0xLjItMS4yOC4xLS40Ny42OC0uNzkgMS4xNy0uNzlxLjIyIDAgLjM4LjA4LjY0LjMgMS4xLjMuMzYtLjAyLjQ3LS4xMWwtLjA0LS41N2MtLjEtMS42Mi0uMjMtMy42NS4zLTQuODRBNi4zIDYuMyAwIDAgMSAxMS43My44aC40OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SnapchatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Snapchat, brand colour #FFFC00. */
export function SnapchatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Snapchat", style, ...props }: SnapchatLogoProps) {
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

export default SnapchatLogo;
