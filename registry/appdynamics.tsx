// AppDynamics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NiI+PHRpdGxlPkFwcER5bmFtaWNzPC90aXRsZT48cGF0aCBkPSJNOTkuNTc2IDBDMTg1Ljk2NiAwIDI1NiA3MC4wMzMgMjU2IDE1Ni40MjRjMCA1My43MTMtMjcuMDczIDEwMS4xMDMtNjguMzE4IDEyOS4yNjlMMTY0LjYgMjMzLjI3YzIxLjgtMTguNDY1IDM1LjY0LTQ2LjA0IDM1LjY0LTc2Ljg0NiAwLTU1LjU5NS00NS4wNy0xMDAuNjYzLTEwMC42NjQtMTAwLjY2My00LjMzIDAtOC41OTYuMjczLTEyLjc4Mi44MDRMNjMuNzA3IDQuMTMyQTE1NyAxNTcgMCAwIDEgOTkuNTc3IDBNMzYuNDQ4IDc4LjczbDc4LjI1OCAxNzguNjM1Yy00LjMwOS41NTgtOC43MDIuODQ2LTEzLjE2My44NDZDNDUuNDYzIDI1OC4yMSAwIDIxMi43NDggMCAxNTYuNjY3YzAtMzEuMzEgMTQuMTctNTkuMzEgMzYuNDQ4LTc3LjkzNiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NiI+PHRpdGxlPkFwcER5bmFtaWNzPC90aXRsZT48cGF0aCBkPSJNOTkuNTc2IDBDMTg1Ljk2NiAwIDI1NiA3MC4wMzMgMjU2IDE1Ni40MjRjMCA1My43MTMtMjcuMDczIDEwMS4xMDMtNjguMzE4IDEyOS4yNjlMMTY0LjYgMjMzLjI3YzIxLjgtMTguNDY1IDM1LjY0LTQ2LjA0IDM1LjY0LTc2Ljg0NiAwLTU1LjU5NS00NS4wNy0xMDAuNjYzLTEwMC42NjQtMTAwLjY2My00LjMzIDAtOC41OTYuMjczLTEyLjc4Mi44MDRMNjMuNzA3IDQuMTMyQTE1NyAxNTcgMCAwIDEgOTkuNTc3IDBNMzYuNDQ4IDc4LjczbDc4LjI1OCAxNzguNjM1Yy00LjMwOS41NTgtOC43MDIuODQ2LTEzLjE2My44NDZDNDUuNDYzIDI1OC4yMSAwIDIxMi43NDggMCAxNTYuNjY3YzAtMzEuMzEgMTQuMTctNTkuMzEgMzYuNDQ4LTc3LjkzNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjg2Ij48dGl0bGU+QXBwRHluYW1pY3M8L3RpdGxlPjxwYXRoIGQ9Ik05OS41NzYgMEMxODUuOTY2IDAgMjU2IDcwLjAzMyAyNTYgMTU2LjQyNGMwIDUzLjcxMy0yNy4wNzMgMTAxLjEwMy02OC4zMTggMTI5LjI2OUwxNjQuNiAyMzMuMjdjMjEuOC0xOC40NjUgMzUuNjQtNDYuMDQgMzUuNjQtNzYuODQ2IDAtNTUuNTk1LTQ1LjA3LTEwMC42NjMtMTAwLjY2NC0xMDAuNjYzLTQuMzMgMC04LjU5Ni4yNzMtMTIuNzgyLjgwNEw2My43MDcgNC4xMzJBMTU3IDE1NyAwIDAgMSA5OS41NzcgME0zNi40NDggNzguNzNsNzguMjU4IDE3OC42MzVjLTQuMzA5LjU1OC04LjcwMi44NDYtMTMuMTYzLjg0NkM0NS40NjMgMjU4LjIxIDAgMjEyLjc0OCAwIDE1Ni42NjdjMC0zMS4zMSAxNC4xNy01OS4zMSAzNi40NDgtNzcuOTM2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AppdynamicsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppDynamics. */
export function AppdynamicsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppDynamics", style, ...props }: AppdynamicsLogoProps) {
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

export default AppdynamicsLogo;
