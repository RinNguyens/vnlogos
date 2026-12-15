// Medium logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHBhdGggZD0iTTcyLjIgMGE3Mi40IDcyLjQgMCAwIDEgNzIuMiA3Mi43IDcyLjQgNzIuNCAwIDAgMS03Mi4yIDcyLjdBNzIuNSA3Mi41IDAgMCAxIDAgNzIuNyA3Mi41IDcyLjUgMCAwIDEgNzIuMiAwbTExNS4zIDQuM2MyMCAwIDM2LjEgMzAuNiAzNi4xIDY4LjRzLTE2LjIgNjguNC0zNi4xIDY4LjQtMzYuMS0zMC42LTM2LjEtNjguNCAxNi4yLTY4LjQgMzYuMS02OC40bTU1LjggN2M3IDAgMTIuNyAyNy41IDEyLjcgNjEuNCAwIDMzLjgtNS43IDYxLjMtMTIuNyA2MS4zcy0xMi43LTI3LjQtMTIuNy02MS4zIDUuNy02MS4zIDEyLjctNjEuMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NiI+PHBhdGggZD0iTTcyLjIgMGE3Mi40IDcyLjQgMCAwIDEgNzIuMiA3Mi43IDcyLjQgNzIuNCAwIDAgMS03Mi4yIDcyLjdBNzIuNSA3Mi41IDAgMCAxIDAgNzIuNyA3Mi41IDcyLjUgMCAwIDEgNzIuMiAwbTExNS4zIDQuM2MyMCAwIDM2LjEgMzAuNiAzNi4xIDY4LjRzLTE2LjIgNjguNC0zNi4xIDY4LjQtMzYuMS0zMC42LTM2LjEtNjguNCAxNi4yLTY4LjQgMzYuMS02OC40bTU1LjggN2M3IDAgMTIuNyAyNy41IDEyLjcgNjEuNCAwIDMzLjgtNS43IDYxLjMtMTIuNyA2MS4zcy0xMi43LTI3LjQtMTIuNy02MS4zIDUuNy02MS4zIDEyLjctNjEuMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4yMSAwQTQuMiA0LjIgMCAwIDAgMCA0LjIxdjE1LjU4QTQuMiA0LjIgMCAwIDAgNC4yMSAyNGgxNS41OEE0LjIgNC4yIDAgMCAwIDI0IDE5Ljc5di0xLjFsLS40Mi4wM2MtMi41OCAwLTQuMDMtMi4xNS00LjEtNC44M2wuMDMtLjcxYy4xLTEuMTkuNDctMi4yNCAxLjEtMy4wM2E0IDQgMCAwIDEgMS40LTEuMSA0IDQgMCAwIDEgMS42Ni0uMzZIMjRWNC4yMkE0LjIgNC4yIDAgMCAwIDE5Ljc5IDBabS4yIDUuNThoNC4xNmwzLjYgOC40NCAzLjU4LTguNDRoMy44N3YuMTVoLS4wMmMtLjcuMTYtMS4wNy40LTEuMDcgMS4yNnYxMC4yN2MuMDYuNjguNDMuODkgMS4wNyAxLjAzaC4wMnYuMTVoLTQuOTN2LS4xNGwuMDItLjAxYy42NC0uMTQgMS0uMzUgMS4wNi0xLjAzdi0xMGwtNC43NSAxMS4xNmgtLjI2TDYuMTUgNy41N1YxN2MwIC44Ni4zNiAxLjEgMS4wNiAxLjI2aC4wMnYuMTVINC40MXYtLjE1aC4wMWMuNy0uMTYgMS4wNy0uNCAxLjA3LTEuMjZWN2MwLS44Ni0uMzYtMS4xLTEuMDYtMS4yNkg0LjR6bTE5LjI1IDMuNjdjLTEuMDkuMDItMS43MyAxLjMyLTEuODEgMy4xM0gyNFY5LjNhMSAxIDAgMCAwLS4zNC0uMDVtLTEuODYgMy42M2MtLjEgMS43Ni44NiAzLjI0IDIuMiAzLjY0di0zLjY0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MediumLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Medium, brand colour #000000. */
export function MediumLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Medium", style, ...props }: MediumLogoProps) {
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

export default MediumLogo;
