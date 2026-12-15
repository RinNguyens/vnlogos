// Adyen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYWJmNTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjY1IDkuODh2Mi45NGMwIC4xMy4xLjI0LjI0LjI0aC40NlY5Ljg4aDEuNzd2NS4xNWMwIC40Ny0uMzguODUtLjg1Ljg1SDkuOTR2LTEuMjNoMi40MXYtLjUzaC0xLjYyYS44NS44NSAwIDAgMS0uODUtLjg1VjkuODh6bS04LjI2IDBjLjQ3IDAgLjg1LjM4Ljg1Ljg1djMuMzlILjg1YS44NS44NSAwIDAgMS0uODUtLjg1di0uOTVjMC0uNDcuMzgtLjg1Ljg1LS44NWguOTJ2MS4zNWMwIC4xMy4xLjI0LjI0LjI0aC40NnYtMS44OGEuMjQuMjQgMCAwIDAtLjI0LS4yNEguMDZWOS44OFptNS43OS0xLjc2djZINS43OWEuODUuODUgMCAwIDEtLjg1LS44NXYtMi41NGMwLS40Ny4zOC0uODUuODUtLjg1aC45MnYyLjk0YzAgLjEzLjEuMjQuMjQuMjRoLjQ2VjguMTJ6bTkuMDMgMS43NmEuODUuODUgMCAwIDEgLjg1Ljg1di45NWMwIC40Ny0uMzguODUtLjg1Ljg1aC0uOTJ2LTEuMzVhLjI0LjI0IDAgMCAwLS4yNC0uMjRoLS40NnYxLjg4YzAgLjEzLjEuMjQuMjQuMjRIMTl2MS4wNmgtMy4zM2EuODUuODUgMCAwIDEtLjg1LS44NVY5Ljg4Wm00Ljk0IDBhLjg1Ljg1IDAgMCAxIC44NS44NXYzLjM5aC0xLjc2di0yLjk0YS4yNC4yNCAwIDAgMC0uMjUtLjI0aC0uNDZ2My4xOGgtMS43NlY5Ljg4WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNjUgOS44OHYyLjk0YzAgLjEzLjEuMjQuMjQuMjRoLjQ2VjkuODhoMS43N3Y1LjE1YzAgLjQ3LS4zOC44NS0uODUuODVIOS45NHYtMS4yM2gyLjQxdi0uNTNoLTEuNjJhLjg1Ljg1IDAgMCAxLS44NS0uODVWOS44OHptLTguMjYgMGMuNDcgMCAuODUuMzguODUuODV2My4zOUguODVhLjg1Ljg1IDAgMCAxLS44NS0uODV2LS45NWMwLS40Ny4zOC0uODUuODUtLjg1aC45MnYxLjM1YzAgLjEzLjEuMjQuMjQuMjRoLjQ2di0xLjg4YS4yNC4yNCAwIDAgMC0uMjQtLjI0SC4wNlY5Ljg4Wm01Ljc5LTEuNzZ2Nkg1Ljc5YS44NS44NSAwIDAgMS0uODUtLjg1di0yLjU0YzAtLjQ3LjM4LS44NS44NS0uODVoLjkydjIuOTRjMCAuMTMuMS4yNC4yNC4yNGguNDZWOC4xMnptOS4wMyAxLjc2YS44NS44NSAwIDAgMSAuODUuODV2Ljk1YzAgLjQ3LS4zOC44NS0uODUuODVoLS45MnYtMS4zNWEuMjQuMjQgMCAwIDAtLjI0LS4yNGgtLjQ2djEuODhjMCAuMTMuMS4yNC4yNC4yNEgxOXYxLjA2aC0zLjMzYS44NS44NSAwIDAgMS0uODUtLjg1VjkuODhabTQuOTQgMGEuODUuODUgMCAwIDEgLjg1Ljg1djMuMzloLTEuNzZ2LTIuOTRhLjI0LjI0IDAgMCAwLS4yNS0uMjRoLS40NnYzLjE4aC0xLjc2VjkuODhaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AdyenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adyen, brand colour #0ABF53. */
export function AdyenLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adyen", style, ...props }: AdyenLogoProps) {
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

export default AdyenLogo;
