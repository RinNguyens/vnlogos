// Tellor Tributes logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRlbGxvci10cmlidXRlcy1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjMTkxYjI0Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI3RlbGxvci10cmlidXRlcy1jKSI+PHBhdGggZmlsbD0iIzA4ZDQ4MiIgZD0iTTExMSA3MS41cS0xNi45IDItNS4yIDEzLjdjMy4zIDMuMyA1LjcgNS4xIDEyLjYgOS42IDYgMy45IDEyLjIgOS40IDE0IDEyLjUgNi4yIDEwLjMuMiAxOC43LTIxLjUgMzAuNGwtMTUuNSA3LjlBOTA3IDkwNyAwIDAgMCA2NyAxNTkuOGMtNCAyLjMtOS42IDYtMTEuOCA4cS0xMC44IDkuMyA0LjMgMTAuOGExMjMgMTIzIDAgMCAwIDMwLjktMy42YzEuNS0uMiAzLjMtLjcgMTIuNC0yLjlsMy43LS44YTEwNCAxMDQgMCAwIDAgOS41LTIuNGwzLS44IDMuOS0xLjIgNC42LTEuM2E1OTYgNTk2IDAgMCAwIDI0LTguMmMxNy44LTYuNSAzNS4xLTE3IDQyLjktMjYgMTAuMS0xMS44IDEwLjUtMjEuMyAxLjMtMzEuOWE3NSA3NSAwIDAgMC0yNi4zLTE2cS02LTIuNC0xNi4xLTUuM2wtMy44LTEuMS05LTIuMS0xMC43LTIuMWE5MCA5MCAwIDAgMC0xOC45LTEuNCIvPjwvZz48L3N2Zz4K";

export type TellorTributesLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Tellor Tributes, brand colour #08D482. */
export function TellorTributesLogo({ size = 48, alt = "Tellor Tributes", style, ...props }: TellorTributesLogoProps) {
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

export default TellorTributesLogo;
