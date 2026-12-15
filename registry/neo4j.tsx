// Neo4j logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0NTgxYzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuNjI5IDEzLjIyN2MtLjU5MyAwLTEuMTM5LjItMS41OC41MzNsLTIuODkyLTEuOTc2YTIuNiAyLjYgMCAwIDAgLjEwMS0uNzExIDIuNjMzIDIuNjMzIDAgMCAwLTIuNjI5LTIuNjI5QTIuNjMgMi42MyAwIDAgMCAwIDExLjA3M2EyLjYzIDIuNjMgMCAwIDAgMi42MjkgMi42MjljLjU5MyAwIDEuMTM5LS4yIDEuNTc5LS41MzNMNy4xIDE1LjE0NWMtLjA2My4yMjYtLjEuNDY1LS4xLjcxMSAwIC4yNDcuMDM3LjQ4NC4xLjcxMWwtMi44OTIgMS45NzZhMi42IDIuNiAwIDAgMC0xLjU3OS0uNTMzQTIuNjMgMi42MyAwIDAgMCAwIDIwLjYzOWEyLjYzIDIuNjMgMCAwIDAgMi42MjkgMi42MjkgMi42MyAyLjYzIDAgMCAwIDIuNjI5LTIuNjI5YzAtLjI0Ny0uMDM3LS40ODUtLjEwMS0uNzExbDIuODkyLTEuOTc2Yy40NDEuMzMzLjk4Ny41MzMgMS41OC41MzNhMi42MzMgMi42MzMgMCAwIDAgMi42MjktMi42MjljMC0xLjQ1LTEuMTgtMi42MjktMi42MjktMi42MjlNMTYuMTEyLjczMmMtNC43MiAwLTcuODg4IDIuNzQ4LTcuODg4IDguMDgydjMuODAyYTMuNTMgMy41MyAwIDAgMSAzLjA3MS4wMDh2LTMuODFjMC0zLjQ1OSAxLjkwNy01LjIzNyA0LjgxNy01LjIzN3M0LjgxNyAxLjc3OCA0LjgxNyA1LjIzN3Y4LjMwOUgyNFY4LjgxNEMyNCAzLjQ0OCAyMC44MzIuNzMyIDE2LjExMi43MzIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS42MyAxMy4yM3EtLjkxLjAyLTEuNTguNTNsLTIuOS0xLjk4YTMgMyAwIDAgMCAuMS0uNyAyLjYzIDIuNjMgMCAwIDAtMi42Mi0yLjY0QTIuNjMgMi42MyAwIDAgMCAwIDExLjA3YTIuNjMgMi42MyAwIDAgMCAyLjYzIDIuNjNxLjkxLS4wMiAxLjU4LS41M2wyLjg5IDEuOTdhMyAzIDAgMCAwIDAgMS40M2wtMi45IDEuOTdhMi42IDIuNiAwIDAgMC0xLjU3LS41M0EyLjYzIDIuNjMgMCAwIDAgMCAyMC42NGEyLjYzIDIuNjMgMCAwIDAgMi42MyAyLjYzIDIuNjMgMi42MyAwIDAgMCAyLjYzLTIuNjNxMC0uMzgtLjEtLjcxbDIuODktMS45OHEuNjguNTIgMS41OC41NGEyLjYzIDIuNjMgMCAwIDAgMi42My0yLjYzIDIuNjMgMi42MyAwIDAgMC0yLjYzLTIuNjNNMTYuMS43M2MtNC43MiAwLTcuODkgMi43NS03Ljg5IDguMDh2My44YTMuNSAzLjUgMCAwIDEgMy4wNy4wMXYtMy44YzAtMy40NyAxLjkxLTUuMjQgNC44Mi01LjI0czQuODIgMS43NyA0LjgyIDUuMjN2OC4zMUgyNHYtOC4zYzAtNS4zOC0zLjE3LTguMS03Ljg5LTguMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type Neo4jLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Neo4j, brand colour #4581C3. */
export function Neo4jLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Neo4j", style, ...props }: Neo4jLogoProps) {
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

export default Neo4jLogo;
