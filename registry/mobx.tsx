// MobX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2VhNjYxOCIgZD0iTTI1NiAyMzYuMzk0VjE5LjYwN2MwLTguODk0LTUuOTIzLTE2LjQtMTQuMDM3LTE4LjhsLTkuMjE1IDUuNTE0LTEwMi4yNjUgMTA5LjAzNy0zLjIwNiAxMC4wMjEtMS44NzMgOS42MiAzMS44OSAxMTkuMTggNC45MzMgMS44Mmg3NC4xNjdjMTAuODI4IDAgMTkuNjA2LTguNzc3IDE5LjYwNi0xOS42MDUiLz48cGF0aCBmaWxsPSIjZDY1ODEzIiBkPSJNMCAxOS42MDZ2MjE2Ljc4N2MwIDYuNzA1IDMuMzY3IDEyLjYyIDguNSAxNi4xNTVsNi4yODctMy4wMSAxMDguMjQ2LTExNS44OTQgNC4yNDQtOC4yNjUuMTU5LTcuOTlMOTcuOTc2IDUuMzA2IDkzLjUxMyAwSDE5LjYwNkM4Ljc3OCAwIDAgOC43NzggMCAxOS42MDYiLz48cGF0aCBmaWxsPSIjZTA1ZTExIiBkPSJNMTI3LjI3NyAxMjUuMzggMjQxLjk2My44MDZhMTkuNiAxOS42IDAgMCAwLTUuNTctLjgwN0g5My41MTV6Ii8+PHBhdGggZmlsbD0iI2RlNWMxNiIgZD0iTTE5LjYwNiAyNTZoMTQyLjYyMmwtMzQuOTUxLTEzMC42MjFMOC40OTkgMjUyLjU0OUExOS41IDE5LjUgMCAwIDAgMTkuNjA2IDI1NiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05NC45MTggOTcuMDNoMTQuMjI1YzUuNjY4IDIxLjM4NiAxMi4xMTkgNDAuMTUyIDE5LjMxNiA1Ny4wODUgOC4xNTItMTkuMDUgMTQuMTI3LTM3LjgzIDE5LjE4NS01Ny4wODZoMTMuNDQyYy02LjAyIDIzLjkyNi0xNS44NjggNDguMDQtMjcuMTMyIDcyLjkzaC0xMS44OWMtMTAuODItMjMuNTg2LTIwLjAzLTQ3LjgzNy0yNy4xNDYtNzIuOTNtLTQ2LjkyLTM3LjA1NWgzMS42M3YxMzUuNjM3aC0zMS43N3YtMTAuNDU2SDY3LjMzVjcwLjE1Mkg0Ny45OTh6bTE2MC4xNjkgMTAuMTc3aC0xOS4zMzJ2MTE1LjAwNGgxOS40N3YxMC40NTZoLTMxLjc2OVY1OS45NzVoMzEuNjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS40MDIgMEMuNjI1IDAgMCAuNjI1IDAgMS40MDJ2MjEuMTk2QzAgMjMuMzc1LjYyNSAyNCAxLjQwMiAyNGgyMS4xOTZjLjc3NyAwIDEuNDAyLS42MjUgMS40MDItMS40MDJWMS40MDJDMjQgLjYyNSAyMy4zNzUgMCAyMi41OTggMHptMi44ODIgNS40NjVoMy4wMzh2MTMuMDY4SDQuMjg0di0uOTg2aDEuODYzVjYuNDVINC4yODR6bTEyLjM5NCAwaDMuMDM4di45ODVoLTEuODYzdjExLjA5OGgxLjg2M3YuOTg2aC0zLjAzOHptLTcuODU2IDMuNTVoMS4zNXEuMTYyLjY2Mi4zNzggMS40MTguMjMuNzQyLjQ3MiAxLjQ4NS4yNTcuNzI5LjUxMyAxLjQxNy4yNTYuNjkuNDg2IDEuMjI5LjIzLS41NC40ODYtMS4yMjkuMjU3LS42ODguNS0xLjQxNy4yNTYtLjc0Mi40NzItMS40ODUuMjMtLjc1Ni4zOTItMS40MThoMS4yOTZhMzQgMzQgMCAwIDEtMS4yNDIgMy43OCA1NiA1NiAwIDAgMS0xLjM2NCAzLjI0aC0xLjEzNGE2MyA2MyAwIDAgMS0xLjM3Ny0zLjI0IDM2IDM2IDAgMCAxLTEuMjI4LTMuNzgiLz48L3N2Zz4K\") center / contain no-repeat";

export type MobxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MobX, brand colour #FF9955. */
export function MobxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MobX", style, ...props }: MobxLogoProps) {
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

export default MobxLogo;
