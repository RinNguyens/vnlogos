// TensorFlow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHBhdGggZmlsbD0iI2U1NWIyZCIgZD0iTTE0NS43MjYgNDIuMDY1djQyLjA3bDcyLjg2MSA0Mi4wN3YtNDIuMDd6TTAgODQuMTM1djQyLjA3bDM2LjQzIDIxLjAzVjEwNS4xN3ptMTA5LjI5MSAyMS4wMzUtMzYuNDMgMjEuMDM0djEyNi4ybDM2LjQzIDIxLjAzNXYtODQuMTM1bDM2LjQzNSAyMS4wMzV2LTQyLjA3bC0zNi40MzUtMjEuMDM0eiIvPjxwYXRoIGZpbGw9IiNlZDhlMjQiIGQ9Ik0xNDUuNzI2IDQyLjA2NSAzNi40MyAxMDUuMTd2NDIuMDY1bDcyLjg2MS00Mi4wNjV2NDIuMDY1bDM2LjQzNS0yMS4wM3pNMjU1LjAyMiA2My4xbC0zNi40MzUgMjEuMDM1djQyLjA3bDM2LjQzNS0yMS4wMzV6bS03Mi44NjUgODQuMTM1LTM2LjQzIDIxLjAzNXY0Mi4wN2wzNi40My0yMS4wMzZ6bS0zNi40MyA2My4xMDQtMzYuNDM2LTIxLjAzNXY4NC4xMzVsMzYuNDM1LTIxLjAzNXoiLz48cGF0aCBmaWxsPSIjZjhiZjNjIiBkPSJNMTQ1LjcyNiAwIDAgODQuMTM1bDM2LjQzIDIxLjAzNSAxMDkuMjk2LTYzLjEwNSA3Mi44NjEgNDIuMDdMMjU1LjAyMiA2My4xem0wIDEyNi4yMDQtMzYuNDM1IDIxLjAzIDM2LjQzNSAyMS4wMzYgMzYuNDMtMjEuMDM1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4yOTIgNS44NTYgMTEuNTQgMHYyNGwtNC4wOTUtMi4zNzhWNy42MDNsLTYuMTY4IDMuNTY0LjAxNS01LjMxem0yMS40MyA1LjMxMS0uMDE0LTUuMzFMMTIuNDYgMHYyNGw0LjA5NS0yLjM3OFYxNC44N2wzLjA5MiAxLjc4OC0uMDE4LTQuNjE4LTMuMDc0LTEuNzU2VjcuNjAzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TensorflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TensorFlow, brand colour #FF6F00. */
export function TensorflowLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TensorFlow", style, ...props }: TensorflowLogoProps) {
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

export default TensorflowLogo;
