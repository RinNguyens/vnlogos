// Milvus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3NSI+PHRpdGxlPk1pbHZ1czwvdGl0bGU+PHBhdGggZmlsbD0iIzRmYzRmOSIgZD0iTTU3Ljk0MyAyNS41NTJjMzMuOTQ2LTM0LjA3IDg4Ljk5MS0zNC4wNyAxMjIuOTM3IDAgMzQgMzQuMDY5IDM0IDg5LjMwNSAwIDEyMy4zMTgtMzMuOTQ2IDM0LjAxMy04OC45OTEgMzQuMDEzLTEyMi45MzctLjA1NkwyLjQ2IDkzLjEzMWE4LjQyIDguNDIgMCAwIDEgMC0xMS44OTZ6bTEwOS43NjMgMTYuMzY0Yy0yNC45MjYtMjUuMDIxLTY1LjM3Ny0yNS4wMjEtOTAuMzAzIDBMMzYuNjI0IDgyLjc5OWMtMi40MDUgMi40NTctMi40MDUgNi4zNjcgMCA4Ljc2OGw0MC44MzMgNDAuOTM5YzI0LjkyNyAyNS4wMjEgNjUuMzc4IDI1LjAyMSA5MC4zMDQgMHMyNC45MjctNjUuNTY5LS4wNTUtOTAuNTltLTQ0LjgyNSAxLjYyYzIzLjYzOCAwIDQyLjgwMSAxOS41NzkgNDIuODAxIDQzLjczMXMtMTkuMTYzIDQzLjczMS00Mi44MDEgNDMuNzMxLTQyLjgwMS0xOS41OC00Mi44MDEtNDMuNzMxIDE5LjE2Mi00My43MzEgNDIuOC00My43MzFtMTMwLjcgMzcuNzU0LTI0LjQzNC0yNC45NjVjLTEuNDc2LTEuNTA4LTMuOTM2LS4xMTItMy40NDQgMS45NTVhMTM0LjcgMTM0LjcgMCAwIDEgMCA1Ny45NzNjLS40MzcgMi4wNjYgMi4wMjIgMy40MDYgMy40NDQgMS45NTRsMjQuNDM0LTI0Ljk2NWMzLjAzNi0zLjE1NCAzLjIxNC04LjA0LjUzNi0xMS4zNXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNTM2IDExLjk5N2E0LjAwNSA0LjAwNSAwIDAgMS00LjAxNSA0LjAxOGMtMi4zNi0uMDA1LTQuMDUtMS45NTQtNC4wMS00LjA4YTQuMDEzIDQuMDEzIDAgMCAxIDguMDI1LjA2MXptOC40NjMtLjA0YS44Mi44MiAwIDAgMS0uMjUuNjE2cS0xLjEyMiAxLjEyOC0yLjI0OCAyLjI1LS4xMjMuMTI0LS4yNS4wNTRjLS4wOTEtLjA0OC0uMTI0LS4xMjEtLjA5OC0uMjQyYTEzIDEzIDAgMCAwIC4yNS0xLjYyNiAxMiAxMiAwIDAgMCAuMDI4LTEuNDkgMTEuNiAxMS42IDAgMCAwLS4yNy0yLjExNC4yNi4yNiAwIDAgMSAuMDE3LS4yMTMuMTk0LjE5NCAwIDAgMSAuMjczLS4wNTIgMSAxIDAgMCAxIC4wODYuMDc1bDIuMTc0IDIuMTc0Yy4xNzEuMTcuMjkuMzY2LjI4OS41Njd6TTExLjIyNiAyMGMtMS44OS0uMDAyLTMuNDg4LS41NjUtNC45MjYtMS42MTFhOCA4IDAgMCAxLS45NTItLjgxNnEtMS4xMjUtMS4xMTItMi4yNTMtMi4yMjFsLTEuOTMxLTEuODk5cS0uNDM3LS40MjctLjg3My0uODU3Yy0uMzkzLS4zOS0uMzg3LS44My4wMTItMS4yMTdxLjQ0My0uNDMzLjg4NS0uODY4IDEuNDMzLTEuNDEgMi44NjctMi44MThjLjUzMi0uNTIyIDEuMDU3LTEuMDUxIDEuNjA0LTEuNTU1YTggOCAwIDAgMSAzLjc4Ni0xLjk1QTcuNyA3LjcgMCAwIDEgMTEuMTM1IDRjMS44OS4wMTUgMy42MTIuNTQ2IDUuMTEzIDEuNzIzYTggOCAwIDAgMSAyLjI4MiAyLjc3IDcuNiA3LjYgMCAwIDEgLjc2IDIuNTU2Yy4yNTUgMi40MDQtLjQxNCA0LjUxOC0yLjA0NiA2LjMxMmE3Ljc3IDcuNzcgMCAwIDEtMy45MjcgMi4zNjYgOSA5IDAgMCAxLTIuMDkxLjI3NHptLjM2NC0yLjEzN2E2IDYgMCAwIDAgLjYwNS0uMDM2IDUgNSAwIDAgMCAuMzgtLjA1YzEuNTI1LS4yOCAyLjc2LTEuMDUxIDMuNzA0LTIuMjYzLjkyLTEuMTc4IDEuMjgtMi41NDIgMS4xNjgtNC4wMjhhNS42IDUuNiAwIDAgMC0uNjMxLTIuMTY4Yy0uNjI3LTEuMjEzLTEuNTk2LTIuMDY3LTIuODE3LTIuNjQ2LTEuMDk2LS41MTktMi4yNDgtLjY0OS0zLjQ0My0uNDY0QTUuOCA1LjggMCAwIDAgNy4zMyA3LjhjLS44NTguODMtMS43MDcgMS42NjktMi41NiAyLjUwNC0uNDI2LjQxOS0uODUuODQxLTEuMjggMS4yNTctLjI3NC4yNjYtLjI4Ni41ODgtLjAxMy44NTdxLjgwNC43OTMgMS42MSAxLjU4M2MuNzIyLjcwOSAxLjQ0IDEuNDIgMi4xNjUgMi4xMjYgMS4xODQgMS4xNTMgMi42MDQgMS43MzcgNC4zMzkgMS43Mzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MilvusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Milvus, brand colour #00A1EA. */
export function MilvusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Milvus", style, ...props }: MilvusLogoProps) {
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

export default MilvusLogo;
