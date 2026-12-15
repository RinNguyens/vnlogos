// PrestaShop logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMCI+PHRpdGxlPlByZXN0YXNob3A8L3RpdGxlPjxwYXRoIGQ9Ik04OC40IDBDMTQ1LjEgMCAyNTYgMyAyNTYgMTE1LjJjMCAxMTMuMy0xMDQuNCAxMjEtMTY5LjMgMTIxdjkzLjdIMFYwWm02NC40IDE2MS4xaC02N2w1LjcgMjJoNjEuM2ExMSAxMSAwIDAgMCAwLTIybTE2LjUtMjdoLTI5LjZsNS44IDIyaDIzLjhhMTEgMTEgMCAwIDAgMC0yMm0tMTcuNi0yN2gtNjdsNS44IDIyaDYxLjJhMTEgMTEgMCAwIDAgMC0yMm0tNTUtMjdoLTIybC03IDIyaDI5YTExIDExIDAgMSAwIDAtMjJNMTUzLjggNTNoLTYybC03LjEgMjJoNjkuMWExMSAxMSAwIDEgMCAwLTIyIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMCI+PHRpdGxlPlByZXN0YXNob3A8L3RpdGxlPjxwYXRoIGQ9Ik04OC40IDBDMTQ1LjEgMCAyNTYgMyAyNTYgMTE1LjJjMCAxMTMuMy0xMDQuNCAxMjEtMTY5LjMgMTIxdjkzLjdIMFYwWm02NC40IDE2MS4xaC02N2w1LjcgMjJoNjEuM2ExMSAxMSAwIDAgMCAwLTIybTE2LjUtMjdoLTI5LjZsNS44IDIyaDIzLjhhMTEgMTEgMCAwIDAgMC0yMm0tMTcuNi0yN2gtNjdsNS44IDIyaDYxLjJhMTEgMTEgMCAwIDAgMC0yMm0tNTUtMjdoLTIybC03IDIyaDI5YTExIDExIDAgMSAwIDAtMjJNMTUzLjggNTNoLTYybC03LjEgMjJoNjkuMWExMSAxMSAwIDEgMCAwLTIyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTYgMS4wM0ExMS41NiAxMS41NiAwIDAgMCAuNTcgMTYuMmExMiAxMiAwIDAgMSAuNTQtMS44di0uMDNsLjI4LS42NS4wOS0uMTkuMjUtLjUuMS0uMi4wNy0uMTJxLjE0LS4yNS4zLS40OWwuMDctLjExcS4xOS0uMy40LS41OGwuMDMtLjA1cS4yMS0uMjkuNDUtLjU2bC4xLS4xMnEuMjMtLjI2LjQ4LS41MWwuMS0uMS41NC0uNWMuNzQtMi40OCAzLTQuMjkgNS42OS00LjI5IDEuMDggMCAyLjE1LjMxIDMuMDcuODdhNiA2IDAgMCAxIDIuMjEgMi40MXYuMDJsLjA1LjA3YTEwIDEwIDAgMCAxIDEuNTcgMS4ybC4xMi4xMS4wNS0uMDljLjM3LTIuMzggMS40My00LjEgMi42Ny00LjEuOTMgMCAxLjc2Ljk3IDIuMjcgMi40OHYuMDFxLjIzLjI0LjQzLjUydi4wMWwuMDMuMDctLjAyLS4wOGExMS42IDExLjYgMCAwIDAtMTAuOTUtNy44NXpNOS45MyA1LjQ4YTUuOSA1LjkgMCAwIDAtNS4zNiAzLjg5di4wM2ExMCAxMCAwIDAgMSAxLjMtLjkgOS4zIDkuMyAwIDAgMSA5LjI5LjAyIDUuOSA1LjkgMCAwIDAtNC41LTMgNSA1IDAgMCAwLS43My0uMDRtOS44My41YTEgMSAwIDAgMC0uMzkuMDZjLTEuMjYuNTctMS43MiAyLjA4LTIuMDMgMy4zbC0uMDIuMDhhNSA1IDAgMCAxIDEuNC0xLjY0IDIuMyAyLjMgMCAwIDEgMi45Mi4wNWMuMy4zMy4xNCAwIC4wMy0uMjItLjM0LS43NS0xLjAzLTEuNjUtMS45LTEuNjN6TTEyLjM1IDguM2wtMS4wNyAzLjI3di4wMWwtNC41IDEuMTFoLS4wMmw0LjQ2IDEuMXEuMTYuMTYuMzYuMjdsLjEzLjA3aC4wMWwuMTMuMDVoLjAybC4xMi4wNGguMDNsLjMyLjA0YTEuNiAxLjYgMCAwIDAgMS40My0uOTVxLjEyLS4yOS4xMi0uNnYtLjE5bC0uMDQtLjE1LS4xLS4zYTIgMiAwIDAgMC0uMzQtLjQ5em0zLjE1LjYzYTE3IDE3IDAgMCAxLS4xIDMuMDZjLS4xNyAyLjAyLTEuMiAzLjgtMS45NyA1LjYxbC0uMDMuMDgtLjA0LjA5YzEuNTEtMS41MiAzLjE3LTMuMDQgMy45Ny01LjA4LjM4LS42NC4xMi0xLjM0LS4xMS0xLjk4LS4xNy0uODgtMS4wNy0xLjI4LTEuNzItMS43OG02LjE3LjU3LS41OSAyLjctLjA0LjItLjAxLjA1LS4wMi4yMnYuMDNjMCAuNjMuMyAxLjE0LjY2IDEuMTRhLjQuNCAwIDAgMCAuMTktLjA0bC4wMi0uMDIuMDctLjA1LjA0LS4wMy4xNC0uMTcuMDMtLjA1LjA1LS4xLjAxLS4wNS4wNi0uMTcuNC0uNDUtLjQtLjQ2LS4wMi0uMDZ6bS00LjM4Ljg2Yy42OSAxLjcxLjg1IDMuNy4wOSA1LjQzLS40OSAxLjM3LTEuNTkgMi40Ni0xLjg3IDMuOXExLjEuMTggMi4yLjE5QTE0IDE0IDAgMCAwIDI0IDE4LjUyYy0yLjA0LTIuODYtNC4xMi01Ljc1LTYuNzEtOC4xNW0tNC45NS45OGEuNTguNTggMCAxIDEgMCAxLjE2LjU4LjU4IDAgMCAxIDAtMS4xNm05LjM1LjM3Yy4xNCAwIC4yNS4xOS4yNS40MnMtLjEuNDMtLjI1LjQzYy0uMTMgMC0uMjQtLjItLjI0LS40M3MuMS0uNDIuMjQtLjQybS00LjA0LjE4LS4wNS4yOXYuMDJsLS4wNC4xM2ExMCAxMCAwIDAgMS0yLjM2IDMuN2wtLjQ2LjQ4LTEuMiAxLjItLjQyLjQ0cS0uMTYuNDQtLjMyLjk1bC0uMTMtLjA1Yy0yLjEtLjgxLTMuNTItMS45LTMuNTItMS45czEuMDkgMS40MSAyLjkyIDIuNzRxLjI2LjIuNTIuMzRjLS4wOCAxLjIuNDUgMi4zNCAyLjgzIDIuNjhhNSA1IDAgMCAwIDEuMjMgMGwtLjAxLS4wMnYtLjAxcy0uMTctLjEzLS4zOS0uMzhhNCA0IDAgMCAxLS41OC0uOSAzIDMgMCAwIDEtLjI3LS44NiAzIDMgMCAwIDEgMC0uOTdxLjAyLS4xOC4wNy0uMzYuMTQtLjU3LjUtMS4ybC4yNS0uNGMxLjEtMS44NiAxLjgtMy4yOCAxLjUtNS40NHptNC42OC43OHYuMDh6bS0uMDEuMjd2LjAzem0xLjM1IDUuOTNhMTQuNiAxNC42IDAgMCAxLTguMiAxIDMuNCAzLjQgMCAwIDAgMS4yMiAyLjk0aC4wMmMyLjctLjQyIDQuOTctMi4xNiA2Ljk2LTMuOTQiLz48L3N2Zz4K\") center / contain no-repeat";

export type PrestashopLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PrestaShop, brand colour #DF0067. */
export function PrestashopLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PrestaShop", style, ...props }: PrestashopLogoProps) {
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

export default PrestashopLogo;
