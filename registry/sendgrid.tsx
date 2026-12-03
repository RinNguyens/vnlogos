// SendGrid logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzlkZDZlMyIgZD0iTTI1NiAwdjE3MC42NjdoLTg1LjMzM3Y4NS4zM0guMDAydi04NS4zMzFIMFY4NS4zMzJoODUuMzMzVjB6Ii8+PHBhdGggZmlsbD0iIzNmNzJhYiIgZD0iTS4wMDIgMjU1Ljk5Nmg4NS4zMzN2LTg1LjMzM0guMDAyeiIvPjxwYXRoIGZpbGw9IiMwMGE5ZDEiIGQ9Ik0xNzAuNjY3IDE3MC42NjdIMjU2Vjg1LjMzaC04NS4zMzN6TTg1LjMzMyA4NS4zMzNoODUuMzM0VjBIODUuMzMzeiIvPjxwYXRoIGZpbGw9IiMyMTkxYzQiIGQ9Ik04NS4zMzMgMTcwLjY2NWg4NS4zMzRWODUuMzNIODUuMzMzeiIvPjxwYXRoIGZpbGw9IiMzZjcyYWIiIGQ9Ik0xNzAuNjY3IDg1LjMzM0gyNTZWMGgtODUuMzMzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjU2IDB2MTcwLjY2N2gtODUuMzMzdjg1LjMzSC4wMDJ2LTg1LjMzMUgwVjg1LjMzMmg4NS4zMzNWMHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0uMDAyIDI1NS45OTZoODUuMzMzdi04NS4zMzNILjAwMnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNzAuNjY3IDE3MC42NjdIMjU2Vjg1LjMzaC04NS4zMzN6TTg1LjMzMyA4NS4zMzNoODUuMzM0VjBIODUuMzMzeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTg1LjMzMyAxNzAuNjY1aDg1LjMzNFY4NS4zM0g4NS4zMzN6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTcwLjY2NyA4NS4zMzNIMjU2VjBoLTg1LjMzM3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
