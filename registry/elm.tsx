// Elm logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkVsbTwvdGl0bGU+PGcgZmlsbD0iIzEyOTNkOCI+PHBhdGggZD0ibTguNTI5IDI1NiAxMTkuMzk5LTExOS40IDExOS40IDExOS40ek0wIDguNjczbDExOS40IDExOS40TDAgMjQ3LjQ3eiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjc1IiBkPSJNMTM2LjU5NSAwSDI1NnYxMTkuNDA1eiIvPjxwYXRoIGQ9Im0xMzYuNDU2IDEyOC4wNzIgNTUuNDM2IDU1LjQzNiA1NS40MzUtNTUuNDM2LTU1LjQzNS01NS40MzV6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuNzUiIGQ9Ik04LjUyOS4xNDRoMTEwLjg3bDUyLjAyNCA1Mi4wMjRINjAuNTUzem0xNzQuODM0IDYzLjk2NC01NS40MzUgNTUuNDM2LTU1LjQzNi01NS40MzZ6bTcyLjQ5MyAxODMuMzYzLTU1LjQzNi01NS40MzUgNTUuNDM2LTU1LjQzNXoiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkVsbTwvdGl0bGU+PGcgZmlsbD0iIzEyOTNkOCI+PHBhdGggZD0ibTguNTI5IDI1NiAxMTkuMzk5LTExOS40IDExOS40IDExOS40ek0wIDguNjczbDExOS40IDExOS40TDAgMjQ3LjQ3eiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjc1IiBkPSJNMTM2LjU5NSAwSDI1NnYxMTkuNDA1eiIvPjxwYXRoIGQ9Im0xMzYuNDU2IDEyOC4wNzIgNTUuNDM2IDU1LjQzNiA1NS40MzUtNTUuNDM2LTU1LjQzNS01NS40MzV6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuNzUiIGQ9Ik04LjUyOS4xNDRoMTEwLjg3bDUyLjAyNCA1Mi4wMjRINjAuNTUzem0xNzQuODM0IDYzLjk2NC01NS40MzUgNTUuNDM2LTU1LjQzNi01NS40MzZ6bTcyLjQ5MyAxODMuMzYzLTU1LjQzNi01NS40MzUgNTUuNDM2LTU1LjQzNXoiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTg2IDEyLjgwNlYyMy4ybC01LjE5Ny01LjE5N3pNNi43OTYgNi4wMUgxNy4xOWwtNS4xOTcgNS4xOTd6bTkuMjc1LTEuMTJINS42NzdMLjguMDE1aDEwLjM5NHptNy4xMTYgNy4xMTdMMTcuOTkgNi44MWwtNS4xOTcgNS4xOTcgNS4xOTcgNS4xOTd6bS44MTMtLjgxM0wxMi44MDYgMEgyNHpNMCAyMy4yVi44MTNsMTEuMTk0IDExLjE5NHptMjMuMTg3LjhILjhsMTEuMTkzLTExLjE5NFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type ElmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Elm, brand colour #1293D8. */
export function ElmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Elm", style, ...props }: ElmLogoProps) {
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

export default ElmLogo;
