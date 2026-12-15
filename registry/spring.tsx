// Spring logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzZkYjMzZiIgZD0iTTM4Ljk0IDM1Ljg4YzUwLjU4LTQ5IDEzMS40Ni00Ny42OCAxODAuNDYgMy4xNmExMDkgMTA5IDAgMCAwIDEzLjctMjMuOTdjMTYuMDcgNDkgMjUuODEgOTAuMSAyMi4xMiAxMjEuOTdhMTI3LjMgMTI3LjMgMCAwIDEtMjkuNzYgNzMuMjNjLTQ1LjMxIDUzLjc0LTEyNS45MyA2MC42LTE3OS42NyAxNS4yOGwtMS4wMy0uOTEtLjA1LS4wNC0uNS0uMzZxLS43My0uNTgtMS4zMy0xLjI0bC0uMTUtLjE3LTEuNjgtMS41YTUzIDUzIDAgMCAxLTQuNzMtNC40bC0uNTQtLjZjLTQ5LTUwLjU4LTQ3LjQyLTEzMS40NSAzLjE2LTE4MC40NW0xOC45NyAxNzEuNWMtNC43NC0zLjctMTEuNi0zLjE3LTE1LjI4IDEuNTgtMy4yNCA0LjE3LTMuMjMgOS45Ny4wNSAxMy44MWwuMDUuMDYgMi4wMyAxLjguMi4xNGM0LjYgMy4wMyAxMC44IDIuNCAxNC4zNC0xLjg3bC4yLS4yNGExMS4xIDExLjEgMCAwIDAtMS41OS0xNS4yOE0yMzEuNzggMjguMjRjLTEzLjE3IDI3LjY2LTQ1Ljg0IDQ4Ljc0LTc0LjAzIDU1LjMyLTI2LjYgNi4zMi00OS43OSAxLjA2LTc0LjI5IDEwLjU0LTU1Ljg0IDIxLjM0LTU0Ljc5IDg3LjcyLTI0LjIzIDEwMi43NGwxLjg0IDEuMDVzMjIuMDgtNC4zOSA0My45LTEwLjE4bDEuODctLjVjOC43Mi0yLjM1IDE3LjMtNC45MSAyNC4zLTcuNSAzNi4zNi0xMy40MyA3Ni40LTQ2LjYyIDg5LjU3LTg1LjA4LTYuODUgNDAuMDQtNDEuMzYgNzguNzYtNzUuODcgOTYuNDEtMTguNDQgOS40OS0zMi42NiAxMS42LTYyLjk2IDIyLjEzYTk2IDk2IDAgMCAwLTYuNTggMi42NGwxLjEtLjE1Ljc0LS4xLjczLS4xYzYuNy0uODIgMTIuNy0xLjIzIDEyLjctMS4yMyA0Mi45NS0yLjExIDExMC4zOSAxMi4xMSAxNDEuNzQtMjkuNzcgMzIuMTQtNDIuNjggMTQuMjItMTExLjctLjUzLTE1Ni4yMiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik01Ny45MSAyMDcuMzhhMTEuMSAxMS4xIDAgMCAxIDEuNTggMTUuMjhjLTMuNjkgNC43NC0xMC41NCA1LjI2LTE1LjI4IDEuNThzLTUuMjctMTAuNTQtMS41OC0xNS4yOCAxMC41NC01LjI3IDE1LjI4LTEuNThNMjMxLjc4IDI4LjI0YzE0Ljc1IDQ0LjUyIDMyLjY3IDExMy41NC41MyAxNTYuMjItMzEuMzUgNDEuODgtOTguOCAyNy42Ni0xNDEuNzMgMjkuNzYgMCAwLTYuMDEuNDItMTIuNyAxLjI1bC0uNzQuMXEtLjkyLjEtMS44NC4yNHMyLjktMS4zMiA2LjU4LTIuNjRjMzAuMy0xMC41NCA0NC41Mi0xMi42NCA2Mi45Ni0yMi4xMyAzNC41Mi0xNy42NSA2OS4wMy01Ni4zNyA3NS44Ny05Ni40MS0xMy4xNyAzOC40Ni01My4yIDcxLjY1LTg5LjU2IDg1LjA5LTI1LjAzIDkuMjItNzAuMDggMTguMTctNzAuMDggMTguMTdsLTEuODQtMS4wNWMtMzAuNTYtMTUuMDItMzEuNjEtODEuNCAyNC4yMy0xMDIuNzQgMjQuNS05LjQ4IDQ3LjY5LTQuMjIgNzQuMy0xMC41NCAyOC4xOC02LjU5IDYwLjg1LTI3LjY2IDc0LjAyLTU1LjMyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuODUgMS40MmExMSAxMSAwIDAgMS0xLjI4IDIuMjRBMTEuOTcgMTEuOTcgMCAxIDAgMy44NSAyMC43OGwuNDUuNGExMS45NSAxMS45NSAwIDAgMCAxOS42My04LjNjLjM0LTMuMDItLjU3LTYuODctMi4wOC0xMS40Nk01LjU4IDIwLjg4YTEuMDIgMS4wMiAwIDEgMS0uMTUtMS40NCAxLjA0IDEuMDQgMCAwIDEgLjE1IDEuNDNtMTYuMi0zLjU4Yy0yLjk0IDMuOTMtOS4yNiAyLjYtMTMuMjkgMi44IDAgMC0uNzEuMDQtMS40My4xNCAwIDAgLjI3LS4xMi42Mi0uMjUgMi44NC0uOTggNC4xNy0xLjE4IDUuOS0yLjA3IDMuMjQtMS42NSA2LjQ3LTUuMjggNy4xMS05LjA0LTEuMjMgMy42LTQuOTkgNi43Mi04LjQgNy45OC0yLjM0Ljg2LTYuNTYgMS43LTYuNTYgMS43bC0uMTgtLjFjLTIuODYtMS40LTIuOTYtNy42MyAyLjI4LTkuNjMgMi4zLS44OSA0LjQ3LS40IDYuOTYtLjk5IDIuNjQtLjYxIDUuNy0yLjU5IDYuOTQtNS4xOCAxLjM4IDQuMTcgMy4wNiAxMC42NC4wNSAxNC42NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SpringLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Spring, brand colour #6DB33F. */
export function SpringLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Spring", style, ...props }: SpringLogoProps) {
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

export default SpringLogo;
