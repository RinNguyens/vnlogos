// DatoCMS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU5Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZGF0b2Ntcy1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iNTAlIiB5Mj0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmY1OTNkIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmY3NzUxIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNkYXRvY21zLWEpIiBkPSJNMTI4IC43SDB2MjU3LjZoMTI4YzY0IDAgMTI4LTU3LjcgMTI4LTEyOC44UzE5MiAuNyAxMjggLjdtMCAxODcuM2E1OC41IDU4LjUgMCAxIDEgNTguNi01OC41QTU4LjUgNTguNSAwIDAgMSAxMjggMTg4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEguMDc2djI0SDEyYzUuOTY0IDAgMTEuOTI0LTUuMzczIDExLjkyNC0xMS45OThDMjMuOTI0IDUuMzc2IDE3Ljk2MyAwIDEyIDBtMCAxNy40NTNhNS40NTMgNS40NTMgMCAxIDEgNS40NTUtNS40NTFBNS40NSA1LjQ1IDAgMCAxIDEyIDE3LjQ1MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DatocmsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DatoCMS, brand colour #FF7751. */
export function DatocmsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DatoCMS", style, ...props }: DatocmsLogoProps) {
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

export default DatocmsLogo;
