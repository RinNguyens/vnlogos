// Adobe InDesign logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIEluRGVzaWduPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjNDkwMjFmIiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmMzYiIGQ9Ik05MyA2NS4zdjEwOS40cTAgMS43LTEuNiAxLjdINzAuNnEtMS4zIDAtMS4zLTEuN1Y2NS4zcTAtMS40IDEuNS0xLjRoMjAuOGExLjIgMS4yIDAgMCAxIDEuNCAxLjN6bTYyLjYgMTEyLjhoLTEuMmE1MyA1MyAwIDAgMS0yMi45LTQuOCAzNyAzNyAwIDAgMS0xNi0xNC41cS01LjctOS41LTUuOS0yMy42di0uN2E0NSA0NSAwIDAgMSA1LjktMjIuNSA0MyA0MyAwIDAgMSAxNi40LTE2LjJsLjYtLjNxMTEuMS02LjIgMjctNi4yaDEuMmwuNi4xaC43bC44LjEgMS43LjFoLjRWNTZxMC0xLjIgMS0xLjJoMjEuN2ExIDEgMCAwIDEgMSAxdjEwMS41bC4zIDYuMy4xIDIuMi4yIDIuMS4xIDJhMiAyIDAgMCAxLTEgMS42IDg1IDg1IDAgMCAxLTE3LjQgNS4yIDkzIDkzIDAgMCAxLTE1LjMgMS41bTkuMy0yMS4zVjExMGwtMi44LS41LTMuNS0uMXEtNi40IDAtMTIgMi43YTI0IDI0IDAgMCAwLTkgOHEtMy42IDUtMy42IDEzLjVhMzAgMzAgMCAwIDAgMS44IDExIDIxIDIxIDAgMCAwIDQuOCA3LjUgMTggMTggMCAwIDAgNy4yIDQuMyAyOCAyOCAwIDAgMCA4LjkgMS40cTIuNCAwIDQuNC0uMmwzLjMtLjV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIEluRGVzaWduPC90aXRsZT48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjZmZmIiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiNmMzYiIGQ9Ik05MyA2NS4zdjEwOS40cTAgMS43LTEuNiAxLjdINzAuNnEtMS4zIDAtMS4zLTEuN1Y2NS4zcTAtMS40IDEuNS0xLjRoMjAuOGExLjIgMS4yIDAgMCAxIDEuNCAxLjN6bTYyLjYgMTEyLjhoLTEuMmE1MyA1MyAwIDAgMS0yMi45LTQuOCAzNyAzNyAwIDAgMS0xNi0xNC41cS01LjctOS41LTUuOS0yMy42di0uN2E0NSA0NSAwIDAgMSA1LjktMjIuNSA0MyA0MyAwIDAgMSAxNi40LTE2LjJsLjYtLjNxMTEuMS02LjIgMjctNi4yaDEuMmwuNi4xaC43bC44LjEgMS43LjFoLjRWNTZxMC0xLjIgMS0xLjJoMjEuN2ExIDEgMCAwIDEgMSAxdjEwMS41bC4zIDYuMy4xIDIuMi4yIDIuMS4xIDJhMiAyIDAgMCAxLTEgMS42IDg1IDg1IDAgMCAxLTE3LjQgNS4yIDkzIDkzIDAgMCAxLTE1LjMgMS41bTkuMy0yMS4zVjExMGwtMi44LS41LTMuNS0uMXEtNi40IDAtMTIgMi43YTI0IDI0IDAgMCAwLTkgOHEtMy42IDUtMy42IDEzLjVhMzAgMzAgMCAwIDAgMS44IDExIDIxIDIxIDAgMCAwIDQuOCA3LjUgMTggMTggMCAwIDAgNy4yIDQuMyAyOCAyOCAwIDAgMCA4LjkgMS40cTIuNCAwIDQuNC0uMmwzLjMtLjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUtaW5kZXNpZ24tbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjUwIiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSIjZmZmIj48dGl0bGU+QWRvYmUgSW5EZXNpZ248L3RpdGxlPjxyZWN0IHdpZHRoPSIyNTYiIGhlaWdodD0iMjQ5LjYiIGZpbGw9IiNmZmYiIHJ4PSI0Mi41Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTkzIDY1LjN2MTA5LjRxMCAxLjctMS42IDEuN0g3MC42cS0xLjMgMC0xLjMtMS43VjY1LjNxMC0xLjQgMS41LTEuNGgyMC44YTEuMiAxLjIgMCAwIDEgMS40IDEuM3ptNjIuNiAxMTIuOGgtMS4yYTUzIDUzIDAgMCAxLTIyLjktNC44IDM3IDM3IDAgMCAxLTE2LTE0LjVxLTUuNy05LjUtNS45LTIzLjZ2LS43YTQ1IDQ1IDAgMCAxIDUuOS0yMi41IDQzIDQzIDAgMCAxIDE2LjQtMTYuMmwuNi0uM3ExMS4xLTYuMiAyNy02LjJoMS4ybC42LjFoLjdsLjguMSAxLjcuMWguNFY1NnEwLTEuMiAxLTEuMmgyMS43YTEgMSAwIDAgMSAxIDF2MTAxLjVsLjMgNi4zLjEgMi4yLjIgMi4xLjEgMmEyIDIgMCAwIDEtMSAxLjYgODUgODUgMCAwIDEtMTcuNCA1LjIgOTMgOTMgMCAwIDEtMTUuMyAxLjVtOS4zLTIxLjNWMTEwbC0yLjgtLjUtMy41LS4xcS02LjQgMC0xMiAyLjdhMjQgMjQgMCAwIDAtOSA4cS0zLjYgNS0zLjYgMTMuNWEzMCAzMCAwIDAgMCAxLjggMTEgMjEgMjEgMCAwIDAgNC44IDcuNSAxOCAxOCAwIDAgMCA3LjIgNC4zIDI4IDI4IDAgMCAwIDguOSAxLjRxMi40IDAgNC40LS4ybDMuMy0uNXoiLz48L2c+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1MEgweiIgbWFzaz0idXJsKCNhZG9iZS1pbmRlc2lnbi1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type AdobeIndesignLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe InDesign, brand colour #FF3366. */
export function AdobeIndesignLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe InDesign", style, ...props }: AdobeIndesignLogoProps) {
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

export default AdobeIndesignLogo;
