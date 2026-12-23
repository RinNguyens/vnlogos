// Recall logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZDJkOWUxIiBkPSJNNjAuMyA1MC4zYy0uNS41LS40IDE0IDAgMTQuOS4zLjUgMTIuNyAxMy4xIDEzLjIgMTMuM2wzOS40LjNIMTUybDEuNy45YzQgMiA3IDYuOCA3IDExLjNzLTMuMiAxMC03LjIgMTEuOWwtMS41LjctMzkuMi4yYy0yMS42IDAtMzkuMy4xLTM5LjQuMi0uNC4yLTQuOSA0LjgtOC44IDguOGwtNC43IDV2Ni45YzAgNSAwIDcgLjMgNy4yczExLjguMyA1MC42LjNjNTcuMSAwIDUwLjguMyA1NS44LTJhNDQgNDQgMCAwIDAgMjMuOS0zOS4zYzAtMTguMi0xMi0zNS0yOC4zLTQwLjNsLTItLjZoLTQ5LjljLTM4LjQgMC00OS45IDAtNTAuMS4zbS45IDg4LjRjLS40LjQtLjUgMi0uNSAxNi43djE2LjJMNzUgMTg1LjhjNy44IDcuOSAxNC40IDE0LjQgMTQuNyAxNC42LjguNSAzMi4yLjUgMzIuNiAwIC4yLS4yLjMtMi4zLjMtNy44di03LjdsLTIzLTIzLjJMNzYgMTM4LjVhMTAzIDEwMyAwIDAgMC0xNSAuM202Ny4yIDBjLS42LjUtLjYgMzIuMiAwIDMzLjMuNC44IDI3LjggMjggMjguNSAyOC41IDEgLjUgMzIgLjMgMzIuNC0uMi42LS41LjYtMTQuNi4xLTE1LjUtLjUtLjgtNDUuMi00NS44LTQ2LTQ2LjItMS0uNS0xNC41LS41LTE1IDAiLz48L3N2Zz4K";

export type RecallLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Recall, brand colour #000000. */
export function RecallLogo({ size = 48, alt = "Recall", style, ...props }: RecallLogoProps) {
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

export default RecallLogo;
