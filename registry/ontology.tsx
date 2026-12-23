// Ontology logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM2Ljc1IDM2Ljc1IDE3Ni41IDE3Ni41Ij48ZyBmaWxsPSJub25lIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNi43NSA0MC4xMylzY2FsZSgxLjk2MTExKSI+PGcgZmlsbD0iIzQ4YTNmZiIgY2xpcC1wYXRoPSJ1cmwoI29udG9sb2d5LWNsaXAwXzU1MF8zNjg3KSI+PHBhdGggZD0iTTEyLjYyIDEyLjYyIDAgMHY0My4wN2E0My4xIDQzLjEgMCAwIDAgNzMuNTcgMzAuNDV6bTY0Ljc2IDYwLjlMOTAgODYuMTVWNDMuMDdhNDMuMSA0My4xIDAgMCAwLTczLjU3LTMwLjQ1eiIvPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9Im9udG9sb2d5LWNsaXAwXzU1MF8zNjg3Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDkwdjg2LjE1SDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9nPjwvc3ZnPgo=";

export type OntologyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ontology, brand colour #48A3FF. */
export function OntologyLogo({ size = 48, alt = "Ontology", style, ...props }: OntologyLogoProps) {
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

export default OntologyLogo;
