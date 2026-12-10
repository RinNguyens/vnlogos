// Adyen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYWJmNTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjY0NyA5Ljg4MnYyLjkzNGMwIC4xMzQuMTA5LjI0My4yNDMuMjQzaC40NjNWOS44ODJoMS43NjV2NS4xNWMwIC40Ny0uMzguODUtLjg1Ljg1SDkuOTQzdi0xLjIzNWgyLjQxdi0uNTNoLTEuNjIxYS44NS44NSAwIDAgMS0uODUtLjg0OVY5Ljg4MnptLTguMjYxIDBjLjQ2OSAwIC44NS4zOC44NS44NXYzLjM4NkguODVhLjg1Ljg1IDAgMCAxLS44NS0uODV2LS45NDhjMC0uNDY5LjM4LS44NS44NS0uODVoLjkxNXYxLjM0NmMwIC4xMzQuMTA4LjI0My4yNDIuMjQzaC40NjR2LTEuODc1YS4yNDMuMjQzIDAgMCAwLS4yNDMtLjI0M0guMDZWOS44ODJabTUuNzktMS43NjR2Nkg1Ljc5MWEuODUuODUgMCAwIDEtLjg1LS44NXYtMi41MzZjMC0uNDcuMzgtLjg1Ljg1LS44NWguOTE1djIuOTM0YzAgLjEzNC4xMDguMjQzLjI0My4yNDNoLjQ2M1Y4LjExOHptOS4wMzMgMS43NjRhLjg1Ljg1IDAgMCAxIC44NS44NXYuOTQ4YzAgLjQ3LS4zOC44NS0uODUuODVoLS45MTV2LTEuMzQ2YS4yNDMuMjQzIDAgMCAwLS4yNDMtLjI0M2gtLjQ2M3YxLjg3NWMwIC4xMzQuMTA5LjI0My4yNDMuMjQzaDIuMTY3djEuMDU5aC0zLjMyNWEuODUuODUgMCAwIDEtLjg1LS44NVY5Ljg4MlptNC45NDIgMGEuODUuODUgMCAwIDEgLjg0OS44NXYzLjM4NmgtMS43NjV2LTIuOTM0YS4yNDMuMjQzIDAgMCAwLS4yNDItLjI0M2gtLjQ2NHYzLjE3N2gtMS43NjRWOS44ODJaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNjQ3IDkuODgydjIuOTM0YzAgLjEzNC4xMDkuMjQzLjI0My4yNDNoLjQ2M1Y5Ljg4MmgxLjc2NXY1LjE1YzAgLjQ3LS4zOC44NS0uODUuODVIOS45NDN2LTEuMjM1aDIuNDF2LS41M2gtMS42MjFhLjg1Ljg1IDAgMCAxLS44NS0uODQ5VjkuODgyem0tOC4yNjEgMGMuNDY5IDAgLjg1LjM4Ljg1Ljg1djMuMzg2SC44NWEuODUuODUgMCAwIDEtLjg1LS44NXYtLjk0OGMwLS40NjkuMzgtLjg1Ljg1LS44NWguOTE1djEuMzQ2YzAgLjEzNC4xMDguMjQzLjI0Mi4yNDNoLjQ2NHYtMS44NzVhLjI0My4yNDMgMCAwIDAtLjI0My0uMjQzSC4wNlY5Ljg4MlptNS43OS0xLjc2NHY2SDUuNzkxYS44NS44NSAwIDAgMS0uODUtLjg1di0yLjUzNmMwLS40Ny4zOC0uODUuODUtLjg1aC45MTV2Mi45MzRjMCAuMTM0LjEwOC4yNDMuMjQzLjI0M2guNDYzVjguMTE4em05LjAzMyAxLjc2NGEuODUuODUgMCAwIDEgLjg1Ljg1di45NDhjMCAuNDctLjM4Ljg1LS44NS44NWgtLjkxNXYtMS4zNDZhLjI0My4yNDMgMCAwIDAtLjI0My0uMjQzaC0uNDYzdjEuODc1YzAgLjEzNC4xMDkuMjQzLjI0My4yNDNoMi4xNjd2MS4wNTloLTMuMzI1YS44NS44NSAwIDAgMS0uODUtLjg1VjkuODgyWm00Ljk0MiAwYS44NS44NSAwIDAgMSAuODQ5Ljg1djMuMzg2aC0xLjc2NXYtMi45MzRhLjI0My4yNDMgMCAwIDAtLjI0Mi0uMjQzaC0uNDY0djMuMTc3aC0xLjc2NFY5Ljg4MloiLz48L3N2Zz4K\") center / contain no-repeat";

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
