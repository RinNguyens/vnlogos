// Temporal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjIgNy44QzE1LjY1IDMuNTQgMTQuMiAwIDEyIDBTOC4zNiAzLjU1IDcuOCA3LjhDMy41NCA4LjM1IDAgOS44IDAgMTJzMy41NSAzLjY0IDcuOCA0LjJjLjU2IDQuMjUgMiA3LjggNC4yIDcuOHMzLjY0LTMuNTUgNC4yLTcuOGM0LjI1LS41NiA3LjgtMiA3LjgtNC4ycy0zLjU1LTMuNjQtNy44LTQuMm0tOC41NCA3LjE3Yy00LjA3LS41OS02LjQ0LTEuOTMtNi40NC0yLjk3czIuMzctMi4zOCA2LjQ0LTIuOTdhMzMgMzMgMCAwIDAgMCA1Ljk0TTEyIDEuMjJjMS4wNCAwIDIuMzggMi4zNyAyLjk3IDYuNDRhMzMgMzMgMCAwIDAtNS45NCAwYy41OS00LjA3IDEuOTMtNi40NCAyLjk3LTYuNDRtNC4zNCAxMy43NS0xLjIzLjE0LS4xNCAxLjIzYy0uNTkgNC4wNy0xLjkzIDYuNDQtMi45NyA2LjQ0cy0yLjM4LTIuMzctMi45Ny02LjQ0bC0uMTUtMS4yM2EzMiAzMiAwIDAgMSAwLTYuMjMgMzIgMzIgMCAwIDEgNy40Ni4xNWM0LjA3LjU5IDYuNDUgMS45MyA2LjQ1IDIuOTdzLTIuMzggMi4zOC02LjQ1IDIuOTciLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjIgNy44QzE1LjY1IDMuNTQgMTQuMiAwIDEyIDBTOC4zNiAzLjU1IDcuOCA3LjhDMy41NCA4LjM1IDAgOS44IDAgMTJzMy41NSAzLjY0IDcuOCA0LjJjLjU2IDQuMjUgMiA3LjggNC4yIDcuOHMzLjY0LTMuNTUgNC4yLTcuOGM0LjI1LS41NiA3LjgtMiA3LjgtNC4ycy0zLjU1LTMuNjQtNy44LTQuMm0tOC41NCA3LjE3Yy00LjA3LS41OS02LjQ0LTEuOTMtNi40NC0yLjk3czIuMzctMi4zOCA2LjQ0LTIuOTdhMzMgMzMgMCAwIDAgMCA1Ljk0TTEyIDEuMjJjMS4wNCAwIDIuMzggMi4zNyAyLjk3IDYuNDRhMzMgMzMgMCAwIDAtNS45NCAwYy41OS00LjA3IDEuOTMtNi40NCAyLjk3LTYuNDRtNC4zNCAxMy43NS0xLjIzLjE0LS4xNCAxLjIzYy0uNTkgNC4wNy0xLjkzIDYuNDQtMi45NyA2LjQ0cy0yLjM4LTIuMzctMi45Ny02LjQ0bC0uMTUtMS4yM2EzMiAzMiAwIDAgMSAwLTYuMjMgMzIgMzIgMCAwIDEgNy40Ni4xNWM0LjA3LjU5IDYuNDUgMS45MyA2LjQ1IDIuOTdzLTIuMzggMi4zOC02LjQ1IDIuOTciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuMiA3LjhDMTUuNjUgMy41NCAxNC4yIDAgMTIgMFM4LjM2IDMuNTUgNy44IDcuOEMzLjU0IDguMzUgMCA5LjggMCAxMnMzLjU1IDMuNjQgNy44IDQuMmMuNTYgNC4yNSAyIDcuOCA0LjIgNy44czMuNjQtMy41NSA0LjItNy44YzQuMjUtLjU2IDcuOC0yIDcuOC00LjJzLTMuNTUtMy42NC03LjgtNC4ybS04LjU0IDcuMTdjLTQuMDctLjU5LTYuNDQtMS45My02LjQ0LTIuOTdzMi4zNy0yLjM4IDYuNDQtMi45N2EzMyAzMyAwIDAgMCAwIDUuOTRNMTIgMS4yMmMxLjA0IDAgMi4zOCAyLjM3IDIuOTcgNi40NGEzMyAzMyAwIDAgMC01Ljk0IDBjLjU5LTQuMDcgMS45My02LjQ0IDIuOTctNi40NG00LjM0IDEzLjc1LTEuMjMuMTQtLjE0IDEuMjNjLS41OSA0LjA3LTEuOTMgNi40NC0yLjk3IDYuNDRzLTIuMzgtMi4zNy0yLjk3LTYuNDRsLS4xNS0xLjIzYTMyIDMyIDAgMCAxIDAtNi4yMyAzMiAzMiAwIDAgMSA3LjQ2LjE1YzQuMDcuNTkgNi40NSAxLjkzIDYuNDUgMi45N3MtMi4zOCAyLjM4LTYuNDUgMi45NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TemporalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Temporal, brand colour #000000. */
export function TemporalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Temporal", style, ...props }: TemporalLogoProps) {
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

export default TemporalLogo;
