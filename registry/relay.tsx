// Relay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmMjZiMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuMjY0IDQuOTM3QTIuMjY0IDIuMjY0IDAgMSAwIDQuNDU2IDcuNzdoMTAuMzM5YTEuNzkyIDEuNzkyIDAgMCAxIDAgMy41ODNoLTUuNzNhMy4wMzcgMy4wMzcgMCAwIDAtMy4wMzQgMy4wMzMgMy4wMzYgMy4wMzYgMCAwIDAgMy4wMzMgMy4wMzNoMTAuNDk0YTIuMjY0IDIuMjY0IDAgMSAwIDAtMS4yNDJIOS4wNjRhMS43OTMgMS43OTMgMCAwIDEtMS43OTEtMS43OTFjMC0uOTg4LjgwMy0xLjc5MiAxLjc5MS0xLjc5Mmg1LjczYTMuMDM2IDMuMDM2IDAgMCAwIDMuMDM0LTMuMDMzIDMuMDM2IDMuMDM2IDAgMCAwLTMuMDMzLTMuMDMzSDQuNDI3YTIuMjY1IDIuMjY1IDAgMCAwLTIuMTYzLTEuNTkyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4yNjQgNC45MzdBMi4yNjQgMi4yNjQgMCAxIDAgNC40NTYgNy43N2gxMC4zMzlhMS43OTIgMS43OTIgMCAwIDEgMCAzLjU4M2gtNS43M2EzLjAzNyAzLjAzNyAwIDAgMC0zLjAzNCAzLjAzMyAzLjAzNiAzLjAzNiAwIDAgMCAzLjAzMyAzLjAzM2gxMC40OTRhMi4yNjQgMi4yNjQgMCAxIDAgMC0xLjI0Mkg5LjA2NGExLjc5MyAxLjc5MyAwIDAgMS0xLjc5MS0xLjc5MWMwLS45ODguODAzLTEuNzkyIDEuNzkxLTEuNzkyaDUuNzNhMy4wMzYgMy4wMzYgMCAwIDAgMy4wMzQtMy4wMzMgMy4wMzYgMy4wMzYgMCAwIDAtMy4wMzMtMy4wMzNINC40MjdhMi4yNjUgMi4yNjUgMCAwIDAtMi4xNjMtMS41OTIiLz48L3N2Zz4K\") center / contain no-repeat";

export type RelayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Relay, brand colour #F26B00. */
export function RelayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Relay", style, ...props }: RelayLogoProps) {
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

export default RelayLogo;
