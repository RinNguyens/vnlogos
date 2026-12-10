// GitLab logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0NyI+PHRpdGxlPkdpdExhYjwvdGl0bGU+PHBhdGggZmlsbD0iI2UyNDMyOSIgZD0ibTI1MS44NDUgOTcuNjQyLS4zMjgtLjk4Ni0zNC44NS05MC45MDNjLS42NTctMS44MDgtMS45NzItMy4yODctMy42MTYtNC4yNzRRMjEwLjU4NiAwIDIwNy42MjcgMGMtMS45NzMgMC0zLjc4LjgyMi01LjI2IDEuOTczYTguNzMgOC43MyAwIDAgMC0zLjEyNCA0Ljc2N2wtMjMuNTA2IDcxLjk5OUg4MC41NmwtMjMuNTA2LTcyYy0uNDkzLTEuODA4LTEuNjQ0LTMuNDUxLTMuMTIzLTQuNzY2QzUyLjQ1LjgyMiA1MC42NDMgMCA0OC42NyAwcy0zLjc4MS4zMjktNS40MjUgMS40OGMtMS42NDQuOTg2LTIuOTYgMi40NjUtMy42MTcgNC4yNzNMNC43ODEgOTYuNjU2bC0uMzMuOTg2Yy0xMC4zNTUgMjYuOTU5LTEuNDc5IDU3LjM3IDIxLjUzNSA3NC43OTRoLjMyOGMwIC4xNjQgNTMuMDk2IDM5Ljk0NCA1My4wOTYgMzkuOTQ0bDI2LjMgMTkuODkgMTUuOTQ2IDEyYzMuNzggMi45NiA5LjIwNSAyLjk2IDEyLjk4NiAwbDE1Ljk0NS0xMiAyNi4zLTE5Ljg5IDUzLjQyNC0zOS45NDRjMjMuMDE0LTE3LjQyNSAzMS43MjYtNDcuODM1IDIxLjM3LTc0Ljc5NHoiLz48cGF0aCBmaWxsPSIjZmM2ZDI2IiBkPSJtMjUxLjg0NSA5Ny42NDItLjMyOC0uOTg2Yy0xNy4yNiAzLjYxNi0zMy4yMDUgMTAuODUtNDYuODQ5IDIxLjA0LS4xNjQgMC00MS40MjQgMzEuMzk4LTc2LjYwMiA1Ny44NjNhMTgzNzcgMTgzNzcgMCAwIDAgNDguNjU3IDM2LjgyMWw1My40MjQtMzkuOTQ0YzIzLjAxMy0xNy40MjUgMzEuNzI2LTQ3LjgzNSAyMS4zNy03NC43OTR6Ii8+PHBhdGggZmlsbD0iI2ZjYTMyNiIgZD0ibTc5LjI0NSAyMTIuMzggMjYuMzAxIDE5Ljg5IDE1Ljk0NSAxMmMzLjc4IDIuOTYgOS4yMDYgMi45NiAxMi45ODYgMGwxNS45NDUtMTIgMjYuMzAxLTE5Ljg5cy0yMi42ODQtMTcuMDk1LTQ4LjY1Ny0zNi44MmMtMjYuMTM2IDE5LjcyNS00OC44MiAzNi44Mi00OC44MiAzNi44MiIvPjxwYXRoIGZpbGw9IiNmYzZkMjYiIGQ9Ik01MS40NjUgMTE3LjY5N2MtMTMuNjQ0LTEwLjE5Mi0yOS41ODktMTcuNTg5LTQ2Ljg0OS0yMS4wNGwtLjMyOS45ODVjLTEwLjM1NiAyNi45NTktMS40NzkgNTcuMzcgMjEuNTM0IDc0Ljc5NGguMzNjMCAuMTY0IDUzLjA5NCAzOS45NDQgNTMuMDk0IDM5Ljk0NHMyMi42ODUtMTcuMDk1IDQ4LjgyMS0zNi44MmMtMzUuMDEzLTI2LjQ2Ni03Ni4yNzItNTcuNjk5LTc2LjYwMS01Ny44NjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuNiA5LjU5My0uMDMzLS4wODZMMjAuMy45OGEuODUuODUgMCAwIDAtLjMzNi0uNDA1Ljg3NS44NzUgMCAwIDAtMSAuMDU0LjkuOSAwIDAgMC0uMjkuNDRMMTYuNDcgNy44MThINy41MzdMNS4zMzMgMS4wN2EuODYuODYgMCAwIDAtLjI5LS40NDEuODc1Ljg3NSAwIDAgMC0xLS4wNTQuODYuODYgMCAwIDAtLjMzNi40MDVMLjQzMyA5LjUwMmwtLjAzMi4wODZhNi4wNjYgNi4wNjYgMCAwIDAgMi4wMTIgNy4wMWwuMDEuMDA5LjAzLjAyMSA0Ljk3NyAzLjcyNyAyLjQ2MiAxLjg2MyAxLjUgMS4xMzJhMS4wMSAxLjAxIDAgMCAwIDEuMjIgMGwxLjQ5OS0xLjEzMiAyLjQ2MS0xLjg2MyA1LjAwNi0zLjc1LjAxMy0uMDFhNi4wNyA2LjA3IDAgMCAwIDIuMDEtNy4wMDIiLz48L3N2Zz4K\") center / contain no-repeat";

export type GitlabLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GitLab, brand colour #FC6D26. */
export function GitlabLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GitLab", style, ...props }: GitlabLogoProps) {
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

export default GitlabLogo;
