// Heroku logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iIzQzMDA5OCIgZD0iTTIzMC40IDBjMTQgMCAyNS40IDExLjIgMjUuNiAyNS4ydjIzMy42YzAgMTQtMTEuMiAyNS40LTI1LjIgMjUuNkgyNS42Yy0xNCAwLTI1LjQtMTEuMi0yNS42LTI1LjFWMjUuNkMwIDExLjYgMTEuMi4yIDI1LjIgMGguNHptMCAxNC4ySDI1LjZjLTYuMiAwLTExLjIgNS0xMS40IDExLjF2MjMzLjVjMCA2LjIgNSAxMS4zIDExLjEgMTEuNGgyMDUuMWM2LjIgMCAxMS4yLTUgMTEuNC0xMVYyNS41YzAtNi4zLTUuMS0xMS40LTExLjQtMTEuNE02NCAxODVsMzIgMjguNC0zMiAyOC41ek05Mi40IDQyLjd2ODAuN2ExODAgMTgwIDAgMCAxIDUzLjQtOS42YzE3LjYgMCAyOCA2LjkgMzMuOCAxMi43YTQ0IDQ0IDAgMCAxIDEyLjQgMjkuOXY4NS40aC0yOC40di04NWMtLjItNi42LTMuNC0xNC42LTE3LjgtMTQuNkMxMTcgMTQyLjIgODUgMTU2LjUgODQgMTU3bC0yMCA5VjQyLjd6bTk5LjYgMGE4MyA4MyAwIDAgMS0yMS4zIDQ2LjJoLTI4LjVhMTExIDExMSAwIDAgMCAyMS40LTQ2LjJaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iIzczMDRmZiIgZD0iTTIzMC40IDBjMTQgMCAyNS40IDExLjIgMjUuNiAyNS4ydjIzMy42YzAgMTQtMTEuMiAyNS40LTI1LjIgMjUuNkgyNS42Yy0xNCAwLTI1LjQtMTEuMi0yNS42LTI1LjFWMjUuNkMwIDExLjYgMTEuMi4yIDI1LjIgMGguNHptMCAxNC4ySDI1LjZjLTYuMiAwLTExLjIgNS0xMS40IDExLjF2MjMzLjVjMCA2LjIgNSAxMS4zIDExLjEgMTEuNGgyMDUuMWM2LjIgMCAxMS4yLTUgMTEuNC0xMVYyNS41YzAtNi4zLTUuMS0xMS40LTExLjQtMTEuNE02NCAxODVsMzIgMjguNC0zMiAyOC41ek05Mi40IDQyLjd2ODAuN2ExODAgMTgwIDAgMCAxIDUzLjQtOS42YzE3LjYgMCAyOCA2LjkgMzMuOCAxMi43YTQ0IDQ0IDAgMCAxIDEyLjQgMjkuOXY4NS40aC0yOC40di04NWMtLjItNi42LTMuNC0xNC42LTE3LjgtMTQuNkMxMTcgMTQyLjIgODUgMTU2LjUgODQgMTU3bC0yMCA5VjQyLjd6bTk5LjYgMGE4MyA4MyAwIDAgMS0yMS4zIDQ2LjJoLTI4LjVhMTExIDExMSAwIDAgMCAyMS40LTQ2LjJaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjMwLjQgMGMxNCAwIDI1LjQgMTEuMiAyNS42IDI1LjJ2MjMzLjZjMCAxNC0xMS4yIDI1LjQtMjUuMiAyNS42SDI1LjZjLTE0IDAtMjUuNC0xMS4yLTI1LjYtMjUuMVYyNS42QzAgMTEuNiAxMS4yLjIgMjUuMiAwaC40em0wIDE0LjJIMjUuNmMtNi4yIDAtMTEuMiA1LTExLjQgMTEuMXYyMzMuNWMwIDYuMiA1IDExLjMgMTEuMSAxMS40aDIwNS4xYzYuMiAwIDExLjItNSAxMS40LTExVjI1LjVjMC02LjMtNS4xLTExLjQtMTEuNC0xMS40TTY0IDE4NWwzMiAyOC40LTMyIDI4LjV6TTkyLjQgNDIuN3Y4MC43YTE4MCAxODAgMCAwIDEgNTMuNC05LjZjMTcuNiAwIDI4IDYuOSAzMy44IDEyLjdhNDQgNDQgMCAwIDEgMTIuNCAyOS45djg1LjRoLTI4LjR2LTg1Yy0uMi02LjYtMy40LTE0LjYtMTcuOC0xNC42QzExNyAxNDIuMiA4NSAxNTYuNSA4NCAxNTdsLTIwIDlWNDIuN3ptOTkuNiAwYTgzIDgzIDAgMCAxLTIxLjMgNDYuMmgtMjguNWExMTEgMTExIDAgMCAwIDIxLjQtNDYuMloiLz48L3N2Zz4K\") center / contain no-repeat";

export type HerokuLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Heroku, brand colour #430098. */
export function HerokuLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Heroku", style, ...props }: HerokuLogoProps) {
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

export default HerokuLogo;
