// CentOS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkNlbnRPUzwvdGl0bGU+PHBhdGggZmlsbD0iI2ExNGY4YyIgZD0iTTE2MS4xMiAyNTEuNjA5YzY4LjI2Ny0xOC4yOTIgMTA4Ljc4LTg4LjQ2MiA5MC40ODgtMTU2LjczQzIzMy4zMTYgMjYuNjE0IDE2My4xNDYtMTMuOSA5NC44NzkgNC4zOTMgMjYuNjEzIDIyLjY4NC0xMy45IDkyLjg1NCA0LjM5MiAxNjEuMTIxczg4LjQ2MiAxMDguNzggMTU2LjcyOSA5MC40ODgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI4IDMxLjE1OSA5OS42MzQgNTkuNTI0bC00MC4xMTEtLjAwMy0uMDAzIDQwLjExNEwzMS4xNTYgMTI4bDI4LjM2NCAyOC4zNjMuMDAxIDQwLjExNSA0MC4xMTMtLjAwMkwxMjggMjI0Ljg0MmwyOC4zNjMtMjguMzY2IDQwLjExNi0uMDAyLS4wMDItNDAuMTFMMjI0Ljg0NCAxMjhsLTI4LjM3LTI4LjM2My00MC4xMTItNDAuMTExem04LjYxIDI4LjM2M3YzMC42MDJMMTI4IDk4LjczM2wtOC42MS04LjYxVjU5LjUyNXpNODUuNjYzIDczLjQ5bDIxLjY0IDIxLjY0MS4wMDMgMTIuMTcyLTEyLjE3OS4wMDNMNzMuNDkgODUuNjY1em0tMjYuMTQ0IDQ1LjloMzAuNjAzbDguNjA5IDguNjEtOC42MSA4LjYwOUg1OS41MnptMTA1LjY2NyAwaDMwLjYwMnYxNy4yMTloLTMwLjYwMmwtOC42MS04LjYxem0tNjkuNTcgMjguODE3aDEyLjE3NXYxMi4xNzRsLTIxLjYzOSAyMS42NC0xMi4xNzUtMTIuMTc2em01Mi41OTMtLjAwMiAxMi4xNzMuMDAyIDIxLjYzOSAyMS42MzgtMTIuMTc1IDEyLjE3NS0yMS42NC0yMS42Mzl6bS0yMC4yMSA4LjM3IDguNjEgOC42MXYzMC42MDJoLTE3LjIydi0zMC42MDJ6Ii8+PHBhdGggZmlsbD0iI2VmYTcyNCIgZD0ibTEzNi42MSAxMDguMjE4LTguNjEgNy42MDgtOC42MS03LjYxdjExLjE3NWgtMTEuMTc0bDcuNjA5IDguNjEtNy42MSA4LjYwOWgxMS4xNzZ2MTEuMTczbDguNjA5LTcuNjA4IDguNjEgNy42MVYxMzYuNjFoMTEuMTcybC03LjYwNy04LjYxIDcuNjEtOC42MDlIMTM2LjYxem0xOS43NzctNDguNjY4IDEzLjk0NSAxMy45NDUtMjEuNjQgMjEuNjM5djEyLjE3NGgxMi4xNzVsMjEuNjQtMjEuNjM4TDE5Ni41IDk5LjY2M2wtLjAyMi00MC4xMzh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDc2LjA2NiA4Ljg4MyAzLjI4SDMuMzQ4djUuNDM0TDAgMTIuMDFsMy4zNDkgMy4yOTh2NS4zOWg1LjM3NGwzLjI4NSAzLjIzNiAzLjI4NS0zLjIzNmg1LjQzdi01LjM3NEwyNCAxMi4wMjZsLTMuMjMyLTMuMjUyVjMuMzIxSDE1LjMxem0wIC43NDkgMi40OSAyLjUwNmgtMS42OXY2LjQ0MWwtLjguODA1LS44MS0uODE1VjMuMjhIOS42Mjd6bS04LjIgMi45OTFoNC40ODNMNi40ODUgNS42OTJsNC4yNTMgNC4yNzl2LjY1NEg5Ljk0TDUuNjc0IDYuNDIzbC0xLjc5OCAxLjc3em01LjIyNyAwaDEuNjM1djUuNDE1bC0zLjUwOS0zLjUzem00LjMwMi4wNDNoMS42ODdsMS44MyAxLjg0Mi0zLjUxNyAzLjUzOXptMi40MzEgMGg0LjQwNHY0LjM5NGwtMS44My0xLjg0Mi00LjI0MSA0LjI2N2gtLjc2NHYtLjY5bDQuMjYxLTQuMjg3em0yLjU3NCAzLjMgMS44MyAxLjg0M3YxLjY3NmgtNS4zMjd6bS0xMi43MzUuMDEzIDMuNTE1IDMuNDYySDMuODc2di0xLjY5ek0zLjM0OCA5LjQ1NHYxLjY5N2g2LjM3N2wuODcxLjg1OC0uNzgyLjc3SDMuMzV2MS43ODZMLjc1MyAxMi4wMXptMTcuNDIuMDY4IDIuNDg4IDIuNTAzLTIuNTMzIDIuNTV2LTEuNzk2aC02LjQxbC0uNzUtLjc1NC44MjUtLjgzaDYuMzh6bS05LjUwMi45NzguODEuODE1LjE4Ni0uMTg4LjYxNC0uNjE4di42ODZoLjc2OGwtLjgyNS44My43NS43NTRoLS43MTl2LjgwOGwtLjg0Mi0uODMtLjc0MS43M3YtLjcwN2gtLjdsLjc4MS0uNzctLjE4OC0uMTg2LS42ODItLjY3MmguNzg4em0tNy4zOSAyLjgwN2g1LjQwMmwtMy42MDMgMy41NS0xLjc5OC0xLjc3MnptNi4xNTQgMGguNzA4di43bC00LjQwNCA0LjMzOCAxLjg1MiAxLjgyNGgtNC4zMXYtNC4zNDJsMS43OTggMS43N3ptMy4zNDggMGguNzE1bDQuMzE3IDQuMzQzLjE4Ni0uMTg3IDEuNTk5LTEuNjF2NC4zMTZoLTQuMzY2bDEuODUzLTEuODI1LS4xODgtLjE4NS00LjExNi00LjA1NHptMS40NiAwaDUuMzU3djEuNzk4bC0xLjc4NSAxLjc5NnptLTIuODMuMTkxLjg0Mi44Mjl2Ni4zN2gxLjY5MWwtMi41MzIgMi40OTUtMi41MzMtMi40OTVoMS43OVYxNC4yM3ptLTEuMjcgMS4yNTF2NS40Mkg4LjkzOWwtMS44NTItMS44MjN6bTIuNjQuMDk3IDMuNTUyIDMuNDk5LTEuODUzIDEuODI1aC0xLjd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CentosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CentOS, brand colour #262577. */
export function CentosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CentOS", style, ...props }: CentosLogoProps) {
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

export default CentosLogo;
