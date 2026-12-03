// Solidity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5OCI+PHRpdGxlPlNvbGlkaXR5PC90aXRsZT48cGF0aCBkPSJtMTkxLjUxMyAwLTYzLjg2NyAxMTMuNTEySDBMNjMuODIzIDB6IiBvcGFjaXR5PSIuNDUiLz48cGF0aCBkPSJNMTI3LjY0NiAxMTMuNTEyaDEyNy42OUwxOTEuNTE0IDBINjMuODIzeiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJtNjMuODIzIDIyNi45ODEgNjMuODIzLTExMy40NjlMNjMuODIzIDAgMCAxMTMuNTEyeiIgb3BhY2l0eT0iLjgiLz48cGF0aCBkPSJtNjQuNDQyIDM5Ny4yNSA2My44NjctMTEzLjUxM0gyNTZMMTkyLjEzMiAzOTcuMjV6IiBvcGFjaXR5PSIuNDUiLz48cGF0aCBkPSJNMTI4LjMwOSAyODMuNzM3SC42MTlMNjQuNDQgMzk3LjI1aDEyNy42OXoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTE5Mi4xMzIgMTcwLjI2OSAxMjguMzEgMjgzLjczN2w2My44MjMgMTEzLjUxM0wyNTYgMjgzLjczN3oiIG9wYWNpdHk9Ii44Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5OCI+PHRpdGxlPlNvbGlkaXR5PC90aXRsZT48cGF0aCBkPSJtMTkxLjUxMyAwLTYzLjg2NyAxMTMuNTEySDBMNjMuODIzIDB6IiBvcGFjaXR5PSIuNDUiLz48cGF0aCBkPSJNMTI3LjY0NiAxMTMuNTEyaDEyNy42OUwxOTEuNTE0IDBINjMuODIzeiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJtNjMuODIzIDIyNi45ODEgNjMuODIzLTExMy40NjlMNjMuODIzIDAgMCAxMTMuNTEyeiIgb3BhY2l0eT0iLjgiLz48cGF0aCBkPSJtNjQuNDQyIDM5Ny4yNSA2My44NjctMTEzLjUxM0gyNTZMMTkyLjEzMiAzOTcuMjV6IiBvcGFjaXR5PSIuNDUiLz48cGF0aCBkPSJNMTI4LjMwOSAyODMuNzM3SC42MTlMNjQuNDQgMzk3LjI1aDEyNy42OXoiIG9wYWNpdHk9Ii42Ii8+PHBhdGggZD0iTTE5Mi4xMzIgMTcwLjI2OSAxMjguMzEgMjgzLjczN2w2My44MjMgMTEzLjUxM0wyNTYgMjgzLjczN3oiIG9wYWNpdHk9Ii44Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzk4Ij48dGl0bGU+U29saWRpdHk8L3RpdGxlPjxwYXRoIGQ9Im0xOTEuNTEzIDAtNjMuODY3IDExMy41MTJIMEw2My44MjMgMHoiIG9wYWNpdHk9Ii40NSIvPjxwYXRoIGQ9Ik0xMjcuNjQ2IDExMy41MTJoMTI3LjY5TDE5MS41MTQgMEg2My44MjN6IiBvcGFjaXR5PSIuNiIvPjxwYXRoIGQ9Im02My44MjMgMjI2Ljk4MSA2My44MjMtMTEzLjQ2OUw2My44MjMgMCAwIDExMy41MTJ6IiBvcGFjaXR5PSIuOCIvPjxwYXRoIGQ9Im02NC40NDIgMzk3LjI1IDYzLjg2Ny0xMTMuNTEzSDI1NkwxOTIuMTMyIDM5Ny4yNXoiIG9wYWNpdHk9Ii40NSIvPjxwYXRoIGQ9Ik0xMjguMzA5IDI4My43MzdILjYxOUw2NC40NCAzOTcuMjVoMTI3LjY5eiIgb3BhY2l0eT0iLjYiLz48cGF0aCBkPSJNMTkyLjEzMiAxNzAuMjY5IDEyOC4zMSAyODMuNzM3bDYzLjgyMyAxMTMuNTEzTDI1NiAyODMuNzM3eiIgb3BhY2l0eT0iLjgiLz48L3N2Zz4K\") center / contain no-repeat";

export type SolidityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Solidity. */
export function SolidityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Solidity", style, ...props }: SolidityLogoProps) {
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

export default SolidityLogo;
