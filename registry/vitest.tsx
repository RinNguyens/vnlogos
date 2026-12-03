// Vitest logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNCI+PHRpdGxlPnZpdGVzdDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZjYzcyYiIgZD0ibTE5Mi4xMTUgNzAuODA4LTYxLjIgODguNDg4YTUuMjcgNS4yNyAwIDAgMS0yLjY3MyAyLjAwMiA1LjMgNS4zIDAgMCAxLTMuMzQzLS4wMDUgNS4yNSA1LjI1IDAgMCAxLTIuNjYtMi4wMSA1LjIgNS4yIDAgMCAxLS45MDMtMy4yMDNsMi40NS00OC44NTQtMzkuNTQzLTguMzg2YTUuMjYgNS4yNiAwIDAgMS0yLjI5Mi0xLjExOCA1LjIyIDUuMjIgMCAwIDEtMS44My00LjU4MSA1LjIgNS4yIDAgMCAxIC44OTUtMi4zODNMMTQyLjIxOCAyLjI3YTUuMjggNS4yOCAwIDAgMSA2LjAxNi0xLjk5NiA1LjI0IDUuMjQgMCAwIDEgMi42NiAyLjAxYy42NDMuOTQyLjk2IDIuMDY2LjkwMyAzLjIwM2wtMi40NSA0OC44NTUgMzkuNTQyIDguMzg2YTUuMjYgNS4yNiAwIDAgMSAyLjI5MyAxLjExNyA1LjIxIDUuMjEgMCAwIDEgMS44MjkgNC41ODIgNS4yIDUuMiAwIDAgMS0uODk2IDIuMzgyIi8+PHBhdGggZmlsbD0iIzcyOWIxYiIgZD0iTTEyOC4wMjUgMjMzLjUzN2ExMi4zNiAxMi4zNiAwIDAgMS04Ljc2My0zLjYzbC01Ny44MjgtNTcuODIzYTEyLjM5IDEyLjM5IDAgMCAxIC4wMjMtMTcuNSAxMi4zOTQgMTIuMzk0IDAgMCAxIDE3LjUtLjAyNGw0OS4wNjggNDkuMDYxTDIzNC45MTcgOTYuNzMzYTEyLjM5IDEyLjM5IDAgMCAxIDE3LjUyMyAxNy41MjRsLTExNS42NTUgMTE1LjY1YTEyLjM0IDEyLjM0IDAgMCAxLTguNzYgMy42MyIvPjxwYXRoIGZpbGw9IiM3MjliMWIiIGZpbGwtb3BhY2l0eT0iLjUiIGQ9Ik0xMjcuOTc1IDIzMy41MzdhMTIuMzYgMTIuMzYgMCAwIDAgOC43NjMtMy42M2w1Ny44MjgtNTcuODIzYTEyLjQgMTIuNCAwIDAgMCAzLjYwNS04Ljc1NCAxMi4zOTUgMTIuMzk1IDAgMCAwLTEyLjM3NS0xMi4zNzYgMTIuNCAxMi40IDAgMCAwLTguNzU1IDMuNjA2bC00OS4wNjYgNDkuMDYxTDIxLjA4MiA5Ni43MzNhMTIuMzkyIDEyLjM5MiAwIDAgMC0xNy41MjQgMTcuNTI0bDExNS42NTYgMTE1LjY1YTEyLjM1IDEyLjM1IDAgMCAwIDguNzYgMy42MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTQ1IDIzLjNhLjYxMy42MTMgMCAwIDEtLjg5NS4xOTdMLjI1MiAxNS45MzZBLjYxLjYxIDAgMCAxIDAgMTUuNDM5VjYuMzI1YzAtLjUwMi41NjktLjc5Mi45NzUtLjQ5N2w2LjM1OCA0LjYyNGMuNTk0LjQzMyAxLjQzMi4yNSAxLjc5My0uMzlMMTQuMzkzLjdhLjYyLjYyIDAgMCAxIC41MzUtLjMxNGg4LjQ1NWEuNjEzLjYxMyAwIDAgMSAuNTM3LjkxNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VitestLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vitest, brand colour #00FF74. */
export function VitestLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vitest", style, ...props }: VitestLogoProps) {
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

export default VitestLogo;
