// SendGrid logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzlkZDZlMyIgZD0iTTI1NiAwdjE3MC43aC04NS4zVjI1NkgwVjg1LjNoODUuM1YweiIvPjxwYXRoIGZpbGw9IiMzZjcyYWIiIGQ9Ik0wIDI1Nmg4NS4zdi04NS4zSDB6Ii8+PHBhdGggZmlsbD0iIzAwYTlkMSIgZD0iTTE3MC43IDE3MC43SDI1NlY4NS4zaC04NS4zek04NS4zIDg1LjNoODUuNFYwSDg1LjN6Ii8+PHBhdGggZmlsbD0iIzIxOTFjNCIgZD0iTTg1LjMgMTcwLjdoODUuNFY4NS4zSDg1LjN6Ii8+PHBhdGggZmlsbD0iIzNmNzJhYiIgZD0iTTE3MC43IDg1LjNIMjU2VjBoLTg1LjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjU2IDB2MTcwLjdoLTg1LjNWMjU2SDBWODUuM2g4NS4zVjB6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAyNTZoODUuM3YtODUuM0gwem0xNzAuNy04NS4zSDI1NlY4NS4zaC04NS4zek04NS4zIDg1LjNoODUuNFYwSDg1LjN6bTAgODUuNGg4NS40Vjg1LjNIODUuM3ptODUuNC04NS40SDI1NlYwaC04NS4zeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SendgridLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SendGrid, brand colour #3F72AB. */
export function SendgridLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SendGrid", style, ...props }: SendgridLogoProps) {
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

export default SendgridLogo;
