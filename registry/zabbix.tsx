// Zabbix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDEzNSI+PHRpdGxlPlphYmJpeDwvdGl0bGU+PHBhdGggZmlsbD0iI2Q0MDAwMCIgZD0iTTAgMGg1MTJ2MTM0LjFIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjEuOTQgMjAuNDJIOTZ2OS43NWwtNTkuNzMgNzIuODRoNjEuMjV2MTAuNjdoLTc3LjF2LTkuNzZMODAuMTUgMzEuMWgtNTguMnptMTI1LjU3IDEyLjUtMTcuMzggNDYuMzJoMzQuNzV6bS03LjMyLTEyLjVoMTQuMzJsMzUuOTcgOTMuMjZoLTEzLjFsLTguNTQtMjMuNzdoLTQyLjY3bC04LjUzIDIzLjc3aC0xMy40MXptNzYuOCA0OC43NnYzNC4xNGgyMC40MmM3IDAgMTEuODktMS41MyAxNS4yNC00LjI3czQuODctNy4wMSA0Ljg3LTEyLjgtMS41Mi0xMC4wNi00Ljg3LTEyLjgtOC41NC00LjI3LTE1LjI0LTQuMjd6bTAtMzguNHYyOC4wNGgxOC45YzYuMSAwIDEwLjk3LTEuMjIgMTQuMDItMy4zNSAzLjA0LTIuNDQgNC41Ny01LjggNC41Ny0xMC42NyAwLTQuNTctMS41My04LjIzLTQuNTctMTAuNjdzLTcuNjItMy4zNS0xNC4wMi0zLjM1em0tMTIuOC0xMC4zNmgzMi42MWM5Ljc1IDAgMTcuMDcgMi4xMyAyMi41NSA2LjEgNS4xOCAzLjk2IDcuOTMgOS43NSA3LjkzIDE3LjA2IDAgNS44LTEuMjIgMTAuMzYtMy45NyAxMy43MnEtNC4xMSA1LjAzLTExLjg4IDYuNCA5LjYgMS44MyAxNC42MyA4LjIyYzMuMzUgNC4yNyA1LjE4IDkuNDUgNS4xOCAxNS44NSAwIDguMjMtMi43NSAxNC42My04LjU0IDE5LjJzLTEzLjcxIDYuNy0yNC4zOCA2LjdIMjA0LjJ6bTEwMC4yNyA0OC43NnYzNC4xNGgyMC40MmM2LjcgMCAxMS44OC0xLjUzIDE1LjIzLTQuMjdzNC44OC03LjAxIDQuODgtMTIuOC0xLjUyLTEwLjA2LTQuODgtMTIuOC04LjUzLTQuMjctMTUuMjMtNC4yN3ptMC0zOC40djI4LjA0aDE4LjljNi4wOSAwIDEwLjk2LTEuMjIgMTQuMDEtMy4zNSAzLjA1LTIuNDQgNC41Ny01LjggNC41Ny0xMC42NyAwLTQuNTctMS41Mi04LjIzLTQuNTctMTAuNjdzLTcuNjItMy4zNS0xNC4wMi0zLjM1em0tMTIuOC0xMC4zNmgzMi42YzkuNzYgMCAxNy4wNyAyLjEzIDIyLjU2IDYuMSA1LjE4IDMuOTYgNy45MiA5Ljc1IDcuOTIgMTcuMDYgMCA1LjgtMS4yMiAxMC4zNi0zLjk2IDEzLjcycS00LjExIDUuMDMtMTEuODggNi40IDkuNiAxLjgzIDE0LjYyIDguMjJjMy4zNiA0LjI3IDUuMTggOS40NSA1LjE4IDE1Ljg1IDAgOC4yMy0yLjc0IDE0LjYzLTguNTMgMTkuMnMtMTMuNzEgNi43LTI0LjM4IDYuN2gtMzQuMTN6bTg3LjE2IDBoMTIuOHY5My4yNmgtMTIuOHptMzYuODcgMGgxNC4wMmwyMi4yNSAzMy41MiAyMi41NS0zMy41MmgxMy40MUw0NTguNjcgNjRsMzIuOTEgNDkuNjhoLTE0LjAybC0yNS45LTM5LjAxLTI1LjkgMzloLTEzLjcybDMyLjkxLTQ5LjM3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgMTM1Ij48ZGVmcz48bWFzayBpZD0iemFiYml4LW1vbm8tY3V0IiB3aWR0aD0iNTEyIiBoZWlnaHQ9IjEzNSIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHRpdGxlPlphYmJpeDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg1MTJ2MTM0SDB6Ii8+PHBhdGggZD0iTTIyIDIwLjRoNzR2OS44TDM2LjMgMTAzaDYxLjJ2MTAuN2gtNzd2LTkuOGw1OS43LTcyLjhIMjEuOXpNMTQ3LjQgMzMgMTMwIDc5LjNoMzV6bS03LjMtMTIuNWgxNC4zbDM2IDkzLjNoLTEzLjFMMTY4LjcgOTBoLTQyLjZsLTguNiAyMy44aC0xMy40ek0yMTcgNjkuMnYzNC4xaDIwLjRxMTAuNCAwIDE1LjItNC4zYzQuOC00LjMgNS03IDUtMTIuOHMtMS42LTEwLTUtMTIuOC04LjUtNC4yLTE1LjItNC4yem0wLTM4LjR2MjhoMTguOWM2IDAgMTEtMS4yIDE0LTMuM3E0LjYtMy41IDQuNi0xMC43YTEzIDEzIDAgMCAwLTQuNi0xMC43cS00LjQtMy41LTE0LTMuM3ptLTEyLjgtMTAuNGgzMi42YzkuOCAwIDE3IDIuMiAyMi42IDYuMXE3LjggNi4xIDcuOSAxN2EyMSAyMSAwIDAgMS00IDEzLjhxLTQuMSA1LTExLjkgNi40IDkuNiAxLjggMTQuNyA4LjJ0NS4xIDE1LjlhMjMgMjMgMCAwIDEtOC41IDE5LjIgMzggMzggMCAwIDEtMjQuNCA2LjdoLTM0LjF6bTEwMC4zIDQ4Ljh2MzQuMWgyMC40cTEwLjEgMCAxNS4yLTQuM2M1LjEtNC4zIDQuOS03IDQuOS0xMi44cy0xLjUtMTAtNC45LTEyLjhhMjQgMjQgMCAwIDAtMTUuMi00LjJ6bTAtMzguNHYyOGgxOC45YTI1IDI1IDAgMCAwIDE0LTMuM3E0LjUtMy41IDQuNS0xMC43IDAtNy00LjUtMTAuN2MtNC41LTMuNy03LjYtMy4zLTE0LTMuM3ptLTEyLjgtMTAuNGgzMi42cTE0LjQuMSAyMi41IDYuMSA3LjkgNi4xIDggMTdhMjEgMjEgMCAwIDEtNCAxMy44cS00LjEgNS0xMiA2LjQgOS43IDEuOCAxNC43IDguMnQ1LjIgMTUuOWEyMyAyMyAwIDAgMS04LjUgMTkuMiAzOCAzOCAwIDAgMS0yNC40IDYuN2gtMzQuMXptODcuMSAwaDEyLjh2OTMuM2gtMTIuOHptMzYuOSAwaDE0TDQ1MiA1NGwyMi41LTMzLjVINDg4TDQ1OC43IDY0bDMyLjkgNDkuN2gtMTRsLTI2LTM5LTI1LjggMzlINDEybDMzLTQ5LjR6Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoNTEydjEzNUgweiIgbWFzaz0idXJsKCN6YWJiaXgtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ZabbixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zabbix, brand colour #D40000. */
export function ZabbixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zabbix", style, ...props }: ZabbixLogoProps) {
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

export default ZabbixLogo;
