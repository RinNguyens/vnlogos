// Mailjet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPk1haWxqZXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiM5NTg1ZjQiIGQ9Im0wIDk3Ljk5MSA5My40MDggNDIuMzQgMTguNzctMTguNjYtNDcuNzk2LTIxLjcxNSAxNDguMTg3LTU2Ljc0NC01Ni45NjEgMTQ3LjUzMy0yMS42MDYtNDcuMzU5LTE4Ljg3OCAxOC43Ny45ODIgMi4xODIgNDEuMzU3IDkwLjY4TDI1NiAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPk1haWxqZXQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTAgOTcuOTkxIDkzLjQwOCA0Mi4zNCAxOC43Ny0xOC42Ni00Ny43OTYtMjEuNzE1IDE0OC4xODctNTYuNzQ0LTU2Ljk2MSAxNDcuNTMzLTIxLjYwNi00Ny4zNTktMTguODc4IDE4Ljc3Ljk4MiAyLjE4MiA0MS4zNTcgOTAuNjhMMjU2IDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MailjetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mailjet, brand colour #9585F4. */
export function MailjetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mailjet", style, ...props }: MailjetLogoProps) {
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

export default MailjetLogo;
