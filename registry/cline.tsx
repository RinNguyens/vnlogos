// Cline logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPkNsaW5lPC90aXRsZT48cGF0aCBmaWxsPSIjMTgxODFiIiBkPSJtMjU0LjgyIDE1MS4yNzUtMTYuMDktMzIuMzA5di0xOC42MDVjMC0zMC44NDItMjQuNzUxLTU1LjgyLTU1LjI4My01NS44MkgxNTUuOTVjMS45ODktNC4wODcgMy4wODMtOC42ODIgMy4wODMtMTMuNTMzQzE1OS4wMzIgMTMuODcgMTQ1LjIzOCAwIDEyOC4xOTUgMFM5Ny4zNTcgMTMuODcgOTcuMzU3IDMxLjAwOGMwIDQuODUxIDEuMDk1IDkuNDQ2IDMuMDg0IDEzLjUzM0g3Mi45NDJjLTMwLjUyNiAwLTU1LjI4MiAyNC45NzgtNTUuMjgyIDU1LjgydjE4LjYwNUwxLjI0IDE1MS4xOWExMS40MiAxMS40MiAwIDAgMCAwIDEwLjM0NGwxNi40MjUgMzEuODU3djE4LjYwNWMwIDMwLjg0MyAyNC43NTEgNTUuODE1IDU1LjI4MiA1NS44MTVoMTEwLjUwNWMzMC41MjcgMCA1NS4yODMtMjQuOTc3IDU1LjI4My01NS44MTV2LTE4LjYwNWwxNi4wNjQtMzEuOTY3YzEuNTk3LTMuMTg0IDEuNTk3LTYuOTM1LjAyNS0xMC4xNDl6TTExMS4zNzcgMTc3LjYxYzAgMTQuMDEtMTEuMjk5IDI1LjM3NC0yNS4yMjkgMjUuMzc0UzYwLjkyIDE5MS42MjQgNjAuOTIgMTc3LjYxdi00NS4xMDRjMC0xNC4wMSAxMS4yOTgtMjUuMzc0IDI1LjIyOC0yNS4zNzRzMjUuMjI5IDExLjM1OCAyNS4yMjkgMjUuMzc0em04MS4yOTQgMGMwIDE0LjAxLTExLjI5OCAyNS4zNzQtMjUuMjI4IDI1LjM3NHMtMjUuMjI5LTExLjM2LTI1LjIyOS0yNS4zNzR2LTQ1LjEwNGMwLTE0LjAxIDExLjI5OS0yNS4zNzQgMjUuMjI5LTI1LjM3NHMyNS4yMjggMTEuMzU4IDI1LjIyOCAyNS4zNzR6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPkNsaW5lPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJtMjU0LjgyIDE1MS4yNzUtMTYuMDktMzIuMzA5di0xOC42MDVjMC0zMC44NDItMjQuNzUxLTU1LjgyLTU1LjI4My01NS44MkgxNTUuOTVjMS45ODktNC4wODcgMy4wODMtOC42ODIgMy4wODMtMTMuNTMzQzE1OS4wMzIgMTMuODcgMTQ1LjIzOCAwIDEyOC4xOTUgMFM5Ny4zNTcgMTMuODcgOTcuMzU3IDMxLjAwOGMwIDQuODUxIDEuMDk1IDkuNDQ2IDMuMDg0IDEzLjUzM0g3Mi45NDJjLTMwLjUyNiAwLTU1LjI4MiAyNC45NzgtNTUuMjgyIDU1LjgydjE4LjYwNUwxLjI0IDE1MS4xOWExMS40MiAxMS40MiAwIDAgMCAwIDEwLjM0NGwxNi40MjUgMzEuODU3djE4LjYwNWMwIDMwLjg0MyAyNC43NTEgNTUuODE1IDU1LjI4MiA1NS44MTVoMTEwLjUwNWMzMC41MjcgMCA1NS4yODMtMjQuOTc3IDU1LjI4My01NS44MTV2LTE4LjYwNWwxNi4wNjQtMzEuOTY3YzEuNTk3LTMuMTg0IDEuNTk3LTYuOTM1LjAyNS0xMC4xNDl6TTExMS4zNzcgMTc3LjYxYzAgMTQuMDEtMTEuMjk5IDI1LjM3NC0yNS4yMjkgMjUuMzc0UzYwLjkyIDE5MS42MjQgNjAuOTIgMTc3LjYxdi00NS4xMDRjMC0xNC4wMSAxMS4yOTgtMjUuMzc0IDI1LjIyOC0yNS4zNzRzMjUuMjI5IDExLjM1OCAyNS4yMjkgMjUuMzc0em04MS4yOTQgMGMwIDE0LjAxLTExLjI5OCAyNS4zNzQtMjUuMjI4IDI1LjM3NHMtMjUuMjI5LTExLjM2LTI1LjIyOS0yNS4zNzR2LTQ1LjEwNGMwLTE0LjAxIDExLjI5OS0yNS4zNzQgMjUuMjI5LTI1LjM3NHMyNS4yMjggMTEuMzU4IDI1LjIyOCAyNS4zNzR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMzY1IDEzLjU1Ni0xLjQ0Mi0yLjg5NVY4Ljk5NGMwLTIuNzY0LTIuMjE4LTUuMDAyLTQuOTU0LTUuMDAyaC0yLjQ2NGMuMTc4LS4zNjcuMjc2LS43NzkuMjc2LTEuMjEzQTIuNzcgMi43NyAwIDAgMCAxMi4wMTggMGEyLjc3IDIuNzcgMCAwIDAtMi43NjMgMi43NzljMCAuNDM0LjA5OC44NDYuMjc2IDEuMjEzSDcuMDY3Yy0yLjczNiAwLTQuOTU0IDIuMjM4LTQuOTU0IDUuMDAydjEuNjY3TC42NCAxMy41NDljLS4xNDkuMjktLjE0OS42MzYgMCAuOTI3bDEuNDcyIDIuODU1djEuNjY3QzIuMTEzIDIxLjc2MiA0LjMzIDI0IDcuMDY3IDI0aDkuOTAyYzIuNzM2IDAgNC45NTQtMi4yMzggNC45NTQtNS4wMDJWMTcuMzNsMS40NC0yLjg2NWMuMTQzLS4yODYuMTQzLS42MjIuMDAyLS45MW0tMTIuODU0IDIuMzZhMi4yNyAyLjI3IDAgMCAxLTIuMjYxIDIuMjczIDIuMjcgMi4yNyAwIDAgMS0yLjI2MS0yLjI3M3YtNC4wNDJBMi4yNyAyLjI3IDAgMCAxIDguMjQ5IDkuNmEyLjI2NyAyLjI2NyAwIDAgMSAyLjI2MiAyLjI3NHptNy4yODUgMGEyLjI3IDIuMjcgMCAwIDEtMi4yNiAyLjI3MyAyLjI3IDIuMjcgMCAwIDEtMi4yNjItMi4yNzN2LTQuMDQyQTIuMjY3IDIuMjY3IDAgMCAxIDE1LjUzNSA5LjZhMi4yNjcgMi4yNjcgMCAwIDEgMi4yNjEgMi4yNzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ClineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cline, brand colour #18181B. */
export function ClineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cline", style, ...props }: ClineLogoProps) {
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

export default ClineLogo;
