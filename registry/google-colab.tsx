// Google Colab logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmOWFiMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2Ljk0MSA0Ljk3NmE3LjAzIDcuMDMgMCAwIDAtNC45MyAyLjA2NCA3LjAzMyA3LjAzMyAwIDAgMC0uMTI0IDkuODA3bDIuMzk1LTIuMzk1YTMuNjQ2IDMuNjQ2IDAgMCAxIDUuMTUtNS4xNDhsMi4zOTctMi4zOTlhNy4wMyA3LjAzIDAgMCAwLTQuODg4LTEuOTNtLTkuODcxLjAxYTcuMDMgNy4wMyAwIDAgMC00Ljg4OCAxLjkzMWwyLjM5MSAyLjM5MWEzLjY0MyAzLjY0MyAwIDAgMSA1LjAyMy4xMjdsMS43MzQtMi45NzMtLjEtLjA4YTcuMDMgNy4wMyAwIDAgMC00LjE2LTEuMzk2bTE1LjAxIDIuMTcyLTIuMzkgMi4zOWEzLjY0NiAzLjY0NiAwIDAgMS01LjE1IDUuMTVsLTIuNDA2IDIuNDA3YTcuMDM2IDcuMDM2IDAgMCAwIDkuOTQ1LTkuOTQ3bS0yMC4xNDguMDFhNy4wMzMgNy4wMzMgMCAwIDAtLjAwMiA5LjY4MWwyLjM5Ny0yLjM5N2EzLjY0MyAzLjY0MyAwIDAgMS0uMDA0LTQuODkyem03LjY2NCA3LjQyM2EzLjYzNSAzLjYzNSAwIDAgMS01LjAxNy4xMTNMMi4xODIgMTcuMWE3LjAzIDcuMDMgMCAwIDAgOS4wMDcuNTQ2bC4xMzctLjExMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuOTQxIDQuOTc2YTcuMDMgNy4wMyAwIDAgMC00LjkzIDIuMDY0IDcuMDMzIDcuMDMzIDAgMCAwLS4xMjQgOS44MDdsMi4zOTUtMi4zOTVhMy42NDYgMy42NDYgMCAwIDEgNS4xNS01LjE0OGwyLjM5Ny0yLjM5OWE3LjAzIDcuMDMgMCAwIDAtNC44ODgtMS45M20tOS44NzEuMDFhNy4wMyA3LjAzIDAgMCAwLTQuODg4IDEuOTMxbDIuMzkxIDIuMzkxYTMuNjQzIDMuNjQzIDAgMCAxIDUuMDIzLjEyN2wxLjczNC0yLjk3My0uMS0uMDhhNy4wMyA3LjAzIDAgMCAwLTQuMTYtMS4zOTZtMTUuMDEgMi4xNzItMi4zOSAyLjM5YTMuNjQ2IDMuNjQ2IDAgMCAxLTUuMTUgNS4xNWwtMi40MDYgMi40MDdhNy4wMzYgNy4wMzYgMCAwIDAgOS45NDUtOS45NDdtLTIwLjE0OC4wMWE3LjAzMyA3LjAzMyAwIDAgMC0uMDAyIDkuNjgxbDIuMzk3LTIuMzk3YTMuNjQzIDMuNjQzIDAgMCAxLS4wMDQtNC44OTJ6bTcuNjY0IDcuNDIzYTMuNjM1IDMuNjM1IDAgMCAxLTUuMDE3LjExM0wyLjE4MiAxNy4xYTcuMDMgNy4wMyAwIDAgMCA5LjAwNy41NDZsLjEzNy0uMTEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleColabLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Colab, brand colour #F9AB00. */
export function GoogleColabLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Colab", style, ...props }: GoogleColabLogoProps) {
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

export default GoogleColabLogo;
