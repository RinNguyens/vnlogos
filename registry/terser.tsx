// Terser logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzAwYjNlMyIgZD0ibTk5LjQwNSAxMTEuODUtMzkuMzI5IDE2LjQyTDAgOTMuNjMzbDM0LjYzOC01OC45OTQgNTkuNTM1IDM0LjYzOXptNTcuOTU0IDMzLjA3NSA1LjAwOSA0Mi4zNCA1OS41MzUgMzQuNjM4TDI1NiAxNjIuOTA5bC02MC4wNzYtMzQuNjM4eiIvPjxwYXRoIGZpbGw9IiNmZmM4NDMiIGQ9Im0xMjguMjcgMTYwLjIwNCAzNC4wOTggMjcuMDZ2NjkuMjc3SDk0LjE3M3YtNjkuMjc3em0zNC4wOTgtOTAuOTI3VjBIOTQuMTczdjY5LjI3N2wzNC4wOTggMjcuNDA3eiIvPjxwYXRoIGZpbGw9IiNmZjQzMzgiIGQ9Im0xNTcuMzU5IDExMy4zNDQgNS4wMDktNDQuMDY3IDU5LjUzNS0zNC42MzlMMjU2IDkzLjYzMmwtNjAuMDc2IDM0LjYzOXpNNjAuMDc2IDEyOC4yNyAwIDE2Mi45MDlsMzQuMDk3IDU4Ljk5NCA2MC4wNzYtMzQuNjM5IDkuOTM2LTQyLjQxOXoiLz48cGF0aCBmaWxsPSIjMDAyZjMyIiBkPSJtMTYyLjM2OCAxMDguNzg2IDMzLjU1NiAxOS40ODUtMzMuNTU2IDE5LjQ4NC02LjYtMTkuNDg0em0tNjguMTk1IDAtMzQuMDk3IDE5LjQ4NSAzNC4wOTcgMTkuNDg0IDcuNTgtMTkuNDg0eiIvPjxwYXRoIGZpbGw9IiNmZjM1MGYiIGQ9Im0xMjguMjcgODguNzYxIDM0LjA5OC0xOS40ODR2MzkuNTFsLTIyLjQ5OS0zLjk0OHptLTM0LjA5NyA1OC45OTR2MzkuNTFsMzQuMDk4LTE5LjQ4NS0xMS45NDMtMTguNDk2eiIvPjxwYXRoIGZpbGw9IiMwMDhjM2MiIGQ9Ik0xNjIuMzY4IDE0Ny43NTV2MzkuNTFMMTI4LjI3IDE2Ny43OGwxMy42OTktMTV6TTEyOC4yNyA4OC43NiA5NC4xNzMgNjkuMjc3djM5LjUxbDIyLjM3MS0zLjY4eiIvPjxwYXRoIGZpbGw9IiMwMDI1MGQiIGQ9Im0xMjguMjcgODguNzYxLTM0LjA5NyAyMC4wMjV2MzguOTY5bDM0LjA5OCAyMC4wMjUgMzQuMDk3LTIwLjAyNXYtMzguOTY5eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzAwYjNlMyIgZD0ibTk5LjQwNSAxMTEuODUtMzkuMzI5IDE2LjQyTDAgOTMuNjMzbDM0LjYzOC01OC45OTQgNTkuNTM1IDM0LjYzOXptNTcuOTU0IDMzLjA3NSA1LjAwOSA0Mi4zNCA1OS41MzUgMzQuNjM4TDI1NiAxNjIuOTA5bC02MC4wNzYtMzQuNjM4eiIvPjxwYXRoIGZpbGw9IiNmZmM4NDMiIGQ9Im0xMjguMjcgMTYwLjIwNCAzNC4wOTggMjcuMDZ2NjkuMjc3SDk0LjE3M3YtNjkuMjc3em0zNC4wOTgtOTAuOTI3VjBIOTQuMTczdjY5LjI3N2wzNC4wOTggMjcuNDA3eiIvPjxwYXRoIGZpbGw9IiNmZjQzMzgiIGQ9Im0xNTcuMzU5IDExMy4zNDQgNS4wMDktNDQuMDY3IDU5LjUzNS0zNC42MzlMMjU2IDkzLjYzMmwtNjAuMDc2IDM0LjYzOXpNNjAuMDc2IDEyOC4yNyAwIDE2Mi45MDlsMzQuMDk3IDU4Ljk5NCA2MC4wNzYtMzQuNjM5IDkuOTM2LTQyLjQxOXoiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJtMTYyLjM2OCAxMDguNzg2IDMzLjU1NiAxOS40ODUtMzMuNTU2IDE5LjQ4NC02LjYtMTkuNDg0em0tNjguMTk1IDAtMzQuMDk3IDE5LjQ4NSAzNC4wOTcgMTkuNDg0IDcuNTgtMTkuNDg0eiIvPjxwYXRoIGZpbGw9IiNmZjM1MGYiIGQ9Im0xMjguMjcgODguNzYxIDM0LjA5OC0xOS40ODR2MzkuNTFsLTIyLjQ5OS0zLjk0OHptLTM0LjA5NyA1OC45OTR2MzkuNTFsMzQuMDk4LTE5LjQ4NS0xMS45NDMtMTguNDk2eiIvPjxwYXRoIGZpbGw9IiMwMDhjM2MiIGQ9Ik0xNjIuMzY4IDE0Ny43NTV2MzkuNTFMMTI4LjI3IDE2Ny43OGwxMy42OTktMTV6TTEyOC4yNyA4OC43NiA5NC4xNzMgNjkuMjc3djM5LjUxbDIyLjM3MS0zLjY4eiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Im0xMjguMjcgODguNzYxLTM0LjA5NyAyMC4wMjV2MzguOTY5bDM0LjA5OCAyMC4wMjUgMzQuMDk3LTIwLjAyNXYtMzguOTY5eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtOTkuNDA1IDExMS44NS0zOS4zMjkgMTYuNDJMMCA5My42MzNsMzQuNjM4LTU4Ljk5NCA1OS41MzUgMzQuNjM5em01Ny45NTQgMzMuMDc1IDUuMDA5IDQyLjM0IDU5LjUzNSAzNC42MzhMMjU2IDE2Mi45MDlsLTYwLjA3Ni0zNC42Mzh6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTI4LjI3IDE2MC4yMDQgMzQuMDk4IDI3LjA2djY5LjI3N0g5NC4xNzN2LTY5LjI3N3ptMzQuMDk4LTkwLjkyN1YwSDk0LjE3M3Y2OS4yNzdsMzQuMDk4IDI3LjQwN3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xNTcuMzU5IDExMy4zNDQgNS4wMDktNDQuMDY3IDU5LjUzNS0zNC42MzlMMjU2IDkzLjYzMmwtNjAuMDc2IDM0LjYzOXpNNjAuMDc2IDEyOC4yNyAwIDE2Mi45MDlsMzQuMDk3IDU4Ljk5NCA2MC4wNzYtMzQuNjM5IDkuOTM2LTQyLjQxOXoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xNjIuMzY4IDEwOC43ODYgMzMuNTU2IDE5LjQ4NS0zMy41NTYgMTkuNDg0LTYuNi0xOS40ODR6bS02OC4xOTUgMC0zNC4wOTcgMTkuNDg1IDM0LjA5NyAxOS40ODQgNy41OC0xOS40ODR6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMTI4LjI3IDg4Ljc2MSAzNC4wOTgtMTkuNDg0djM5LjUxbC0yMi40OTktMy45NDh6bS0zNC4wOTcgNTguOTk0djM5LjUxbDM0LjA5OC0xOS40ODUtMTEuOTQzLTE4LjQ5NnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNjIuMzY4IDE0Ny43NTV2MzkuNTFMMTI4LjI3IDE2Ny43OGwxMy42OTktMTV6TTEyOC4yNyA4OC43NiA5NC4xNzMgNjkuMjc3djM5LjUxbDIyLjM3MS0zLjY4eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTEyOC4yNyA4OC43NjEtMzQuMDk3IDIwLjAyNXYzOC45NjlsMzQuMDk4IDIwLjAyNSAzNC4wOTctMjAuMDI1di0zOC45Njl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TerserLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Terser, brand colour #00B3E3. */
export function TerserLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Terser", style, ...props }: TerserLogoProps) {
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

export default TerserLogo;
