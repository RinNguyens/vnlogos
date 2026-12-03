// Element logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PHBhdGggZmlsbD0iIzQwOWVmZiIgZD0iTTI1NS45NDcgMjA5LjI4MmMtLjA3MyAxMi4xMjYtNi4zNzEgMTQuODMtNi4zNzEgMTQuODNzLTEwOC42OTQgNjIuODA3LTExNS43NiA2Ni43NDNjLTcuMDAzIDMuMDA1LTExLjY4MyAwLTExLjY4MyAwUzguNDAxIDIyNC44OTQgNC4yNSAyMjEuOTk1Qy4wOTggMjE5LjA5NCAwIDIxNC41NzcgMCAyMTQuNTc3Uy4xMTUgODMuOTY1IDAgNzcuOTE3Yy0uMTE0LTYuMDUgNy40MzQtMTAuNTk1IDcuNDM0LTEwLjU5NUwxMjEuMDcxIDEuNjQxYzYuOTk2LTMuNjkyIDEzLjgwNyAwIDEzLjgwNyAwczEwMC4zODYgNTguMzUxIDExMS41MTEgNjQuNjIzYzEwLjkwNCA1LjE4NCA5LjU1OCAxNS44OSA5LjU1OCAxNS44OXMuMDY4IDExNS44NTggMCAxMjcuMTI4bS00NS4zNy0xMzEuMDljLTIzLjI2Ny0xMy4zOTEtNzguMDgtNDUuMTUtNzguMDgtNDUuMTVzLTUuMzQ3LTIuODktMTAuODQgMEwzMi40NCA4NC40NDNzLTUuOTI3IDMuNTU4LTUuODM3IDguMjkyYy4wOSA0LjczMyAwIDEwNi45NTIgMCAxMDYuOTUycy4wNzYgMy41MzUgMy4zMzYgNS44MDRjMy4yNiAyLjI2OCA5Mi41NTMgNTMuODkgOTIuNTUzIDUzLjg5czMuNjc1IDIuMzUzIDkuMTcyIDBjNS41NDgtMy4wOCA5MC44ODYtNTIuMjMyIDkwLjg4Ni01Mi4yMzJzNC45NDYtMi4xMTggNS4wMDMtMTEuNjA4Yy4wMTYtMi43MzYuMDIyLTEzLjM2LjAyMy0yNi43MDZsLTEwMC40NzIgNjAuODgxdi0yMy4yOWMwLTkuNTY3IDcuNDA2LTE1Ljg4IDcuNDA2LTE1Ljg4bDg4Ljg2OS01My41NTFjMy4zNTMtMy41MDIgNC4wNDUtOS4xMTIgNC4xODgtMTEuMjM0LS4wMDMtOS43MjgtLjAwNy0xOC4yMjYtLjAxLTIzLjYxTDEyNy4xMDQgMTYzLjAydi0yNC4zNWMwLTkuNTY2IDYuMzQ4LTEzLjc2MiA2LjM0OC0xMy43NjJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwbS0xLjMxNCA0LjcxNWMzLjI4OSAwIDUuOTU2IDIuNjYgNS45NTYgNS45NDNhLjg3OS44NzkgMCAwIDEtMS43NTggMCA0LjE5NCA0LjE5NCAwIDAgMC00LjE5OC00LjE4OS44NzguODc4IDAgMSAxIDAtMS43NTRtLTUuMDkyIDkuNTA0YS44OC44OCAwIDAgMS0uODc5LS44NzcgNS45NSA1Ljk1IDAgMCAxIDUuOTU2LTUuOTQ1Ljg3OC44NzggMCAxIDEgMCAxLjc1MyA0LjE5NSA0LjE5NSAwIDAgMC00LjE5OCA0LjE5MS44OC44OCAwIDAgMS0uODc5Ljg3OG03LjczNSA1LjA2N2MtMy4yOSAwLTUuOTU3LTIuNjYyLTUuOTU3LTUuOTQ0YS44OC44OCAwIDAgMSAxLjc1OCAwIDQuMTk0IDQuMTk0IDAgMCAwIDQuMTk5IDQuMTg5Ljg3OS44NzkgMCAxIDEgMCAxLjc1NW0wLTIuNjgzYS44OC44OCAwIDAgMS0uODgtLjg3Ni44OC44OCAwIDAgMSAuODgtLjg3OCA0LjE5NSA0LjE5NSAwIDAgMCA0LjE5OS00LjE5Ljg3OC44NzggMCAwIDEgMS43NTggMGMwIDMuMjgyLTIuNjY3IDUuOTQ0LTUuOTU3IDUuOTQ0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ElementLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Element, brand colour #0DBD8B. */
export function ElementLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Element", style, ...props }: ElementLogoProps) {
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

export default ElementLogo;
