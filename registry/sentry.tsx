// Sentry logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHBhdGggZmlsbD0iIzM2MmQ1OSIgZD0iTTE0OC40IDEyLjRhMjQgMjQgMCAwIDAtNDEgMEw3My42IDcwLjJhMTY1IDE2NSAwIDAgMSA5MSAxMzYuNkgxNDFjLTMuOS01MC4xLTM0LTk0LjQtNzkuMi0xMTYuNGwtMzEuMiA1NGE4MiA4MiAwIDAgMSA0Ny4zIDYyLjNIMjMuNGE0IDQgMCAwIDEtMy4yLTUuN2wxNS4xLTI1LjZhNTUgNTUgMCAwIDAtMTcuMi05LjdMMyAxOTEuM2EyMy4zIDIzLjMgMCAwIDAgOC43IDMyIDI0IDI0IDAgMCAwIDExLjYgM0g5OGE5OSA5OSAwIDAgMC00MS04OC43bDExLjgtMjAuNWMzNS43IDI0LjUgNTUuOCA2NiA1Mi44IDEwOS4yaDYzLjFjMy02NS40LTI5LTEyNy41LTg0LjEtMTYzbDI0LTQxYTQgNCAwIDAgMSA1LjMtMS4zYzIuNyAxLjQgMTA0IDE3OC4yIDEwNS45IDE4MC4yYTQgNCAwIDAgMS0zLjUgNS44aC0yNC40cS41IDkuOCAwIDE5LjVoMjQuNUEyMy41IDIzLjUgMCAwIDAgMjU2IDIwM2EyMyAyMyAwIDAgMC0zLjItMTEuN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHBhdGggZmlsbD0iIzYxNTFhMCIgZD0iTTE0OC4zNyAxMi40YTIzLjk0IDIzLjk0IDAgMCAwLTQxIDBMNzMuNjMgNzAuMTdhMTY1LjEgMTY1LjEgMCAwIDEgOTAuOTggMTM2LjY0aC0yMy42OEExNDEuOSAxNDEuOSAwIDAgMCA2MS43IDkwLjM2bC0zMS4yMSA1My45N2E4MS42IDgxLjYgMCAwIDEgNDcuMyA2Mi4zN0gyMy40MWEzLjkgMy45IDAgMCAxLTMuMTgtNS42OUwzNS4zIDE3NS40YTU1IDU1IDAgMCAwLTE3LjIyLTkuNzRMMy4xNyAxOTEuMjhhMjMuMjcgMjMuMjcgMCAwIDAgOC42NiAzMS45OCAyNCAyNCAwIDAgMCAxMS41OCAzLjA3aDc0LjQ3YTk5LjQgOTkuNCAwIDAgMC00MS04OC43MmwxMS44NC0yMC41YTEyMi4zIDEyMi4zIDAgMCAxIDUyLjc5IDEwOS4yMmg2My4xQTE4My45IDE4My45IDAgMCAwIDEwMC41IDYzLjM1bDIzLjkzLTQxYTMuOTUgMy45NSAwIDAgMSA1LjM4LTEuMzljMi43MiAxLjQ5IDEwNCAxNzguMjEgMTA1LjkgMTgwLjI2YTMuOSAzLjkgMCAwIDEtMy41IDUuOGgtMjQuMzlxLjQ2IDkuNzggMCAxOS41MmgyNC41QTIzLjUzIDIzLjUzIDAgMCAwIDI1NiAyMDIuOTFhMjMgMjMgMCAwIDAtMy4xOC0xMS42OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTEgMi41YTIuMjQgMi4yNCAwIDAgMC0zLjg0IDBMNi45IDcuOTNhMTUuNSAxNS41IDAgMCAxIDguNTMgMTIuODFoLTIuMjJBMTMuMyAxMy4zIDAgMCAwIDUuNzggOS44MWwtMi45MiA1LjA2YTcuNyA3LjcgMCAwIDEgNC40MyA1Ljg1SDIuMmEuMzcuMzcgMCAwIDEtLjMtLjUzbDEuNDItMi40YTUgNSAwIDAgMC0xLjYxLS45MmwtMS40IDIuNGEyLjIgMi4yIDAgMCAwIC44IDMgMiAyIDAgMCAwIDEuMS4zaDYuOThhOS4zIDkuMyAwIDAgMC0zLjg1LTguMzNsMS4xMS0xLjkyYTExLjUgMTEuNSAwIDAgMSA0Ljk1IDEwLjI0aDUuOTJhMTcuMiAxNy4yIDAgMCAwLTcuOS0xNS4yOGwyLjI1LTMuODRhLjM3LjM3IDAgMCAxIC41LS4xM2MuMjUuMTQgOS43NSAxNi43IDkuOTMgMTYuOWEuMzcuMzcgMCAwIDEtLjMzLjU0aC0yLjI5cS4wNS45MiAwIDEuODNoMi4zYTIuMiAyLjIgMCAwIDAgMS45Mi0zLjN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SentryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sentry, brand colour #362D59. */
export function SentryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sentry", style, ...props }: SentryLogoProps) {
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

export default SentryLogo;
