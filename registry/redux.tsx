// Redux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NCI+PHBhdGggZmlsbD0iIzc2NGFiYyIgZD0iTTE3Ny4zOCAxNjkuNzNhMTguMjUgMTguMjUgMCAwIDAgMTYuMjktMTguOSAxOC4zIDE4LjMgMCAwIDAtMTguMjQtMTcuNTloLS42NWExOC4yMyAxOC4yMyAwIDAgMC0xNy42IDE4LjkgMTguNyAxOC43IDAgMCAwIDUuMjEgMTIuMDVjLTExLjA3IDIxLjgzLTI4LjAxIDM3LjgtNTMuNDIgNTEuMTUtMTcuMjcgOS4xMi0zNS4xOCAxMi4zOC01My4xIDEwLjEtMTQuNjYtMS45NS0yNi4wNi04LjQ3LTMzLjIzLTE5LjIyLTEwLjQzLTE1Ljk2LTExLjQtMzMuMjMtMi42LTUwLjUgNi4xOC0xMi4zOCAxNS45Ni0yMS41IDIyLjE1LTI2LjA2YTE3NiAxNzYgMCAwIDEtNC4yNC0xNi42MWMtNDcuMjQgMzQuMi00Mi4zNSA4MC40Ny0yOC4wMiAxMDIuMyAxMC43NSAxNi4yOCAzMi41OCAyNi4zOCA1Ni42OSAyNi4zOCA2LjUxIDAgMTMuMDMtLjY1IDE5LjU0LTIuMjggNDEuNy04LjE0IDczLjMtMzIuOSA5MS4yMi02OS43Mm01Ny4zNC00MC40Yy0yNC43Ni0yOC45OS02MS4yNS00NC45NS0xMDIuOTUtNDQuOTVoLTUuMmExNy45IDE3LjkgMCAwIDAtMTUuOTctOS43OGgtLjY1YTE4LjIzIDE4LjIzIDAgMCAwLTE3LjYgMTguOSAxOC4zIDE4LjMgMCAwIDAgMTguMjUgMTcuNmguNjVhMTguNCAxOC40IDAgMCAwIDE1Ljk2LTExLjA4aDUuODdjMjQuNzUgMCA0OC4yMSA3LjE2IDY5LjM5IDIxLjE3IDE2LjI4IDEwLjc1IDI4LjAxIDI0Ljc2IDM0LjUzIDQxLjcgNS41NCAxMy42OCA1LjIgMjcuMDQtLjY1IDM4LjQ0LTkuMTMgMTcuMjctMjQuNDQgMjYuNzItNDQuNjMgMjYuNzItMTMuMDQgMC0yNS40MS0zLjkxLTMxLjkzLTYuODRhMTkzIDE5MyAwIDAgMS0xNC42NiAxMS43MmMxNCA2LjUyIDI4LjM0IDEwLjEgNDIuMDIgMTAuMSAzMS4yOCAwIDU0LjQtMTcuMjYgNjMuMi0zNC41MyA5LjQ1LTE4LjkgOC44LTUxLjQ3LTE1LjYzLTc5LjE2bS0xNjUuNSA0NS45M2ExOC4zIDE4LjMgMCAwIDAgMTguMjUgMTcuNmguNjVhMTguMjMgMTguMjMgMCAwIDAgMTcuNi0xOC45IDE4LjMgMTguMyAwIDAgMC0xOC4yNS0xNy42aC0uNjVjLS42NiAwLTEuNjMgMC0yLjI4LjMzLTEzLjM2LTIyLjE1LTE4LjktNDYuMjYtMTYuOTQtNzIuMzIgMS4zLTE5LjU1IDcuODItMzYuNSAxOS4yMi01MC41IDkuNDQtMTIuMDUgMjcuNjktMTcuOTIgNDAuMDctMTguMjQgMzQuNTMtLjY2IDQ5LjE5IDQyLjM1IDUwLjE3IDU5LjYxIDQuMjMuOTggMTEuNCAzLjI2IDE2LjI4IDQuOUMxODkuNDQgMjcuMzYgMTU2Ljg2IDAgMTI1LjU4IDBjLTI5LjMyIDAtNTYuMzUgMjEuMTgtNjcuMSA1Mi40NS0xNSA0MS43LTUuMjIgODEuNzcgMTMuMDMgMTEzLjM3LTEuNjMgMi4yOC0yLjYxIDUuODctMi4yOCA5LjQ1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNjMgMTYuNWExLjY2IDEuNjYgMCAwIDAgMS41LTEuNzUgMS43MyAxLjczIDAgMCAwLTEuNy0xLjY1aC0uMDdhMS43IDEuNyAwIDAgMC0xLjY0IDEuNzdjLjAzLjQ4LjIyLjg3LjQ5IDEuMTVhMTEgMTEgMCAwIDEtNSA0LjggOC4yIDguMiAwIDAgMS00Ljk1LjkzIDQuMyA0LjMgMCAwIDEtMy4xMS0xLjggNC41IDQuNSAwIDAgMS0uMjYtNC43MyA3IDcgMCAwIDEgMi4xLTIuNDUgMTAgMTAgMCAwIDEtLjQyLTEuNTRDLS44NyAxNC40MS0uNDIgMTguNzUuOTMgMjAuOGMxIDEuNSAzLjA2IDIuNDYgNS4zIDIuNDZxLjkyLjAyIDEuODUtLjJjMy45LS43NCA2Ljg1LTMuMDggOC41NC02LjUyem01LjM1LTMuNzRhMTIuNCAxMi40IDAgMCAwLTkuNjMtNC4yM2gtLjUxYy0uMjYtLjU1LS44NC0uOS0xLjUtLjloLS4wNGMtLjk1IDAtMS42OC44MS0xLjY1IDEuNzYuMDMuOS44IDEuNjQgMS43IDEuNjRoLjA4YTEuNyAxLjcgMCAwIDAgMS41LTEuMDVoLjU1cTMuNDguMDEgNi41IDJhOC4yIDguMiAwIDAgMSAzLjIzIDMuOWMuNTQgMS4yOC41IDIuNTQtLjA1IDMuNmE0LjUgNC41IDAgMCAxLTQuMiAyLjVjLTEuMiAwLTIuMzYtLjM3LTIuOTYtLjY0LS4zNi4zLS45Ni44LTEuNCAxLjFxMiAuOTIgMy45NS45NGMyLjkyIDAgNS4xLTEuNjUgNS45Mi0zLjI0LjktMS44LjgyLTQuODItMS40Ny03LjQxek02LjUgMTcuMDRjLjAzLjkuOCAxLjY1IDEuNyAxLjY1aC4wN2ExLjcgMS43IDAgMCAwIDEuNjUtMS43N2MwLS45LS43OC0xLjY1LTEuNy0xLjY1aC0uMDZxLS4xIDAtLjIyLjAzYTExLjIgMTEuMiAwIDAgMS0xLjU3LTYuNzcgOCA4IDAgMCAxIDEuOC00LjczIDUuMyA1LjMgMCAwIDEgMy43NC0xLjcxYzMuMjQtLjA2IDQuNTggMy45NyA0LjY5IDUuNTdsMS41LjQ1QzE3Ljc0IDMuMiAxNC42OS42MiAxMS43Ni42MmMtMi43NCAwLTUuMjcgMi02LjI5IDQuOTItMS40IDMuODktLjQ4IDcuNjQgMS4yMyAxMC42My0uMTUuMi0uMjQuNTQtLjIxLjg3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ReduxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Redux, brand colour #764ABC. */
export function ReduxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Redux", style, ...props }: ReduxLogoProps) {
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

export default ReduxLogo;
