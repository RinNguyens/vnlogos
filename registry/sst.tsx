// SST logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NyI+PHRpdGxlPnNzdDwvdGl0bGU+PHBhdGggZmlsbD0iI2UyNzE1MiIgZD0iTTY3LjcgMTU2LjA4Yy4xNy0uMjcuMi0uNjIuMDQtLjlhLjkuOSAwIDAgMC0uNzctLjQ2SDE2YTE2IDE2IDAgMCAxLTE1Ljk5LTE2TC4wNiA2NC41YTE4IDE4IDAgMCAxIDIuMzktOC45NEwyOS42OSA4LjA5QTE2LjEgMTYuMSAwIDAgMSA0My42NSAwaDE2NS4yOGE5LjU3IDkuNTcgMCAwIDEgOC4xIDE0LjY0bC0xNy43NyAyOC40MmEyLjggMi44IDAgMCAwIDIuMzggNC4zaDQwLjI3YzcuNzggMCAxNC4wOSA2LjMgMTQuMDkgMTQuMDh2NzEuMmE0NyA0NyAwIDAgMS01Ljg2IDIyLjc2Yy00Ljg0IDguNzgtMTIuNyAyMS4yMS0xNy42NiAzMC4yYTIyIDIyIDAgMCAxLTE5LjMgMTEuNEg1OC4wNmE5LjYgOS42IDAgMCAxLTcuOTUtMTV6Ii8+PHBhdGggZmlsbD0iI2ZmZmJmOSIgZD0iTTkxLjYgMTQ4LjZhMTAgMTAgMCAwIDAtOC4xNSA0LjI0bC0yMSAyOS43OGEyLjg4IDIuODggMCAwIDAgMi4zNSA0LjU0aDE0NC44YTE0LjkgMTQuOSAwIDAgMCAxMi45LTcuNDdjMy43OS02LjU5IDEwLjMtMTYuMTYgMTQuMTktMjIuOTRhNS40MyA1LjQzIDAgMCAwLTQuNzEtOC4xNHptLTQwLjgyLTQxLjQ2YTE3LjggMTcuOCAwIDAgMC0xMy45NiA2Ljg0TDE5LjY4IDEzNS45YTUuNiA1LjYgMCAwIDAtLjYxIDUuODYgNS42IDUuNiAwIDAgMCA1IDMuMTJINzQuMWExMC43IDEwLjcgMCAwIDEgOS42Ni02LjFoOTYuNzJjMy45NSAwIDcuNjMtMi4wNiA5LjctNS40NGwxMy4xNS0yMS40OWEzLjQzIDMuNDMgMCAwIDAtMi45NC01LjIyeiIvPjxwYXRoIGZpbGw9IiNmZmZiZjkiIGQ9Ik0yMDQuNSAxMzAuNzhhNS4yMyA1LjIzIDAgMCAwIDQuNDQgOEgyMzdhOC4yIDguMiAwIDAgMCA1Ljc4LTIuNCA4LjIgOC4yIDAgMCAwIDIuMzktNS43N1Y2NS4xOWE4IDggMCAwIDAtOC04SDEwNi4yNGMtNC45IDAtOS40OCAyLjUtMTIuMTEgNi42NS00LjY1IDcuMy0xMC4wNSAxOC45Ni0xNC42MyAyNi4xNWE0LjIgNC4yIDAgMCAwLS4xMyA0LjIzQTQuMiA0LjIgMCAwIDAgODMgOTYuMzdoMTI0LjMxYTEwLjMzIDEwLjMzIDAgMCAxIDguNzcgMTUuNzh6Ii8+PHBhdGggZmlsbD0iI2ZmZmJmOSIgZD0iTTE4MS42NCA0Ny4zNWEzLjIgMy4yIDAgMCAwIDIuNjYtMS40NGwxOC42LTI4LjQ4YTMuNjIgMy42MiAwIDAgMC0zLjAzLTUuNkg1OC4yM0ExNS4yNSAxNS4yNSAwIDAgMCA0Mi45OCAyNy4xdjUzLjk0YTE1LjUzIDE1LjUzIDAgMCAwIDE2LjI3IDE1LjUyaDJjLjA2LS40MyAxNi4xNS0yOC4yMSAyNS4wMy00MS44M2ExNi4yIDE2LjIgMCAwIDEgMTMuNi03LjM3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNjggNy4ySDE4LjlhLjI2LjI2IDAgMCAxLS4yMi0uNGwxLjY3LTIuNjZhLjkuOSAwIDAgMC0uNzYtMS4zN0g0LjA5YTEuNSAxLjUgMCAwIDAtMS4zLjc1TC4yMiA3Ljk3YTIgMiAwIDAgMC0uMjIuODR2Ni45NmExLjUgMS41IDAgMCAwIDEuNSAxLjVoNC43OGEuMDguMDggMCAwIDEgLjA3LjEzTDQuNyAxOS44M2EuOS45IDAgMCAwIC43NCAxLjRIMjBhMi4xIDIuMSAwIDAgMCAxLjgtMS4wN2MuNDctLjg0IDEuMi0yIDEuNjYtMi44M3EuNTQtLjk5LjU1LTIuMTNWOC41M2MwLS43My0uNi0xLjMyLTEuMzItMS4zMk00LjAzIDUuM2ExLjQzIDEuNDMgMCAwIDEgMS40My0xLjQyaDEzLjI4YS4zNC4zNCAwIDAgMSAuMjguNTJsLTEuNzQgMi42N2EuMy4zIDAgMCAxLS4yNS4xNEg5LjM2Yy0uNTEgMC0uOTkuMjYtMS4yNy42OWE4NyA4NyAwIDAgMC0yLjM1IDMuOTJoLS4xOWExLjQ2IDEuNDYgMCAwIDEtMS41Mi0xLjQ2ek0yLjI1IDE2LjM2YS41Mi41MiAwIDAgMS0uNC0uODRsMS42LTIuMDZhMS43IDEuNyAwIDAgMSAxLjMtLjY0bDE0LjA0LS4wNWEuMzIuMzIgMCAwIDEgLjI3LjVsLTEuMjMgMmMtLjIuMzItLjU0LjUyLS45MS41Mkg3Ljg1YTEgMSAwIDAgMC0uOS41N3ptMTkuOTQgMS4xMWMtLjM3LjY0LS45OCAxLjU0LTEuMzMgMi4xNS0uMjUuNDQtLjcxLjctMS4yMS43SDYuMDhhLjI3LjI3IDAgMCAxLS4yMy0uNDJsMS45Ny0yLjhhMSAxIDAgMCAxIC43Ny0uNGgxMy4xNmEuNTEuNTEgMCAwIDEgLjQ0Ljc3bS44LTIuNDVhLjc3Ljc3IDAgMCAxLS43Ny43N2gtMi42M2EuNDkuNDkgMCAwIDEtLjQyLS43NWwxLjA5LTEuNzVhLjk3Ljk3IDAgMCAwLS44Mi0xLjQ4SDcuNzhhLjM5LjM5IDAgMCAxLS4zMy0uNmMuNDMtLjY3Ljk0LTEuNzYgMS4zNy0yLjQ1YTEuNCAxLjQgMCAwIDEgMS4xNC0uNjJoMTIuMjdhLjc1Ljc1IDAgMCAxIC43NS43NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SstLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SST, brand colour #E27152. */
export function SstLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SST", style, ...props }: SstLogoProps) {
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

export default SstLogo;
