// Front logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJmcm9udGFwcC1hIiB4MT0iMTIuNSUiIHgyPSI4OC4yJSIgeTE9Ijg1LjIlIiB5Mj0iMTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmYwMDU3IiBzdG9wLW9wYWNpdHk9Ii4yIi8+PHN0b3Agb2Zmc2V0PSI4Ni4xJSIgc3RvcC1jb2xvcj0iI2ZmMDA1NyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMwMDFiMzgiIGQ9Ik0wIDYwLjlBNjEgNjEgMCAwIDEgNjAuOSAwSDI1NnY4Ni42YTMwLjQgMzAuNCAwIDAgMS0zMC40IDMwLjRoLTc5LjhjLTE1LjguMy0yOC42IDEzLTI4LjggMjguOXYxODkuNGEzMC40IDMwLjQgMCAwIDEtMzAuNCAzMC40SDB6Ii8+PGNpcmNsZSBjeD0iMTQ3IiBjeT0iMTQ3IiByPSI3OSIgZmlsbD0idXJsKCNmcm9udGFwcC1hKSIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMTQ3IDE0NykiLz48Y2lyY2xlIGN4PSIxNDciIGN5PSIxNDciIHI9Ijc5IiBmaWxsPSJ1cmwoI2Zyb250YXBwLWEpIiBvcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMTQ3IDE0NykiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJmcm9udGFwcC1hIiB4MT0iMTIuNSUiIHgyPSI4OC4yJSIgeTE9Ijg1LjIlIiB5Mj0iMTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmYwMDU3IiBzdG9wLW9wYWNpdHk9Ii4yIi8+PHN0b3Agb2Zmc2V0PSI4Ni4xJSIgc3RvcC1jb2xvcj0iI2ZmMDA1NyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDYwLjlBNjEgNjEgMCAwIDEgNjAuOSAwSDI1NnY4Ni42YTMwLjQgMzAuNCAwIDAgMS0zMC40IDMwLjRoLTc5LjhjLTE1LjguMy0yOC42IDEzLTI4LjggMjguOXYxODkuNGEzMC40IDMwLjQgMCAwIDEtMzAuNCAzMC40SDB6Ii8+PGNpcmNsZSBjeD0iMTQ3IiBjeT0iMTQ3IiByPSI3OSIgZmlsbD0idXJsKCNmcm9udGFwcC1hKSIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMTQ3IDE0NykiLz48Y2lyY2xlIGN4PSIxNDciIGN5PSIxNDciIHI9Ijc5IiBmaWxsPSJ1cmwoI2Zyb250YXBwLWEpIiBvcGFjaXR5PSIuNSIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMTQ3IDE0NykiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCA2MC45QTYxIDYxIDAgMCAxIDYwLjkgMEgyNTZ2ODYuNmEzMC40IDMwLjQgMCAwIDEtMzAuNCAzMC40aC03OS44Yy0xNS44LjMtMjguNiAxMy0yOC44IDI4Ljl2MTg5LjRhMzAuNCAzMC40IDAgMCAxLTMwLjQgMzAuNEgweiIvPjxjaXJjbGUgY3g9IjE0NyIgY3k9IjE0NyIgcj0iNzkiIGZpbGw9ImN1cnJlbnRDb2xvciIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMTQ3IDE0NykiLz48Y2lyY2xlIGN4PSIxNDciIGN5PSIxNDciIHI9Ijc5IiBmaWxsPSJjdXJyZW50Q29sb3IiIG9wYWNpdHk9Ii41IiB0cmFuc2Zvcm09InJvdGF0ZSg5MCAxNDcgMTQ3KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FrontappLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Front, brand colour #FF0057. */
export function FrontappLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Front", style, ...props }: FrontappLogoProps) {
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

export default FrontappLogo;
