// SparkPost logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmYTY0MjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjIgOWMtMS4zNTEuOS0xLjggMi43LTEuNjUgMy45LTIuMjUtMi4yNSAzLjQ1LTguNTUtMy0xMi45QzE1LjE1IDUuNCA2IDkuNzUgNiAxNy40YzAgMyAxLjk1IDUuNzAxIDYgNi42IDQuMDUtLjg5OCA2LTMuNiA2LTYuNiAwLTQuNS0yLjctNi0xLjgtOC40TTEyIDIwLjg1MmMtMS44IDAtMy40NS0xLjUtMy40NS0zLjQ1MSAwLTEuODAxIDEuNS0zLjQ1IDMuNDUtMy40NSAxLjggMCAzLjQ1IDEuNSAzLjQ1IDMuNDUtLjE1IDEuOTUxLTEuNjUgMy40NTEtMy40NSAzLjQ1MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuMiA5Yy0xLjM1MS45LTEuOCAyLjctMS42NSAzLjktMi4yNS0yLjI1IDMuNDUtOC41NS0zLTEyLjlDMTUuMTUgNS40IDYgOS43NSA2IDE3LjRjMCAzIDEuOTUgNS43MDEgNiA2LjYgNC4wNS0uODk4IDYtMy42IDYtNi42IDAtNC41LTIuNy02LTEuOC04LjRNMTIgMjAuODUyYy0xLjggMC0zLjQ1LTEuNS0zLjQ1LTMuNDUxIDAtMS44MDEgMS41LTMuNDUgMy40NS0zLjQ1IDEuOCAwIDMuNDUgMS41IDMuNDUgMy40NS0uMTUgMS45NTEtMS42NSAzLjQ1MS0zLjQ1IDMuNDUxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SparkpostLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SparkPost, brand colour #FA6423. */
export function SparkpostLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SparkPost", style, ...props }: SparkpostLogoProps) {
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

export default SparkpostLogo;
