// Terraform logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MSI+PHBhdGggZmlsbD0iIzQwNDBiMiIgZD0iTTE3Ni40ODUgMTg4Ljk5NCAyNTYgMTQzLjEyN1Y1MS4yNWwtNzkuNTE1IDQ1Ljk2M3oiLz48cGF0aCBmaWxsPSIjNWM0ZWU1IiBkPSJtODguMjQzIDUxLjI0OSA3OS41MTUgNDUuOTYzdjkxLjc4Mkw4OC4yNDMgMTQzLjA4TTAgOTEuODNsNzkuNTE1IDQ1LjkxNnYtOTEuODNMMCAwbTg4LjI0MyAyNDQuOTk0IDc5LjUxNSA0NS45MTV2LTkxLjgzbC03OS41MTUtNDUuOTE1Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MSI+PHBhdGggZmlsbD0iIzUwNTBjMCIgZD0iTTE3Ni40ODUgMTg4Ljk5NCAyNTYgMTQzLjEyN1Y1MS4yNWwtNzkuNTE1IDQ1Ljk2M3oiLz48cGF0aCBmaWxsPSIjNWM0ZWU1IiBkPSJtODguMjQzIDUxLjI0OSA3OS41MTUgNDUuOTYzdjkxLjc4Mkw4OC4yNDMgMTQzLjA4TTAgOTEuODNsNzkuNTE1IDQ1LjkxNnYtOTEuODNMMCAwbTg4LjI0MyAyNDQuOTk0IDc5LjUxNSA0NS45MTV2LTkxLjgzbC03OS41MTUtNDUuOTE1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS40NCAwdjcuNTc1bDYuNTYxIDMuNzlWMy43ODd6bTIxLjEyIDQuMjI3LTYuNTYxIDMuNzkxdjcuNTc0bDYuNTYtMy43ODd6TTguNzIgNC4yM3Y3LjU3NWw2LjU2MSAzLjc4N1Y4LjAxOHptMCA4LjQwNXY3LjU3NUwxNS4yOCAyNHYtNy41Nzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TerraformLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Terraform, brand colour #844FBA. */
export function TerraformLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Terraform", style, ...props }: TerraformLogoProps) {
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

export default TerraformLogo;
