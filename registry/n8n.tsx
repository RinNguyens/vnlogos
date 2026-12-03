// n8n logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEzNSI+PHRpdGxlPm44bjwvdGl0bGU+PHBhdGggZmlsbD0iI2VhNGI3MSIgZD0iTTIyOS4wNTMgNTMuODk1Yy0xMi41NTcgMC0yMy4xMDctOC41ODgtMjYuMDk5LTIwLjIxaC0zMC44ODZhMTMuNDc0IDEzLjQ3NCAwIDAgMC0xMy4yOSAxMS4yNThsLTEuMTA3IDYuNjQ1YTI2LjkgMjYuOSAwIDAgMS04Ljc1NyAxNS43OCAyNi45IDI2LjkgMCAwIDEgOC43NTcgMTUuNzhsMS4xMDcgNi42NDZhMTMuNDc0IDEzLjQ3NCAwIDAgMCAxMy4yOSAxMS4yNTloMy45MzljMi45OTItMTEuNjIzIDEzLjU0Mi0yMC4yMSAyNi4wOTgtMjAuMjEgMTQuODgzIDAgMjYuOTQ4IDEyLjA2NCAyNi45NDggMjYuOTQ2cy0xMi4wNjUgMjYuOTQ4LTI2Ljk0OCAyNi45NDhjLTEyLjU1NiAwLTIzLjEwNy04LjU4OC0yNi4wOTgtMjAuMjFoLTMuOTM5Yy0xMy4xNzMgMC0yNC40MTUtOS41MjQtMjYuNTgtMjIuNTE4bC0xLjEwOC02LjY0NWExMy40NzQgMTMuNDc0IDAgMCAwLTEzLjI5LTExLjI1OWgtMTAuNjc2Yy0yLjk5IDExLjYyMy0xMy41NDIgMjAuMjEtMjYuMDk4IDIwLjIxLTEyLjU1NyAwLTIzLjEwNy04LjU4Ny0yNi4wOTktMjAuMjFINTMuMDQ2Yy0yLjk5MiAxMS42MjMtMTMuNTQyIDIwLjIxLTI2LjA5OSAyMC4yMUMxMi4wNjUgOTQuMzE2IDAgODIuMjUyIDAgNjcuMzY5czEyLjA2NS0yNi45NDcgMjYuOTQ3LTI2Ljk0N2MxMi41NTcgMCAyMy4xMDcgOC41ODggMjYuMDk5IDIwLjIxaDE1LjE3MWMyLjk5Mi0xMS42MjIgMTMuNTQyLTIwLjIxIDI2LjA5OS0yMC4yMSAxMi41NTYgMCAyMy4xMDcgOC41ODggMjYuMDk4IDIwLjIxaDEwLjY3NmExMy40NzQgMTMuNDc0IDAgMCAwIDEzLjI5LTExLjI1OGwxLjEwNy02LjY0NWMyLjE2Ni0xMi45OTQgMTMuNDA4LTIyLjUxNyAyNi41ODEtMjIuNTE3aDMwLjg4NkMyMDUuOTQ1IDguNTg4IDIxNi40OTYgMCAyMjkuMDUzIDAgMjQzLjkzNSAwIDI1NiAxMi4wNjUgMjU2IDI2Ljk0N3MtMTIuMDY1IDI2Ljk0OC0yNi45NDcgMjYuOTQ4bTAtMTMuNDc0YzcuNDQxIDAgMTMuNDczLTYuMDMyIDEzLjQ3My0xMy40NzQgMC03LjQ0MS02LjAzMi0xMy40NzMtMTMuNDczLTEzLjQ3M3MtMTMuNDc0IDYuMDMyLTEzLjQ3NCAxMy40NzMgNi4wMzIgMTMuNDc0IDEzLjQ3NCAxMy40NzRNMjYuOTQ3IDgwLjg0MmM3LjQ0MiAwIDEzLjQ3NC02LjAzMiAxMy40NzQtMTMuNDc0IDAtNy40NC02LjAzMi0xMy40NzMtMTMuNDc0LTEzLjQ3My03LjQ0MSAwLTEzLjQ3MyA2LjAzMi0xMy40NzMgMTMuNDczczYuMDMyIDEzLjQ3NCAxMy40NzMgMTMuNDc0bTgwLjg0Mi0xMy40NzRjMCA3LjQ0Mi02LjAzMiAxMy40NzQtMTMuNDczIDEzLjQ3NFM4MC44NDIgNzQuODEgODAuODQyIDY3LjM2OGMwLTcuNDQgNi4wMzItMTMuNDczIDEzLjQ3NC0xMy40NzMgNy40NDEgMCAxMy40NzMgNi4wMzIgMTMuNDczIDEzLjQ3M20xMDcuNzkgNDAuNDIxYzAgNy40NDItNi4wMzIgMTMuNDc0LTEzLjQ3NCAxMy40NzQtNy40NDEgMC0xMy40NzMtNi4wMzItMTMuNDczLTEzLjQ3NCAwLTcuNDQxIDYuMDMyLTEzLjQ3MyAxMy40NzMtMTMuNDczczEzLjQ3NCA2LjAzMiAxMy40NzQgMTMuNDczIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNDc0IDUuNjg0YTIuNTMgMi41MyAwIDAgMC0yLjQ0NyAxLjg5NUgxNi4xM2EyLjUyNiAyLjUyNiAwIDAgMC0yLjQ5MiAyLjExbC0uMTAzLjYyNGExLjI2IDEuMjYgMCAwIDEtMS4yNDYgMS4wNTVoLTEuMDAxYTIuNTI3IDIuNTI3IDAgMCAwLTQuODkzIDBINC45NzNhMi41MjcgMi41MjcgMCAxIDAgMCAxLjI2NGgxLjQyMmEyLjUyNyAyLjUyNyAwIDAgMCA0Ljg5NCAwaDFhMS4yNiAxLjI2IDAgMCAxIDEuMjQ3IDEuMDU1bC4xMDMuNjIzYTIuNTI2IDIuNTI2IDAgMCAwIDIuNDkyIDIuMTExaC4zN2EyLjUyNyAyLjUyNyAwIDEgMCAwLTEuMjYzaC0uMzdhMS4yNiAxLjI2IDAgMCAxLTEuMjQ2LTEuMDU2bC0uMTAzLS42MjNBMi41MiAyLjUyIDAgMCAwIDEzLjk2IDEyYTIuNTIgMi41MiAwIDAgMCAuODItMS40OGwuMTA0LS42MjJhMS4yNiAxLjI2IDAgMCAxIDEuMjQ2LTEuMDU2aDIuODk2YTIuNTI3IDIuNTI3IDAgMSAwIDIuNDQ3LTMuMTU4bTAgMS4yNjNhMS4yNjMgMS4yNjMgMCAwIDEgMS4yNjMgMS4yNjMgMS4yNjMgMS4yNjMgMCAwIDEtMS4yNjMgMS4yNjRBMS4yNjMgMS4yNjMgMCAwIDEgMjAuMjEgOC4yMWExLjI2MyAxLjI2MyAwIDAgMSAxLjI2NC0xLjI2M20tMTguOTQ4IDMuNzlBMS4yNjMgMS4yNjMgMCAwIDEgMy43OSAxMmExLjI2MyAxLjI2MyAwIDAgMS0xLjI2NCAxLjI2M0ExLjI2MyAxLjI2MyAwIDAgMSAxLjI2MyAxMmExLjI2MyAxLjI2MyAwIDAgMSAxLjI2My0xLjI2M202LjMxNiAwQTEuMjYzIDEuMjYzIDAgMCAxIDEwLjEwNSAxMmExLjI2MyAxLjI2MyAwIDAgMS0xLjI2MyAxLjI2M0ExLjI2MyAxLjI2MyAwIDAgMSA3LjU4IDEyYTEuMjYzIDEuMjYzIDAgMCAxIDEuMjYzLTEuMjYzbTEwLjEwNiAzLjc5YTEuMjYzIDEuMjYzIDAgMCAxIDEuMjYzIDEuMjYzIDEuMjYzIDEuMjYzIDAgMCAxLTEuMjYzIDEuMjYzIDEuMjYzIDEuMjYzIDAgMCAxLTEuMjY0LTEuMjYzIDEuMjYzIDEuMjYzIDAgMCAxIDEuMjYzLTEuMjY0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type N8nLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** n8n, brand colour #EA4B71. */
export function N8nLogo({ size = 48, variant = "icon", color = "currentColor", alt = "n8n", style, ...props }: N8nLogoProps) {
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

export default N8nLogo;
