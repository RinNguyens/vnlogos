// Sysdig logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNyI+PHBhdGggZmlsbD0iIzAwYWJjNyIgZD0iTTE5OC44MSA5OC42NmExMC40IDEwLjQgMCAwIDEgOC45OCA1LjI0bDM1LjU4IDYxLjYzYzI1LjM3IDQzLjk0IDExLjQ3IDEwNC44LTMyLjM0IDE0MS41N2ExMCAxMCAwIDAgMS0zLjExIDEuOCAxMjkgMTI5IDAgMCAxLTQzLjk2IDcuNzhjLTM5LjQ2IDAtNzYuMjgtMTguNDYtOTQuOC01MC41NkwyNi44IDE5Mi43N2ExMC4zNSAxMC4zNSAwIDAgMSAzLjc5LTE0LjEzbDI4Ljg0LTE2LjY2YTEwLjM1IDEwLjM1IDAgMSAxIDEwLjM1IDE3LjkzTDQ5LjkgMTkxLjM5bDM3LjE3IDY0LjM5YzIwLjE2IDM0LjkgNjguMDcgNDkuNDYgMTEyLjA1IDM0LjI4IDM1LjEzLTMwLjUgNDYuNDgtNzkuMjcgMjYuMzMtMTE0LjE4bC0zNS41OC02MS42M2ExMC4zNSAxMC4zNSAwIDAgMSA4Ljk0LTE1LjZtLTEwOC43NCA5Ni42Yy4xMi4yMSA2LjY2IDExLjg2IDEyLjkgMjIuODlsLjU4IDEuMDNjMy4zIDUuODMgNi40NSAxMS4zOCA4LjQ1IDE0Ljg0IDE0LjU3IDI1LjI1IDQxLjI3IDM0Ljg5IDcxLjQgMjUuNzhhMTAuMzUgMTAuMzUgMCAxIDEgNS45OSAxOS44MSA5NiA5NiAwIDAgMS0yNy42OCA0LjI1IDc2LjIgNzYuMiAwIDAgMS02Ny42My0zOS40OSAyMjA5IDIyMDkgMCAwIDEtOC40LTE0LjczbC0uNTctMS4wMi0uNTgtMS4wMi0uNTgtMS4wMy0uNTgtMS4wMi0uNTctMS4wMi0xMC44LTE5LjJhMTAuMzUgMTAuMzUgMCAxIDEgMTguMDctMTAuMDdNMTkuMjcgNS4xbDEyMi4yNyAyMTEuNzdjMy4zMyA1Ljc3IDEyLjc5IDE1LjY4IDI0LjY4IDExLjg0YTEwLjM1IDEwLjM1IDAgMSAxIDYuMzUgMTkuNyAzOCAzOCAwIDAgMS0xMS43MiAxLjg4Yy0xNi4zNSAwLTMwLjItMTAuODktMzcuMjQtMjMuMDdMMS4zNSAxNS40NUExMC4zNSAxMC4zNSAwIDAgMSAxOS4yNyA1LjExbTg5Ljc2IDYwLjk2IDI5LjEzIDUwLjQ2IDE4LjUzLTEwLjdhMTAuMzUgMTAuMzUgMCAwIDEgMTAuMzUgMTcuOTNsLTI3LjQ5IDE1Ljg3YTEwLjQgMTAuNCAwIDAgMS00LjgxIDEuMzhoLS42OWExMC40IDEwLjQgMCAwIDEtOC42NC01LjE3bC0zNC4zLTU5LjQyYTEwLjM1IDEwLjM1IDAgMCAxIDE3LjkyLTEwLjM1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNyI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTk4LjggOTguN2ExMCAxMCAwIDAgMSA5IDUuMmwzNS42IDYxLjZjMjUuMyA0NCAxMS40IDEwNC44LTMyLjQgMTQxLjZhMTAgMTAgMCAwIDEtMyAxLjggMTI5IDEyOSAwIDAgMS00NCA3LjhjLTM5LjUgMC03Ni4zLTE4LjUtOTQuOC01MC42bC00Mi40LTczLjNhMTAuNCAxMC40IDAgMCAxIDMuOC0xNC4yTDU5LjQgMTYyYTEwLjMgMTAuMyAwIDEgMSAxMC40IDE4bC0xOS45IDExLjQgMzcuMiA2NC40YzIwLjEgMzQuOSA2OCA0OS40IDExMiAzNC4zIDM1LjEtMzAuNSA0Ni41LTc5LjMgMjYuNC0xMTQuMmwtMzUuNi02MS43YTEwLjMgMTAuMyAwIDAgMSA5LTE1LjVNOTAgMTk1LjJjMCAuMyA2LjYgMTIgMTIuOSAyM2wuNiAxTDExMiAyMzRjMTQuNiAyNS4zIDQxLjMgMzQuOSA3MS40IDI1LjhhMTAuMyAxMC4zIDAgMSAxIDYgMTkuOCA5NiA5NiAwIDAgMS0yNy43IDQuMyA3NiA3NiAwIDAgMS02Ny42LTM5LjVsLTguNC0xNC44LS42LTEtLjYtMS0uNS0xLS42LTEtLjYtMUw3MiAyMDUuMmExMC4zIDEwLjMgMCAxIDEgMTgtMTBNMTkuNCA1bDEyMi4xIDIxMmMzLjQgNS43IDEyLjggMTUuNyAyNC43IDExLjhhMTAuMyAxMC4zIDAgMSAxIDYuNCAxOS43IDM4IDM4IDAgMCAxLTExLjggMS45IDQ1IDQ1IDAgMCAxLTM3LjItMjNMMS4zIDE1LjRBMTAuMyAxMC4zIDAgMCAxIDE5LjMgNU0xMDkgNjZsMjkuMiA1MC40IDE4LjUtMTAuN2ExMC4zIDEwLjMgMCAwIDEgMTAuMyAxOGwtMjcuNCAxNS44YTEwIDEwIDAgMCAxLTQuOSAxLjRoLS43YTEwIDEwIDAgMCAxLTguNi01LjJMOTEuMSA3Ni40YTEwLjMgMTAuMyAwIDAgMSAxOC0xMC4zIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SysdigLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sysdig, brand colour #00ABC7. */
export function SysdigLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sysdig", style, ...props }: SysdigLogoProps) {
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

export default SysdigLogo;
