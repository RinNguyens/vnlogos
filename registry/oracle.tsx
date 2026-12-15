// Oracle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDY3Ij48cGF0aCBmaWxsPSIjZWExYjIyIiBkPSJNMjIxLjAzNCA0My4zMDNoMzMuODMybC0xNy44ODktMjguNzgxLTMyLjgzMyA1Mi4wMzdoLTE0Ljk0MmwzOS45MzUtNjIuNTA4YzEuNzM2LTIuNTI1IDQuNjMtNC4wNTEgNy44NC00LjA1MSAzLjEwNCAwIDUuOTk4IDEuNDczIDcuNjgyIDMuOTQ2bDQwLjA5MyA2Mi42MTNIMjY5LjgxbC03LjA1LTExLjYyOGgtMzQuMjUzek0zNzYuMjUxIDU0LjkzVi42MzFoLTEyLjY4djU5LjYxNGMwIDEuNjMxLjYzMSAzLjIxIDEuODQxIDQuNDJzMi44NDEgMS44OTQgNC42MyAxLjg5NGg1Ny44MjVsNy40NzItMTEuNjI4em0tMjA5Ljc4LTkuNzM0YzEyLjMxMyAwIDIyLjMxLTkuOTQ0IDIyLjMxLTIyLjI1NiAwLTEyLjMxMy05Ljk5Ny0yMi4zMS0yMi4zMS0yMi4zMWgtNTUuNDczdjY1LjkzaDEyLjY3NnYtNTQuM2g0MS45NTZjNS44OTMgMCAxMC42MjggNC43ODkgMTAuNjI4IDEwLjY4MiAwIDUuODkyLTQuNzM1IDEwLjY4LTEwLjYyOCAxMC42OGwtMzUuNzQ3LS4wNTIgMzcuODUxIDMyLjk5aDE4LjQxNmwtMjUuNDY2LTIxLjM2MnpNMzIuOTcgNjYuNTU5QzE0Ljc3IDY2LjU2IDAgNTEuODI3IDAgMzMuNjIyIDAgMTUuNDE2IDE0Ljc3LjYzMiAzMi45Ny42MzJoMzguMzJjMTguMjA0IDAgMzIuOTYzIDE0Ljc4NCAzMi45NjMgMzIuOTkgMCAxOC4yMDUtMTQuNzU5IDMyLjkzNy0zMi45NjQgMzIuOTM3em0zNy40NjgtMTEuNjI4YzExLjc5MSAwIDIxLjM0MS05LjUyNCAyMS4zNDEtMjEuMzFTODIuMjI4IDEyLjI2IDcwLjQzNyAxMi4yNmgtMzYuNjJjLTExLjc4NyAwLTIxLjM0MiA5LjU3Ni0yMS4zNDIgMjEuMzYyUzIyLjAzIDU0LjkzIDMzLjgxNiA1NC45M3ptMjQwLjc4IDExLjYyOGMtMTguMjA0IDAtMzIuOTktMTQuNzMyLTMyLjk5LTMyLjkzNyAwLTE4LjIwNiAxNC43ODYtMzIuOTkgMzIuOTktMzIuOTloNDUuNTE0bC03LjQyIDExLjYyOEgzMTIuMDZjLTExLjc4NiAwLTIxLjM2MiA5LjU3Ni0yMS4zNjIgMjEuMzYyczkuNTc2IDIxLjMwOSAyMS4zNjIgMjEuMzA5aDQ1LjcyM2wtNy40NzIgMTEuNjI4em0xNTUuMDYtMTEuNjI4Yy05LjczNCAwLTE3Ljk5NS02LjUyNC0yMC41Mi0xNS41MjJoNTQuMTk0bDcuNDcxLTExLjYyOGgtNjEuNjY1YzIuNTI1LTguOTQ1IDEwLjc4Ni0xNS41MjEgMjAuNTItMTUuNTIxaDM3LjJMNTExIC42M2gtNDUuNTY1Yy0xOC4yMDUgMC0zMi45OSAxNC43ODUtMzIuOTkgMzIuOTlzMTQuNzg1IDMyLjkzOCAzMi45OSAzMi45MzhoMzkuMDk0TDUxMiA1NC45MzF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDY3Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yMjEuMDMgNDMuM2gzMy44NGwtMTcuOS0yOC43OC0zMi44MyA1Mi4wNEgxODkuMmwzOS45NC02Mi41QTkuNCA5LjQgMCAwIDEgMjM2Ljk4IDBjMy4xIDAgNiAxLjQ3IDcuNjggMy45NWw0MC4xIDYyLjZIMjY5LjhsLTcuMDUtMTEuNjJIMjI4LjV6bTE1NS4yMiAxMS42M1YuNjNoLTEyLjY4djU5LjYxYzAgMS42NC42MyAzLjIxIDEuODQgNC40MnMyLjg0IDEuOSA0LjYzIDEuOWg1Ny44M2w3LjQ3LTExLjYzek0xNjYuNDcgNDUuMmEyMi4yOCAyMi4yOCAwIDEgMCAwLTQ0LjU3SDExMXY2NS45M2gxMi42N3YtNTQuM2g0MS45NmM1LjkgMCAxMC42MyA0Ljc5IDEwLjYzIDEwLjY4IDAgNS45LTQuNzQgMTAuNjgtMTAuNjMgMTAuNjhsLTM1Ljc1LS4wNSAzNy44NSAzMi45OWgxOC40MkwxNjAuNjggNDUuMnpNMzIuOTcgNjYuNTZBMzIuOTUgMzIuOTUgMCAwIDEgMCAzMy42MiAzMyAzMyAwIDAgMSAzMi45Ny42M2gzOC4zMmEzMyAzMyAwIDAgMSAzMi45NiAzM0EzMi45NCAzMi45NCAwIDAgMSA3MS4zIDY2LjU1em0zNy40Ny0xMS42M2MxMS43OSAwIDIxLjM0LTkuNTIgMjEuMzQtMjEuM3MtOS41NS0yMS4zNy0yMS4zNC0yMS4zN0gzMy44MmMtMTEuNzkgMC0yMS4zNCA5LjU4LTIxLjM0IDIxLjM2czkuNTUgMjEuMzEgMjEuMzQgMjEuMzF6bTI0MC43OCAxMS42M2EzMi45NiAzMi45NiAwIDEgMSAwLTY1LjkzaDQ1LjUxbC03LjQyIDExLjYzaC0zNy4yNWEyMS4zNCAyMS4zNCAwIDEgMCAwIDQyLjY3aDQ1LjcybC03LjQ3IDExLjYzem0xNTUuMDYtMTEuNjNjLTkuNzQgMC0xOC02LjUyLTIwLjUyLTE1LjUyaDU0LjJsNy40Ni0xMS42M2gtNjEuNjZhMjEuNCAyMS40IDAgMCAxIDIwLjUyLTE1LjUyaDM3LjJMNTExIC42M2gtNDUuNTZhMzIuOTYgMzIuOTYgMCAxIDAgMCA2NS45M2gzOS4wOUw1MTIgNTQuOTN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OracleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Oracle, brand colour #EA1B22. */
export function OracleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Oracle", style, ...props }: OracleLogoProps) {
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

export default OracleLogo;
