// MongoDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDU0OSI+PHRpdGxlPk1vbmdvREI8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMWVjNjQiIGQ9Ik0xNzUuNjIgNjEuMUE5NzMgOTczIDAgMCAxIDEyOC43NS4zM2ExLjAzIDEuMDMgMCAwIDAtMS41IDAgOTcyIDk3MiAwIDAgMS00Ni44NyA2MC43OUMtMTE3LjEyIDMxMyAxMTEuNSA0ODMgMTExLjUgNDgzbDEuOTIgMS4yOGMxLjcgMjYuMjMgNS45NiA2My45OSA1Ljk2IDYzLjk5aDE3LjA1czQuMjYtMzcuNTQgNS45Ni02NGwxLjkyLTEuNDljLjIxLjIyIDIyOC44My0xNjkuNzggMzEuMzItNDIxLjY3TTEyNy45IDQ3OS4xNnMtMTAuMjMtOC43NS0xMy0xMy4yMnYtLjQzbDEyLjM2LTI3NC4zYzAtLjg1IDEuMjgtLjg1IDEuMjggMGwxMi4zNSAyNzQuM3YuNDNjLTIuNzcgNC40Ny0xMyAxMy4yMi0xMyAxMy4yMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMiA5LjU2Yy0xLjI3LTUuNTktNC4yNi03LjQyLTQuNTgtOC4xMi0uMjgtLjQtLjUzLS45NS0uNzMtMS40NC0uMDQuNS0uMDYuNjgtLjUzIDEuMTgtLjcyLjU3LTQuNDQgMy42OS00Ljc0IDEwLjAyLS4yOCA1LjkyIDQuMjcgOS40NCA0Ljg5IDkuODlsLjA3LjA1YTc0IDc0IDAgMCAxIC4zMyAyLjg2aC40OGEyOSAyOSAwIDAgMSAuNTEtMy4wN2MuNDItLjMuNi0uNDYuODUtLjdhMTEuMyAxMS4zIDAgMCAwIDMuNjQtOC40NiAxMyAxMyAwIDAgMC0uMi0yLjIybS01LjMzIDguMnMwLTguMy4yNy04LjI5Yy4yMiAwIC41IDEwLjcuNSAxMC43LS4zOS0uMDUtLjc3LTEuNzYtLjc3LTIuNDEiLz48L3N2Zz4K\") center / contain no-repeat";

export type MongodbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MongoDB, brand colour #47A248. */
export function MongodbLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MongoDB", style, ...props }: MongodbLogoProps) {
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

export default MongodbLogo;
