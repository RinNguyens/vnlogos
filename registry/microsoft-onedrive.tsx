// Microsoft OneDrive logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHRpdGxlPk9uZURyaXZlPC90aXRsZT48cGF0aCBmaWxsPSIjMDM2NGI4IiBkPSJtMTU0LjY2IDExMC42ODIgNTIuODQyLTUwLjUzNGMtMTAuOTc2LTQyLjgtNTQuNTctNjguNTk3LTk3LjM3LTU3LjYyYTgwIDgwIDAgMCAwLTQ2Ljk1MiAzMy41MWMuODE3LS4wMiA5MS40OCA3NC42NDQgOTEuNDggNzQuNjQ0Ii8+PHBhdGggZmlsbD0iIzAwNzhkNCIgZD0ibTk3LjYxOCA0NS41NTItLjAwMi4wMDlhNjMuNyA2My43IDAgMCAwLTMzLjYxOS05LjU0M2MtLjI3NCAwLS41NDQuMDE3LS44MTguMDJDMjcuODUyIDM2LjQ3Ni0uNDMyIDY1LjQ3LjAwNSAxMDAuNzk4YTYzLjk3IDYzLjk3IDAgMCAwIDExLjQ5MyAzNS43OThsNzkuMTY1LTkuOTE1IDYwLjY5NC00OC45NHoiLz48cGF0aCBmaWxsPSIjMTQ5MGRmIiBkPSJNMjA3LjUwMiA2MC4xNDhhNTMgNTMgMCAwIDAtMy41MS0uMTMxIDUxLjggNTEuOCAwIDAgMC0yMC42MSA0LjI1NGwtLjAwMi0uMDA1LTMyLjAyMiAxMy40NzUgMzUuMzAyIDQzLjYwNyA2My4xMSAxNS4zNDFjMTMuNjItMjUuMjgzIDQuMTY0LTU2LjgyLTIxLjEyLTcwLjQ0YTUyIDUyIDAgMCAwLTIxLjE0OC02LjEiLz48cGF0aCBmaWxsPSIjMjhhOGVhIiBkPSJNMTEuNDk4IDEzNi41OTZhNjMuOTEgNjMuOTEgMCAwIDAgNTIuNSAyNy40MTdoMTM5Ljk5NGE1MS45OSA1MS45OSAwIDAgMCA0NS43NzgtMjcuMzIzbC05OC40MTMtNTguOTV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHRpdGxlPk9uZURyaXZlPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xNTQuNjYgMTEwLjY4MiA1Mi44NDItNTAuNTM0Yy0xMC45NzYtNDIuOC01NC41Ny02OC41OTctOTcuMzctNTcuNjJhODAgODAgMCAwIDAtNDYuOTUyIDMzLjUxYy44MTctLjAyIDkxLjQ4IDc0LjY0NCA5MS40OCA3NC42NDQiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im05Ny42MTggNDUuNTUyLS4wMDIuMDA5YTYzLjcgNjMuNyAwIDAgMC0zMy42MTktOS41NDNjLS4yNzQgMC0uNTQ0LjAxNy0uODE4LjAyQzI3Ljg1MiAzNi40NzYtLjQzMiA2NS40Ny4wMDUgMTAwLjc5OGE2My45NyA2My45NyAwIDAgMCAxMS40OTMgMzUuNzk4bDc5LjE2NS05LjkxNSA2MC42OTQtNDguOTR6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA3LjUwMiA2MC4xNDhhNTMgNTMgMCAwIDAtMy41MS0uMTMxIDUxLjggNTEuOCAwIDAgMC0yMC42MSA0LjI1NGwtLjAwMi0uMDA1LTMyLjAyMiAxMy40NzUgMzUuMzAyIDQzLjYwNyA2My4xMSAxNS4zNDFjMTMuNjItMjUuMjgzIDQuMTY0LTU2LjgyLTIxLjEyLTcwLjQ0YTUyIDUyIDAgMCAwLTIxLjE0OC02LjEiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMS40OTggMTM2LjU5NmE2My45MSA2My45MSAwIDAgMCA1Mi41IDI3LjQxN2gxMzkuOTk0YTUxLjk5IDUxLjk5IDAgMCAwIDQ1Ljc3OC0yNy4zMjNsLTk4LjQxMy01OC45NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MicrosoftOnedriveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Microsoft OneDrive, brand colour #0364B8. */
export function MicrosoftOnedriveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Microsoft OneDrive", style, ...props }: MicrosoftOnedriveLogoProps) {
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

export default MicrosoftOnedriveLogo;
