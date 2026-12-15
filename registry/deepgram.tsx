// Deepgram logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MiI+PHRpdGxlPkRlZXBncmFtPC90aXRsZT48cGF0aCBkPSJNMjE1LjUgNDJjMjYuNyAyNyA0MSA2Mi45IDQwLjUgMTAwLjgtMS4yIDc2LjMtNjUuNCAxMzguNC0xNDMuMSAxMzguNEgzLjdjLTIuMSAwLTMuMS0yLjUtMS43LTRMNTUuMiAyMjRxMS4zLTEuNSAzLjMtMS41aDU1LjRhODMgODMgMCAwIDAgODMuMi03OS4zQTgxIDgxIDAgMCAwIDE3NCA4My43YTgxIDgxIDAgMCAwLTU4LjctMjQuOUg1OC45djkxcS0uMSAxLjMtMS40IDEuNGgtNTZhMS40IDEuNCAwIDAgMS0xLjUtMS40VjEuNFEuMS4xIDEuNCAwaDExMy45YzM4IDAgNzMuNSAxNC45IDEwMC4yIDQyIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MiI+PHRpdGxlPkRlZXBncmFtPC90aXRsZT48cGF0aCBkPSJNMjE1LjUgNDJjMjYuNyAyNyA0MSA2Mi45IDQwLjUgMTAwLjgtMS4yIDc2LjMtNjUuNCAxMzguNC0xNDMuMSAxMzguNEgzLjdjLTIuMSAwLTMuMS0yLjUtMS43LTRMNTUuMiAyMjRxMS4zLTEuNSAzLjMtMS41aDU1LjRhODMgODMgMCAwIDAgODMuMi03OS4zQTgxIDgxIDAgMCAwIDE3NCA4My43YTgxIDgxIDAgMCAwLTU4LjctMjQuOUg1OC45djkxcS0uMSAxLjMtMS40IDEuNGgtNTZhMS40IDEuNCAwIDAgMS0xLjUtMS40VjEuNFEuMS4xIDEuNCAwaDExMy45YzM4IDAgNzMuNSAxNC45IDEwMC4yIDQyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMiAyNEgxLjUyYS4zNi4zNiAwIDAgMS0uMjYtLjYybDYuMjQtNi4yN2EuNC40IDAgMCAxIC4yNi0uMTFoMy41MmE1LjA3IDUuMDcgMCAwIDAgNS4xLTQuODUgNSA1IDAgMCAwLTUtNS4xNUg3LjYydjQuNjVjMCAuMi0uMTYuMzYtLjM2LjM2SC45N2EuMzcuMzcgMCAwIDEtLjM2LS4zNlYuMzZDLjYuMTYuNzcgMCAuOTcgMGgxMC40MmM2LjY4IDAgMTIuMSA1LjQ5IDEyIDEyLjE5QTEyLjEzIDEyLjEzIDAgMCAxIDExLjIgMjQiLz48L3N2Zz4K\") center / contain no-repeat";

export type DeepgramLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Deepgram, brand colour #13EF93. */
export function DeepgramLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Deepgram", style, ...props }: DeepgramLogoProps) {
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

export default DeepgramLogo;
