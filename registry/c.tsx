// C logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHBhdGggZmlsbD0iI2E5YjljYiIgZD0iTTI1NiA4NS43cTAtNy40LTMuMS0xMi44dC05LjMtOWwtMTAyLjMtNTlhMjUgMjUgMCAwIDAtMjcuMi4yYy0xMy41IDgtODEuNSA0Ny0xMDEuNyA1OC43QTI0IDI0IDAgMCAwIDAgODUuN3YxMTguNnEwIDcuMiAzIDEyLjYgMyA1LjYgOS40IDkuM2MyMC4yIDExLjcgODguMiA1MC42IDEwMS43IDU4LjdhMjUgMjUgMCAwIDAgMjcuMi4ybDEwMi4zLTU5cTYuMy0zLjYgOS40LTkuMiAzLTUuNCAzLTEyLjZ6Ii8+PHBhdGggZmlsbD0iIzdmOGI5OSIgZD0iTTE0MS4xIDUuMWEyNSAyNSAwIDAgMC0yNy4yLjNjLTEzLjUgOC04MS4zIDQ2LjgtMTAxLjUgNTguNUEyNCAyNCAwIDAgMCAwIDg1Ljd2MTE4LjRxMCA3IDMgMTIuNXQ5LjQgOS4ybDIwLjEgMTEuN0wyMTkuNiA1MC40eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Im0xNTQuNSAxMjcgMzkuOC4yYTYzIDYzIDAgMCAwLTY1LTU3LjJjLTMwLjcgMC03MiAxOS41LTcyIDc1LjZzNDAuNSA3NC40IDcyIDc0LjRjNTEgMCA2My4yLTM1LjMgNjMuMi01NS4zbC0zOC0yLjFzMSAyMy0yNS40IDIzYy0yNC40IDAtMjguNC0yOS44LTI4LjQtNDAgMC0xNS40IDUuNS00MC4yIDI4LjQtNDAuMiAyMyAwIDI1LjQgMjEuNiAyNS40IDIxLjYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNiA5LjJzLS4zNi0zLjMtMy42NC0zLjRjLTMuMjctLjA4LTQuOTUgMi40OC00Ljk1IDYuMTVzMS44NiA2LjYgNS4wNSA2LjYgMy41My0zLjY3IDMuNTMtMy42N2w2LjEuMzZzLjM3IDMuMzEtMi4xOSA1Ljg0Yy0yLjU1IDIuNTItNS42OSAyLjk0LTcuODggMi45MnMtNS4yMi4wMy04LjE2LTIuOTdjLTIuOTMtMy4wMS0zLjQzLTUuOTMtMy40My04LjhzLjU1LTYuNjcgNC4wNS05LjU1QTExIDExIDAgMCAxIDEyLjI1IDBDMjIuMyAwIDIyLjk3IDkuMjYgMjIuOTcgOS4yNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type CLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** C, brand colour #A8B9CC. */
export function CLogo({ size = 48, variant = "icon", color = "currentColor", alt = "C", style, ...props }: CLogoProps) {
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

export default CLogo;
