// Struts logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iIzIwMmE1YSIgZD0iTTI0MS4wMjYgNzMuOTAyIDEzMC40MTYgOS42NiA5LjY2IDc3LjI4M3YxMzUuMjQ1bDEyMC43NTUgNjcuNjIzIDExNS45MjUtNjcuNjIzVjcxLjQ4N3oiLz48cGF0aCBmaWxsPSIjMmM0NDhhIiBkPSJtOS42NiA3Ny4yODMgMTIwLjc1NSA2Ny42MjNMMjQ2LjM0IDc3LjI4MyAxMzAuNDE1IDkuNjZ6Ii8+PHBhdGggZmlsbD0iIzI4M2E3OSIgZD0ibTI0Ni4zNCA3MS40ODctMzguNjQyIDIwLjI4Ny0uNDgzIDguNjk0LTc2LjggNDQuNDM4VjI4MC4xNWwxMTUuOTI1LTY3LjYyM3oiLz48cGF0aCBmaWxsPSIjMjAyYTVhIiBkPSJNOS42NiA3Ny4yODN2MTM1LjI0NWwxMjAuNzU1IDY3LjYyM1YxNDQuOTA2eiIvPjxwYXRoIGZpbGw9IiMzNTU4YTciIGQ9Ik0wIDIxMi41Mjh2LTQzLjQ3MWwxMzAuNDE1IDc3LjI4M3Y0My40NzF6TTAgNzcuMjgzdjI0LjE1MWwxMzAuNDE1IDc3LjI4M3YtMjQuMTUxeiIvPjxwYXRoIGZpbGw9IiM0MTZmYjUiIGQ9Ik0yNTYgMjEyLjUyOHYtMjQuMTVMMTUwLjIxOSAxNDIuNDlsLTE5LjgwNCAxMi4wNzV2MjMuNjY4bDY0LjI0MiAyOC40OTgtNjQuMjQyIDM5LjYwOHY0My40NzF6Ii8+PHBhdGggZmlsbD0iIzQ3N2ZjMSIgZD0ibTE5NC42NTcgMjA2LjczMi03LjcyOS0yLjg5OC01Ni41MTMgMzIuODQ1TDkuNjYgMTY5LjA1N3YtNS43OTdMMCAxNjkuMDU3bDEzMC40MTUgNzcuMjgzek01Ni45OTYgODYuOTQzbDczLjQyLTQzLjQ3MSA3Ny4yODIgNDguMzAyIDM4LjY0Mi0yMC4yODdMMTMwLjQxNSAwIDAgNzcuMjgzbDEzMC40MTUgNzcuMjgzIDE5LjgwNC0xMi4wNzV6Ii8+PHBhdGggZmlsbD0iIzIwMmE1YSIgZD0ibTIwNy4yMTUgMTAwLjQ2OC40ODMtOC42OTQtNzcuMjgzLTQ4LjMwMi03My40MTkgNDMuNDcxIDguMjEyIDQuODMgNjUuMjA3LTM4LjY0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHBhdGggZmlsbD0iIzQ2NWJiZCIgZD0iTTI0MS4wMjYgNzMuOTAyIDEzMC40MTYgOS42NiA5LjY2IDc3LjI4M3YxMzUuMjQ1bDEyMC43NTUgNjcuNjIzIDExNS45MjUtNjcuNjIzVjcxLjQ4N3oiLz48cGF0aCBmaWxsPSIjM2I1YmI4IiBkPSJtOS42NiA3Ny4yODMgMTIwLjc1NSA2Ny42MjNMMjQ2LjM0IDc3LjI4MyAxMzAuNDE1IDkuNjZ6Ii8+PHBhdGggZmlsbD0iIzNmNWJiZSIgZD0ibTI0Ni4zNCA3MS40ODctMzguNjQyIDIwLjI4Ny0uNDgzIDguNjk0LTc2LjggNDQuNDM4VjI4MC4xNWwxMTUuOTI1LTY3LjYyM3oiLz48cGF0aCBmaWxsPSIjNDY1YmJkIiBkPSJNOS42NiA3Ny4yODN2MTM1LjI0NWwxMjAuNzU1IDY3LjYyM1YxNDQuOTA2eiIvPjxwYXRoIGZpbGw9IiMzOTVlYjMiIGQ9Ik0wIDIxMi41Mjh2LTQzLjQ3MWwxMzAuNDE1IDc3LjI4M3Y0My40NzF6TTAgNzcuMjgzdjI0LjE1MWwxMzAuNDE1IDc3LjI4M3YtMjQuMTUxeiIvPjxwYXRoIGZpbGw9IiM0MTZmYjUiIGQ9Ik0yNTYgMjEyLjUyOHYtMjQuMTVMMTUwLjIxOSAxNDIuNDlsLTE5LjgwNCAxMi4wNzV2MjMuNjY4bDY0LjI0MiAyOC40OTgtNjQuMjQyIDM5LjYwOHY0My40NzF6Ii8+PHBhdGggZmlsbD0iIzQ3N2ZjMSIgZD0ibTE5NC42NTcgMjA2LjczMi03LjcyOS0yLjg5OC01Ni41MTMgMzIuODQ1TDkuNjYgMTY5LjA1N3YtNS43OTdMMCAxNjkuMDU3bDEzMC40MTUgNzcuMjgzek01Ni45OTYgODYuOTQzbDczLjQyLTQzLjQ3MSA3Ny4yODIgNDguMzAyIDM4LjY0Mi0yMC4yODdMMTMwLjQxNSAwIDAgNzcuMjgzbDEzMC40MTUgNzcuMjgzIDE5LjgwNC0xMi4wNzV6Ii8+PHBhdGggZmlsbD0iIzQ2NWJiZCIgZD0ibTIwNy4yMTUgMTAwLjQ2OC40ODMtOC42OTQtNzcuMjgzLTQ4LjMwMi03My40MTkgNDMuNDcxIDguMjEyIDQuODMgNjUuMjA3LTM4LjY0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjkwIj48ZGVmcz48bWFzayBpZD0ic3RydXRzLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI5MCI+PGcgZmlsbD0iIzAwMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI0MS4wMjYgNzMuOTAyIDEzMC40MTYgOS42NiA5LjY2IDc3LjI4M3YxMzUuMjQ1bDEyMC43NTUgNjcuNjIzIDExNS45MjUtNjcuNjIzVjcxLjQ4N3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtOS42NiA3Ny4yODMgMTIwLjc1NSA2Ny42MjNMMjQ2LjM0IDc3LjI4MyAxMzAuNDE1IDkuNjZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTI0Ni4zNCA3MS40ODctMzguNjQyIDIwLjI4Ny0uNDgzIDguNjk0LTc2LjggNDQuNDM4VjI4MC4xNWwxMTUuOTI1LTY3LjYyM3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOS42NiA3Ny4yODN2MTM1LjI0NWwxMjAuNzU1IDY3LjYyM1YxNDQuOTA2eiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0wIDIxMi41Mjh2LTQzLjQ3MWwxMzAuNDE1IDc3LjI4M3Y0My40NzF6TTAgNzcuMjgzdjI0LjE1MWwxMzAuNDE1IDc3LjI4M3YtMjQuMTUxeiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0yNTYgMjEyLjUyOHYtMjQuMTVMMTUwLjIxOSAxNDIuNDlsLTE5LjgwNCAxMi4wNzV2MjMuNjY4bDY0LjI0MiAyOC40OTgtNjQuMjQyIDM5LjYwOHY0My40NzF6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTE5NC42NTcgMjA2LjczMi03LjcyOS0yLjg5OC01Ni41MTMgMzIuODQ1TDkuNjYgMTY5LjA1N3YtNS43OTdMMCAxNjkuMDU3bDEzMC40MTUgNzcuMjgzek01Ni45OTYgODYuOTQzbDczLjQyLTQzLjQ3MSA3Ny4yODIgNDguMzAyIDM4LjY0Mi0yMC4yODdMMTMwLjQxNSAwIDAgNzcuMjgzbDEzMC40MTUgNzcuMjgzIDE5LjgwNC0xMi4wNzV6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTIwNy4yMTUgMTAwLjQ2OC40ODMtOC42OTQtNzcuMjgzLTQ4LjMwMi03My40MTkgNDMuNDcxIDguMjEyIDQuODMgNjUuMjA3LTM4LjY0eiIvPjwvZz48L21hc2s+PC9kZWZzPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjkwIiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjc3RydXRzLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type StrutsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Struts, brand colour #202A5A. */
export function StrutsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Struts", style, ...props }: StrutsLogoProps) {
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

export default StrutsLogo;
