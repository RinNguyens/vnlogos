// Odoo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MjEgMTk2Ij48cGF0aCBmaWxsPSIjOGY4ZjhmIiBkPSJNNTQ2IDE5NmE3NSA3NSAwIDEgMSAwLTE1MCA3NSA3NSAwIDAgMSAwIDE1MG0wLTMxYTQ0IDQ0IDAgMSAwIDAtODggNDQgNDQgMCAwIDAgMCA4OG0tMTU3IDMxYTc1IDc1IDAgMSAxIDAtMTUwIDc1IDc1IDAgMCAxIDAgMTUwbTAtMzFhNDQgNDQgMCAxIDAgMC04OCA0NCA0NCAwIDAgMCAwIDg4bS04Mi00NWMwIDQyLTMzLjYgNzYtNzUgNzZzLTc1LTM0LTc1LTc2IDMwLjUtNzQgNzUtNzRjMTYuNCAwIDMxLjYgMy41IDQ0IDEyLjZWMTVhMTUuNSAxNS41IDAgMCAxIDMxIDB6bS03NSA0NWE0NCA0NCAwIDEgMCAwLTg4IDQ0IDQ0IDAgMCAwIDAgODgiLz48cGF0aCBmaWxsPSIjNzE0YjY3IiBkPSJNNzUgMTk2YTc1IDc1IDAgMSAxIDAtMTUwIDc1IDc1IDAgMCAxIDAgMTUwbTAtMzFhNDQgNDQgMCAxIDAgMC04OCA0NCA0NCAwIDAgMCAwIDg4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MjEgMTk2Ij48cGF0aCBmaWxsPSIjOGY4ZjhmIiBkPSJNNTQ2IDE5NmE3NSA3NSAwIDEgMSAwLTE1MCA3NSA3NSAwIDAgMSAwIDE1MG0wLTMxYTQ0IDQ0IDAgMSAwIDAtODggNDQgNDQgMCAwIDAgMCA4OG0tMTU3IDMxYTc1IDc1IDAgMSAxIDAtMTUwIDc1IDc1IDAgMCAxIDAgMTUwbTAtMzFhNDQgNDQgMCAxIDAgMC04OCA0NCA0NCAwIDAgMCAwIDg4bS04Mi00NWMwIDQyLTMzLjYgNzYtNzUgNzZzLTc1LTM0LTc1LTc2IDMwLjUtNzQgNzUtNzRjMTYuNCAwIDMxLjYgMy41IDQ0IDEyLjZWMTVhMTUuNSAxNS41IDAgMCAxIDMxIDB6bS03NSA0NWE0NCA0NCAwIDEgMCAwLTg4IDQ0IDQ0IDAgMCAwIDAgODgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNzUgMTk2YTc1IDc1IDAgMSAxIDAtMTUwIDc1IDc1IDAgMCAxIDAgMTUwbTAtMzFhNDQgNDQgMCAxIDAgMC04OCA0NCA0NCAwIDAgMCAwIDg4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MjEgMTk2Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik01NDYgMTk2YTc1IDc1IDAgMSAxIDAtMTUwIDc1IDc1IDAgMCAxIDAgMTUwbTAtMzFhNDQgNDQgMCAxIDAgMC04OCA0NCA0NCAwIDAgMCAwIDg4bS0xNTcgMzFhNzUgNzUgMCAxIDEgMC0xNTAgNzUgNzUgMCAwIDEgMCAxNTBtMC0zMWE0NCA0NCAwIDEgMCAwLTg4IDQ0IDQ0IDAgMCAwIDAgODhtLTgyLTQ1YzAgNDItMzMuNiA3Ni03NSA3NnMtNzUtMzQtNzUtNzYgMzAuNS03NCA3NS03NGMxNi40IDAgMzEuNiAzLjUgNDQgMTIuNlYxNWExNS41IDE1LjUgMCAwIDEgMzEgMHptLTc1IDQ1YTQ0IDQ0IDAgMSAwIDAtODggNDQgNDQgMCAwIDAgMCA4OE03NSAxOTZhNzUgNzUgMCAxIDEgMC0xNTAgNzUgNzUgMCAwIDEgMCAxNTBtMC0zMWE0NCA0NCAwIDEgMCAwLTg4IDQ0IDQ0IDAgMCAwIDAgODgiLz48L3N2Zz4K\") center / contain no-repeat";

export type OdooLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Odoo, brand colour #8F8F8F. */
export function OdooLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Odoo", style, ...props }: OdooLogoProps) {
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

export default OdooLogo;
