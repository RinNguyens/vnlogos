// Magento logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyBiYXNlUHJvZmlsZT0idGlueSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2aWV3Qm94PSItMS4yNyAtMS4yNiA1Ni4yNCA2NC41MSI+PHRpdGxlPk1hZ2VudG88L3RpdGxlPjxnIGZpbGw9IiNFODVEMjIiPjxwYXRoIGQ9Ik0yNi44NDUgOC44NTciLz48cGF0aCBkPSJNNTMuNjkyIDE1LjV2MzFsLTcuNjcgNC40M3YtMzFMMjYuODQ0IDguODU2IDcuNjcgMTkuOTI2VjUwLjkzTDAgNDYuNXYtMzFMMjYuODQ1IDB6TTI2Ljg0NyA2MkwxNS4zNCA1NS4zNTVWMjQuMzU3bDcuNjctNC40M1Y1MC45M2wzLjgzNSAyLjMyNyAzLjgzNy0yLjMyN3YtMzFsNy42NyA0LjQyN3YzMC45OTh6Ii8+PC9nPjwvc3ZnPg==";

export type MagentoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Magento, brand colour #E85D22. */
export function MagentoLogo({ size = 48, alt = "Magento", style, ...props }: MagentoLogoProps) {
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

export default MagentoLogo;
