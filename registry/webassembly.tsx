// WebAssembly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzY1NGZmMCIgZD0iTTE1Ny4yOSAwSDI1NnYyNTZIMFYwaDk4LjcxcS0uMDUuNjgtLjA3IDEuMzhhMjkuMzYgMjkuMzYgMCAxIDAgNTguNzIgMGMwLS40Ny0uMDUtLjkyLS4wNy0xLjM4bTU4LjMzIDIyOC42aDE3LjZsLTI2LjY2LTkwLjYzSDE3OS44bC0yMS45NiA5MC42M2gxNy4wNmw0LjQ1LTIwLjE4aDMwLjQ4em0tOTMuNCAwaDE2Ljg0bDIxLjYtOTAuNjNoLTE2LjYybC0xMy4yNCA2Mi40NWgtLjIxbC0xMi41Ny02Mi40NWgtMTUuODdsLTEzLjk5IDYxLjY5aC0uMjFsLTExLjYtNjEuN0g1OS4zOGwxOS41MyA5MC42NGgxNy4xN2wxMy40NC02MS42OWguMjJ6TTE5MCAxNjAuM2g3LjEzbDguNSAzMy4yN0gxODIuNnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuNzQ1IDB2LjEyOWEyLjc1MiAyLjc1MiAwIDEgMS01LjUwNCAwVjBIMHYyNGgyNFYwem0tMy4yOTEgMjEuNDMxLTEuMTY5LTUuNzgzaC0uMDJsLTEuMjY0IDUuNzgzSDcuMzlsLTEuODI0LTguNDk3aDEuNTlsMS4wODggNS43ODNoLjAybDEuMzExLTUuNzgzaDEuNDg3bDEuMTc3IDUuODU0aC4wMmwxLjI0Mi01Ljg1NGgxLjU2MWwtMi4wMjcgOC40OTd6bTguNzU1IDAtLjU0Mi0xLjg5MWgtMi44NjFsLS40MTcgMS44OTFoLTEuNTlsMi4wNTYtOC40OTdoMi41MDlsMi41IDguNDk3em0tMi4zOTctNi40MDMtLjY5NCAzLjExOGgyLjE1OWwtLjc5Ni0zLjExOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type WebassemblyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WebAssembly, brand colour #654FF0. */
export function WebassemblyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WebAssembly", style, ...props }: WebassemblyLogoProps) {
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

export default WebassemblyLogo;
