// Statuspage logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGF0dXNwYWdlLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSI4Mi43OTklIiB5Mj0iLTUuNzgxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjxzdG9wIG9mZnNldD0iODIlIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4LjQzMyIgcj0iNTkuODY1IiBmaWxsPSJ1cmwoI3N0YXR1c3BhZ2UtYSkiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNMS42MTYgNTkuMjU1IDMzLjggOTcuMzc0YTYuODYgNi44NiAwIDAgMCA5Ljc0NC43MmM1Mi4xMTgtNDYuNzMgMTE2LjY1Ny00Ni43MyAxNjguOTEyIDBhNi44NiA2Ljg2IDAgMCAwIDkuNzQ0LS43MmwzMi4xODQtMzguMTJhNi44NiA2Ljg2IDAgMCAwLS43OS05LjY0Yy03NS40ODMtNjYuMTUyLTE3NS41NjgtNjYuMTUyLTI1MS4xODkgMGE2Ljg2IDYuODYgMCAwIDAtLjc4OSA5LjY0Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4OSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzdGF0dXNwYWdlLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSI4Mi43OTklIiB5Mj0iLTUuNzgxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjxzdG9wIG9mZnNldD0iODIlIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4LjQzMyIgcj0iNTkuODY1IiBmaWxsPSJ1cmwoI3N0YXR1c3BhZ2UtYSkiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNMS42MTYgNTkuMjU1IDMzLjggOTcuMzc0YTYuODYgNi44NiAwIDAgMCA5Ljc0NC43MmM1Mi4xMTgtNDYuNzMgMTE2LjY1Ny00Ni43MyAxNjguOTEyIDBhNi44NiA2Ljg2IDAgMCAwIDkuNzQ0LS43MmwzMi4xODQtMzguMTJhNi44NiA2Ljg2IDAgMCAwLS43OS05LjY0Yy03NS40ODMtNjYuMTUyLTE3NS41NjgtNjYuMTUyLTI1MS4xODkgMGE2Ljg2IDYuODYgMCAwIDAtLjc4OSA5LjY0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDA4IDkuNTk3YTUuNjIzIDUuNjIzIDAgMSAxIDAgMTEuMjQ1IDUuNjIzIDUuNjIzIDAgMCAxIDAtMTEuMjQ1TS4xNTQgOC43MTdsMy4wMiAzLjU3NGEuNjQuNjQgMCAwIDAgLjkxMy4wNjhjNC44ODUtNC4zNzkgMTAuOTctNC4zNzkgMTUuODQgMGEuNjQuNjQgMCAwIDAgLjkxNi0uMDY4bDMuMDA2LTMuNTc0YS42NDYuNjQ2IDAgMCAwLS4wNzUtLjkwNmMtNy4xLTYuMjA0LTE2LjQ2Mi02LjIwNC0yMy41NTUgMGEuNjUuNjUgMCAwIDAtLjA2NS45MDYiLz48L3N2Zz4K\") center / contain no-repeat";

export type StatuspageLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Statuspage, brand colour #172B4D. */
export function StatuspageLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Statuspage", style, ...props }: StatuspageLogoProps) {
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

export default StatuspageLogo;
