// Terser logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzAwYjNlMyIgZD0ibTk5LjQgMTExLjg1LTM5LjMyIDE2LjQyTDAgOTMuNjNsMzQuNjQtNTkgNTkuNTMgMzQuNjV6bTU3Ljk2IDMzLjA4IDUgNDIuMzQgNTkuNTQgMzQuNjMgMzQuMS01OS02MC4wOC0zNC42M3oiLz48cGF0aCBmaWxsPSIjZmZjODQzIiBkPSJtMTI4LjI3IDE2MC4yIDM0LjEgMjcuMDZ2NjkuMjhoLTY4LjJ2LTY5LjI4em0zNC4xLTkwLjkyVjBoLTY4LjJ2NjkuMjhsMzQuMSAyNy40eiIvPjxwYXRoIGZpbGw9IiNmZjQzMzgiIGQ9Im0xNTcuMzYgMTEzLjM0IDUtNDQuMDYgNTkuNTQtMzQuNjQgMzQuMSA1OS02MC4wOCAzNC42M3ptLTk3LjI4IDE0LjkzTDAgMTYyLjkxbDM0LjEgNTkgNjAuMDctMzQuNjUgOS45NC00Mi40MnoiLz48cGF0aCBmaWxsPSIjMDAyZjMyIiBkPSJtMTYyLjM3IDEwOC43OSAzMy41NSAxOS40OC0zMy41NSAxOS40OS02LjYtMTkuNDl6bS02OC4yIDAtMzQuMSAxOS40OCAzNC4xIDE5LjQ5IDcuNTgtMTkuNDl6Ii8+PHBhdGggZmlsbD0iI2ZmMzUwZiIgZD0ibTEyOC4yNyA4OC43NiAzNC4xLTE5LjQ4djM5LjVsLTIyLjUtMy45NHptLTM0LjEgNTl2MzkuNWwzNC4xLTE5LjQ4LTExLjk0LTE4LjV6Ii8+PHBhdGggZmlsbD0iIzAwOGMzYyIgZD0iTTE2Mi4zNyAxNDcuNzZ2MzkuNWwtMzQuMS0xOS40OCAxMy43LTE1em0tMzQuMS01OS0zNC4xLTE5LjQ4djM5LjVsMjIuMzctMy42N3oiLz48cGF0aCBmaWxsPSIjMDAyNTBkIiBkPSJtMTI4LjI3IDg4Ljc2LTM0LjEgMjAuMDN2MzguOTZsMzQuMSAyMC4wMyAzNC4xLTIwLjAydi0zOC45N3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzAwYjNlMyIgZD0ibTk5LjQgMTExLjg1LTM5LjMyIDE2LjQyTDAgOTMuNjNsMzQuNjQtNTkgNTkuNTMgMzQuNjV6bTU3Ljk2IDMzLjA4IDUgNDIuMzQgNTkuNTQgMzQuNjMgMzQuMS01OS02MC4wOC0zNC42M3oiLz48cGF0aCBmaWxsPSIjZmZjODQzIiBkPSJtMTI4LjI3IDE2MC4yIDM0LjEgMjcuMDZ2NjkuMjhoLTY4LjJ2LTY5LjI4em0zNC4xLTkwLjkyVjBoLTY4LjJ2NjkuMjhsMzQuMSAyNy40eiIvPjxwYXRoIGZpbGw9IiNmZjQzMzgiIGQ9Im0xNTcuMzYgMTEzLjM0IDUtNDQuMDYgNTkuNTQtMzQuNjQgMzQuMSA1OS02MC4wOCAzNC42M3ptLTk3LjI4IDE0LjkzTDAgMTYyLjkxbDM0LjEgNTkgNjAuMDctMzQuNjUgOS45NC00Mi40MnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTYyLjM3IDEwOC43OSAzMy41NSAxOS40OC0zMy41NSAxOS40OS02LjYtMTkuNDl6bS02OC4yIDAtMzQuMSAxOS40OCAzNC4xIDE5LjQ5IDcuNTgtMTkuNDl6Ii8+PHBhdGggZmlsbD0iI2ZmMzUwZiIgZD0ibTEyOC4yNyA4OC43NiAzNC4xLTE5LjQ4djM5LjVsLTIyLjUtMy45NHptLTM0LjEgNTl2MzkuNWwzNC4xLTE5LjQ4LTExLjk0LTE4LjV6Ii8+PHBhdGggZmlsbD0iIzAwOGMzYyIgZD0iTTE2Mi4zNyAxNDcuNzZ2MzkuNWwtMzQuMS0xOS40OCAxMy43LTE1em0tMzQuMS01OS0zNC4xLTE5LjQ4djM5LjVsMjIuMzctMy42N3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTI4LjI3IDg4Ljc2LTM0LjEgMjAuMDN2MzguOTZsMzQuMSAyMC4wMyAzNC4xLTIwLjAydi0zOC45N3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtOTkuNCAxMTEuOS0zOS4zIDE2LjRMMCA5My42bDM0LjYtNTkgNTkuNiAzNC43em01OCAzMyA1IDQyLjQgNTkuNSAzNC42IDM0LjEtNTktNjAtMzQuNnptLTI5LjEgMTUuMyAzNCAyN3Y2OS4zaC02OHYtNjkuMnptMzQtOTFWMGgtNjh2NjkuM2wzNCAyNy40em0tNC45IDQ0LjEgNS00NCA1OS41LTM0LjcgMzQuMSA1OS02MCAzNC43em0tOTcuMyAxNUwwIDE2Mi45bDM0LjEgNTkgNjAtMzQuNiAxMC00Mi41eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTE2Mi40IDEwOC44IDMzLjUgMTkuNS0zMy41IDE5LjUtNi42LTE5LjV6bS02OC4yIDBMNjAgMTI4LjNsMzQgMTkuNSA3LjctMTkuNXptMzQuMS0yMCAzNC0xOS41djM5LjVsLTIyLjQtNHptLTM0LjEgNTl2MzkuNWwzNC0xOS41LTExLjktMTguNXptNjguMiAwdjM5LjVsLTM0LjEtMTkuNSAxMy43LTE1em0tMzQuMS01OUw5NC4yIDY5LjN2MzkuNWwyMi4zLTMuN3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMjguMyA4OC44LTM0LjEgMjB2MzlsMzQgMjAgMzQuMi0yMHYtMzl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
