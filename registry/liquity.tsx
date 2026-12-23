// Liquity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCI+PGcgZmlsbD0ibm9uZSI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM5NWNiZjMiLz48cGF0aCBmaWxsPSIjNDA1YWU1IiBkPSJNMjAgNDBhMjAgMjAgMCAwIDAgMTguODctMjYuNjRxLS41NC0uMDMtMS4xLS4wM2MtMTMuNzQgMC0yNS4wMiAxMS44Mi0yNC40MSAyNS41NFExNi40OSAzOS45OCAyMCA0MCIvPjxwYXRoIGZpbGw9IiM0MDVhZTUiIGQ9Ik0xMy4zMyAxLjE0djM2LjZsLjI4IDEuMTZ2LjA1bC0uMjgtLjFhMjAgMjAgMCAwIDEgMC0zNy43MSIvPjwvZz48L3N2Zz4K";

export type LiquityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Liquity, brand colour #405AE5. */
export function LiquityLogo({ size = 48, alt = "Liquity", style, ...props }: LiquityLogoProps) {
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

export default LiquityLogo;
