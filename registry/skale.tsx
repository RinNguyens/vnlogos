// SKALE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InNrYWxlLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48ZyBjbGlwLXBhdGg9InVybCgjc2thbGUtYykiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik01My43IDQ5LjljLS43LjYtLjcgMTQ5LjYgMCAxNTAuMi42LjcgMTI5LjguNiAxMzAuNCAwYTU4IDU4IDAgMCAwIDAtMTUuMmMtLjUtLjQtNC43LS40LTU2LjMtLjQtNTMuNyAwLTU1LjcgMC01Ni4xLS40LS43LS44LS43LTExNy42IDAtMTE4LjIuNC0uNCA0LjctLjQgNTYuMi0uNCA1My43IDAgNTUuOCAwIDU2LjItLjVhNTggNTggMCAwIDAgMC0xNWMtLjctLjctMTI5LjgtLjctMTMwLjQtLjFtMTI0IDI4LjgtMi44LjNjLTEyIDEuNS0yMS42IDguMi0yNS4xIDE3LjgtMiA1LjQtMiAxMi45LjEgMTguNHEzIDcuNiAxMS43IDExLjhjMy42IDEuNyA2LjMgMi40IDE0LjcgMy45YTExNCAxMTQgMCAwIDEgMTYuNiAzLjNxNS40IDEuOSA3LjMgNmMxIDIuMyAxIDYuMy0uMSA4LjYtMi43IDUuNS05LjggOC4xLTE5LjUgNy4zcS0xMy4zLTEuMy0xNi40LTEwLjNjLS45LTIuOCAwLTIuNi05LjYtMi42LTcgMC04LjMuMS04LjYuNC0uNi44LjIgNC42IDEuOCA4LjZhMzEgMzEgMCAwIDAgMjIgMTcuOSA1OSA1OSAwIDAgMCAyOC4zLS4yYzEzLjYtNCAyMS43LTEzLjkgMjEuNy0yNi43IDAtMTAuNC01LTE4LjQtMTQuMS0yMi43YTUwIDUwIDAgMCAwLTE0LTMuOWwtMTEuNC0yYy05LjgtMS43LTEzLjYtNC41LTEzLjYtMTAgMC02LjMgNi0xMC4zIDE1LjYtMTAuM3ExMS45IDAgMTUuNCA3LjVhOSA5IDAgMCAwIDEuNiAyLjVjLjYuMyAxNi41LjMgMTYuOS0uMS41LS41LjQtMS40LS41LTQuMi0zLjUtMTItMTMtMTkuMy0yNy4zLTIxLjEtMi43LS40LTktLjUtMTAuNy0uMiIvPjwvZz48L3N2Zz4K";

export type SkaleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SKALE, brand colour #000000. */
export function SkaleLogo({ size = 48, alt = "SKALE", style, ...props }: SkaleLogoProps) {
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

export default SkaleLogo;
