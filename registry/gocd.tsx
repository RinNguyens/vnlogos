// GoCD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5NDM5OWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTE4LjA0MyAxMy4yMzctOC45MDcgNS45MzVhMS40NyAxLjQ3IDAgMCAxLS44MjMuMjUgMS40NSAxLjQ1IDAgMCAxLS42OTYtLjE3MyAxLjQ4IDEuNDggMCAwIDEtLjc4NC0xLjMwOFYxMmExLjQ4MiAxLjQ4MiAwIDEgMSAyLjk1NyAwdjMuMTYzTDE0LjUzNyAxMiA3LjQ3OCA3LjMwNEExLjQ5IDEuNDkgMCAxIDEgOS4xMyA0LjgyM2w4LjkxMyA1Ljk0YTEuNDkyIDEuNDkyIDAgMCAxIDAgMi40NzRNMTIgMGExMiAxMiAwIDEgMCAxMiAxMkExMi4wMSAxMi4wMSAwIDAgMCAxMiAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTguMDQzIDEzLjIzNy04LjkwNyA1LjkzNWExLjQ3IDEuNDcgMCAwIDEtLjgyMy4yNSAxLjQ1IDEuNDUgMCAwIDEtLjY5Ni0uMTczIDEuNDggMS40OCAwIDAgMS0uNzg0LTEuMzA4VjEyYTEuNDgyIDEuNDgyIDAgMSAxIDIuOTU3IDB2My4xNjNMMTQuNTM3IDEyIDcuNDc4IDcuMzA0QTEuNDkgMS40OSAwIDEgMSA5LjEzIDQuODIzbDguOTEzIDUuOTRhMS40OTIgMS40OTIgMCAwIDEgMCAyLjQ3NE0xMiAwYTEyIDEyIDAgMSAwIDEyIDEyQTEyLjAxIDEyLjAxIDAgMCAwIDEyIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type GocdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GoCD, brand colour #94399E. */
export function GocdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GoCD", style, ...props }: GocdLogoProps) {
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

export default GocdLogo;
