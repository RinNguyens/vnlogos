// OpenSearch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5TZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0yNDYuOTUgOTRhOS4wNSA5LjA1IDAgMCAwLTkuMDUgOS4wNWMwIDc0LjQ3Ni02MC4zNzQgMTM0Ljg1LTEzNC44NSAxMzQuODVhOS4wNSA5LjA1IDAgMSAwIDAgMTguMUMxODcuNTIyIDI1NiAyNTYgMTg3LjUyMiAyNTYgMTAzLjA1YTkuMDUgOS4wNSAwIDAgMC05LjA1LTkuMDUiLz48cGF0aCBmaWxsPSIjMDAzYjVjIiBkPSJNMTkyLjMyNiAxNTJjOC43MDMtMTQuMTk4IDE3LjEyLTMzLjEyOSAxNS40NjQtNTkuNjMyQzIwNC4zNiAzNy40NyAxNTQuNjM2LTQuMTc5IDEwNy42ODIuMzM1Yy0xOC4zOCAxLjc2Ny0zNy4yNTUgMTYuNzUtMzUuNTc4IDQzLjU4Ny43MjkgMTEuNjYyIDYuNDM3IDE4LjU0NiAxNS43MTQgMjMuODM4IDguODMgNS4wMzcgMjAuMTczIDguMjI4IDMzLjAzMyAxMS44NDQgMTUuNTM0IDQuMzcgMzMuNTUzIDkuMjc3IDQ3LjQwMSAxOS40ODMgMTYuNTk4IDEyLjIzMSAyNy45NDQgMjYuNDEgMjQuMDc0IDUyLjkxMyIvPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0xNS42NzQgNTZDNi45NzEgNzAuMTk4LTEuNDQ2IDg5LjEyOS4yMSAxMTUuNjMyYzMuNDMgNTQuODk5IDUzLjE1NCA5Ni41NDYgMTAwLjEwOCA5Mi4wMzMgMTguMzgtMS43NjcgMzcuMjU1LTE2Ljc1IDM1LjU3OC00My41ODctLjcyOS0xMS42NjItNi40MzctMTguNTQ2LTE1LjcxNC0yMy44MzgtOC44My01LjAzNy0yMC4xNzMtOC4yMjgtMzMuMDMzLTExLjg0NC0xNS41MzQtNC4zNy0zMy41NTMtOS4yNzctNDcuNDAxLTE5LjQ4M0MyMy4xNSA5Ni42ODIgMTEuODA0IDgyLjUwMyAxNS42NzQgNTYiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5TZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0yNDYuOTUgOTRhOS4wNSA5LjA1IDAgMCAwLTkuMDUgOS4wNWMwIDc0LjQ3Ni02MC4zNzQgMTM0Ljg1LTEzNC44NSAxMzQuODVhOS4wNSA5LjA1IDAgMSAwIDAgMTguMUMxODcuNTIyIDI1NiAyNTYgMTg3LjUyMiAyNTYgMTAzLjA1YTkuMDUgOS4wNSAwIDAgMC05LjA1LTkuMDUiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTkyLjMyNiAxNTJjOC43MDMtMTQuMTk4IDE3LjEyLTMzLjEyOSAxNS40NjQtNTkuNjMyQzIwNC4zNiAzNy40NyAxNTQuNjM2LTQuMTc5IDEwNy42ODIuMzM1Yy0xOC4zOCAxLjc2Ny0zNy4yNTUgMTYuNzUtMzUuNTc4IDQzLjU4Ny43MjkgMTEuNjYyIDYuNDM3IDE4LjU0NiAxNS43MTQgMjMuODM4IDguODMgNS4wMzcgMjAuMTczIDguMjI4IDMzLjAzMyAxMS44NDQgMTUuNTM0IDQuMzcgMzMuNTUzIDkuMjc3IDQ3LjQwMSAxOS40ODMgMTYuNTk4IDEyLjIzMSAyNy45NDQgMjYuNDEgMjQuMDc0IDUyLjkxMyIvPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0xNS42NzQgNTZDNi45NzEgNzAuMTk4LTEuNDQ2IDg5LjEyOS4yMSAxMTUuNjMyYzMuNDMgNTQuODk5IDUzLjE1NCA5Ni41NDYgMTAwLjEwOCA5Mi4wMzMgMTguMzgtMS43NjcgMzcuMjU1LTE2Ljc1IDM1LjU3OC00My41ODctLjcyOS0xMS42NjItNi40MzctMTguNTQ2LTE1LjcxNC0yMy44MzgtOC44My01LjAzNy0yMC4xNzMtOC4yMjgtMzMuMDMzLTExLjg0NC0xNS41MzQtNC4zNy0zMy41NTMtOS4yNzctNDcuNDAxLTE5LjQ4M0MyMy4xNSA5Ni42ODIgMTEuODA0IDgyLjUwMyAxNS42NzQgNTYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMTUyIDguODEzYS44NS44NSAwIDAgMC0uODQ5Ljg0OGMwIDYuOTgyLTUuNjYgMTIuNjQyLTEyLjY0MiAxMi42NDJhLjg0OS44NDkgMCAwIDAgMCAxLjY5N0MxNy41ODEgMjQgMjQgMTcuNTggMjQgOS42NjFhLjg1Ljg1IDAgMCAwLS44NDgtLjg0OE0xOC4wMyAxNC4yNWMuODE2LTEuMzMxIDEuNjA2LTMuMTA2IDEuNDUtNS41OS0uMzItNS4xNDctNC45ODMtOS4wNTItOS4zODUtOC42M0M4LjM3Mi4xOTcgNi42MDIgMS42MDEgNi43NiA0LjExOGMuMDY4IDEuMDkzLjYwMyAxLjczOCAxLjQ3MyAyLjIzNC44MjguNDczIDEuODkxLjc3MiAzLjA5NyAxLjExIDEuNDU2LjQxIDMuMTQ1Ljg3IDQuNDQ0IDEuODI3IDEuNTU2IDEuMTQ3IDIuNjIgMi40NzYgMi4yNTcgNC45NjFtLTE2LjU2LTlDLjY1MyA2LjU4MS0uMTM2IDguMzU2LjAyIDEwLjg0Yy4zMjEgNS4xNDcgNC45ODMgOS4wNTIgOS4zODUgOC42MjkgMS43MjMtLjE2NiAzLjQ5Mi0xLjU3IDMuMzM1LTQuMDg3LS4wNjgtMS4wOTMtLjYwMy0xLjczOC0xLjQ3My0yLjIzNC0uODI4LS40NzMtMS44OTEtLjc3Mi0zLjA5Ny0xLjExLTEuNDU2LS40MS0zLjE0NS0uODctNC40NDQtMS44MjdDMi4xNyA5LjA2NCAxLjEwNiA3LjczNSAxLjQ3IDUuMjUiLz48L3N2Zz4K\") center / contain no-repeat";

export type OpensearchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenSearch, brand colour #005EB8. */
export function OpensearchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenSearch", style, ...props }: OpensearchLogoProps) {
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

export default OpensearchLogo;
