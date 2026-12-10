// Oracle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDY3Ij48cGF0aCBmaWxsPSIjZWExYjIyIiBkPSJNMjIxLjAzNCA0My4zMDNoMzMuODMybC0xNy44ODktMjguNzgxLTMyLjgzMyA1Mi4wMzdoLTE0Ljk0MmwzOS45MzUtNjIuNTA4YzEuNzM2LTIuNTI1IDQuNjMtNC4wNTEgNy44NC00LjA1MSAzLjEwNCAwIDUuOTk4IDEuNDczIDcuNjgyIDMuOTQ2bDQwLjA5MyA2Mi42MTNIMjY5LjgxbC03LjA1LTExLjYyOGgtMzQuMjUzek0zNzYuMjUxIDU0LjkzVi42MzFoLTEyLjY4djU5LjYxNGMwIDEuNjMxLjYzMSAzLjIxIDEuODQxIDQuNDJzMi44NDEgMS44OTQgNC42MyAxLjg5NGg1Ny44MjVsNy40NzItMTEuNjI4em0tMjA5Ljc4LTkuNzM0YzEyLjMxMyAwIDIyLjMxLTkuOTQ0IDIyLjMxLTIyLjI1NiAwLTEyLjMxMy05Ljk5Ny0yMi4zMS0yMi4zMS0yMi4zMWgtNTUuNDczdjY1LjkzaDEyLjY3NnYtNTQuM2g0MS45NTZjNS44OTMgMCAxMC42MjggNC43ODkgMTAuNjI4IDEwLjY4MiAwIDUuODkyLTQuNzM1IDEwLjY4LTEwLjYyOCAxMC42OGwtMzUuNzQ3LS4wNTIgMzcuODUxIDMyLjk5aDE4LjQxNmwtMjUuNDY2LTIxLjM2MnpNMzIuOTcgNjYuNTU5QzE0Ljc3IDY2LjU2IDAgNTEuODI3IDAgMzMuNjIyIDAgMTUuNDE2IDE0Ljc3LjYzMiAzMi45Ny42MzJoMzguMzJjMTguMjA0IDAgMzIuOTYzIDE0Ljc4NCAzMi45NjMgMzIuOTkgMCAxOC4yMDUtMTQuNzU5IDMyLjkzNy0zMi45NjQgMzIuOTM3em0zNy40NjgtMTEuNjI4YzExLjc5MSAwIDIxLjM0MS05LjUyNCAyMS4zNDEtMjEuMzFTODIuMjI4IDEyLjI2IDcwLjQzNyAxMi4yNmgtMzYuNjJjLTExLjc4NyAwLTIxLjM0MiA5LjU3Ni0yMS4zNDIgMjEuMzYyUzIyLjAzIDU0LjkzIDMzLjgxNiA1NC45M3ptMjQwLjc4IDExLjYyOGMtMTguMjA0IDAtMzIuOTktMTQuNzMyLTMyLjk5LTMyLjkzNyAwLTE4LjIwNiAxNC43ODYtMzIuOTkgMzIuOTktMzIuOTloNDUuNTE0bC03LjQyIDExLjYyOEgzMTIuMDZjLTExLjc4NiAwLTIxLjM2MiA5LjU3Ni0yMS4zNjIgMjEuMzYyczkuNTc2IDIxLjMwOSAyMS4zNjIgMjEuMzA5aDQ1LjcyM2wtNy40NzIgMTEuNjI4em0xNTUuMDYtMTEuNjI4Yy05LjczNCAwLTE3Ljk5NS02LjUyNC0yMC41Mi0xNS41MjJoNTQuMTk0bDcuNDcxLTExLjYyOGgtNjEuNjY1YzIuNTI1LTguOTQ1IDEwLjc4Ni0xNS41MjEgMjAuNTItMTUuNTIxaDM3LjJMNTExIC42M2gtNDUuNTY1Yy0xOC4yMDUgMC0zMi45OSAxNC43ODUtMzIuOTkgMzIuOTlzMTQuNzg1IDMyLjkzOCAzMi45OSAzMi45MzhoMzkuMDk0TDUxMiA1NC45MzF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDY3Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yMjEuMDM0IDQzLjMwM2gzMy44MzJsLTE3Ljg4OS0yOC43ODEtMzIuODMzIDUyLjAzN2gtMTQuOTQybDM5LjkzNS02Mi41MDhjMS43MzYtMi41MjUgNC42My00LjA1MSA3Ljg0LTQuMDUxIDMuMTA0IDAgNS45OTggMS40NzMgNy42ODIgMy45NDZsNDAuMDkzIDYyLjYxM0gyNjkuODFsLTcuMDUtMTEuNjI4aC0zNC4yNTN6TTM3Ni4yNTEgNTQuOTNWLjYzMWgtMTIuNjh2NTkuNjE0YzAgMS42MzEuNjMxIDMuMjEgMS44NDEgNC40MnMyLjg0MSAxLjg5NCA0LjYzIDEuODk0aDU3LjgyNWw3LjQ3Mi0xMS42Mjh6bS0yMDkuNzgtOS43MzRjMTIuMzEzIDAgMjIuMzEtOS45NDQgMjIuMzEtMjIuMjU2IDAtMTIuMzEzLTkuOTk3LTIyLjMxLTIyLjMxLTIyLjMxaC01NS40NzN2NjUuOTNoMTIuNjc2di01NC4zaDQxLjk1NmM1Ljg5MyAwIDEwLjYyOCA0Ljc4OSAxMC42MjggMTAuNjgyIDAgNS44OTItNC43MzUgMTAuNjgtMTAuNjI4IDEwLjY4bC0zNS43NDctLjA1MiAzNy44NTEgMzIuOTloMTguNDE2bC0yNS40NjYtMjEuMzYyek0zMi45NyA2Ni41NTlDMTQuNzcgNjYuNTYgMCA1MS44MjcgMCAzMy42MjIgMCAxNS40MTYgMTQuNzcuNjMyIDMyLjk3LjYzMmgzOC4zMmMxOC4yMDQgMCAzMi45NjMgMTQuNzg0IDMyLjk2MyAzMi45OSAwIDE4LjIwNS0xNC43NTkgMzIuOTM3LTMyLjk2NCAzMi45Mzd6bTM3LjQ2OC0xMS42MjhjMTEuNzkxIDAgMjEuMzQxLTkuNTI0IDIxLjM0MS0yMS4zMVM4Mi4yMjggMTIuMjYgNzAuNDM3IDEyLjI2aC0zNi42MmMtMTEuNzg3IDAtMjEuMzQyIDkuNTc2LTIxLjM0MiAyMS4zNjJTMjIuMDMgNTQuOTMgMzMuODE2IDU0Ljkzem0yNDAuNzggMTEuNjI4Yy0xOC4yMDQgMC0zMi45OS0xNC43MzItMzIuOTktMzIuOTM3IDAtMTguMjA2IDE0Ljc4Ni0zMi45OSAzMi45OS0zMi45OWg0NS41MTRsLTcuNDIgMTEuNjI4SDMxMi4wNmMtMTEuNzg2IDAtMjEuMzYyIDkuNTc2LTIxLjM2MiAyMS4zNjJzOS41NzYgMjEuMzA5IDIxLjM2MiAyMS4zMDloNDUuNzIzbC03LjQ3MiAxMS42Mjh6bTE1NS4wNi0xMS42MjhjLTkuNzM0IDAtMTcuOTk1LTYuNTI0LTIwLjUyLTE1LjUyMmg1NC4xOTRsNy40NzEtMTEuNjI4aC02MS42NjVjMi41MjUtOC45NDUgMTAuNzg2LTE1LjUyMSAyMC41Mi0xNS41MjFoMzcuMkw1MTEgLjYzaC00NS41NjVjLTE4LjIwNSAwLTMyLjk5IDE0Ljc4NS0zMi45OSAzMi45OXMxNC43ODUgMzIuOTM4IDMyLjk5IDMyLjkzOGgzOS4wOTRMNTEyIDU0LjkzMXoiLz48L3N2Zz4K\") center / contain no-repeat";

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
