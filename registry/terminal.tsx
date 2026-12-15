// Terminal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMCI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMDkuMyIgcng9IjUiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjguMiAyMS44cS0xLjItMS4zLTMtMS4zVDIyIDIxLjh0LTEuMyAzYzAgMS44LjUgMi4zIDEuMyAzLjJsMTMuNSAxMy40TDIyIDU1cS0xLjMgMS4zLTEuMyAzIDAgMS45IDEuMyAzLjIgMS40IDEuMiAzLjEgMS4zIDEuOSAwIDMuMi0xLjNsMTQuOS0xNXE0LjctNC42IDAtOS40em01OC42IDMzcS0xLjQtMS4yLTMuMS0xLjJINTQuOHEtMS44IDAtMy4xIDEuM2MtMS4zIDEuMy0xLjMgMS45LTEuMyAzLjFzLjQgMi4zIDEuMyAzLjEgMS45IDEuMyAzLjEgMS4zaDI4LjlxMS44IDAgMy0xLjNjMS4zLTEuMyAxLjQtMS45IDEuNC0zLjFzLS41LTIuMy0xLjMtMy4xIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxMCI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMDkuMyIgcng9IjUiLz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNMjguMiAyMS44cS0xLjItMS4zLTMtMS4zVDIyIDIxLjh0LTEuMyAzYzAgMS44LjUgMi4zIDEuMyAzLjJsMTMuNSAxMy40TDIyIDU1cS0xLjMgMS4zLTEuMyAzIDAgMS45IDEuMyAzLjIgMS40IDEuMiAzLjEgMS4zIDEuOSAwIDMuMi0xLjNsMTQuOS0xNXE0LjctNC42IDAtOS40em01OC42IDMzcS0xLjQtMS4yLTMuMS0xLjJINTQuOHEtMS44IDAtMy4xIDEuM2MtMS4zIDEuMy0xLjMgMS45LTEuMyAzLjFzLjQgMi4zIDEuMyAzLjEgMS45IDEuMyAzLjEgMS4zaDI4LjlxMS44IDAgMy0xLjNjMS4zLTEuMyAxLjQtMS45IDEuNC0zLjFzLS41LTIuMy0xLjMtMy4xIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjEwIj48ZGVmcz48bWFzayBpZD0idGVybWluYWwtbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjEwIiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSIjZmZmIj48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjIwOS4zIiByeD0iNSIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Ik0yOC4yIDIxLjhxLTEuMi0xLjMtMy0xLjNUMjIgMjEuOHQtMS4zIDNjMCAxLjguNSAyLjMgMS4zIDMuMmwxMy41IDEzLjRMMjIgNTVxLTEuMyAxLjMtMS4zIDMgMCAxLjkgMS4zIDMuMiAxLjQgMS4yIDMuMSAxLjMgMS45IDAgMy4yLTEuM2wxNC45LTE1cTQuNy00LjYgMC05LjR6bTU4LjYgMzNxLTEuNC0xLjItMy4xLTEuMkg1NC44cS0xLjggMC0zLjEgMS4zYy0xLjMgMS4zLTEuMyAxLjktMS4zIDMuMXMuNCAyLjMgMS4zIDMuMSAxLjkgMS4zIDMuMSAxLjNoMjguOXExLjggMCAzLTEuM2MxLjMtMS4zIDEuNC0xLjkgMS40LTMuMXMtLjUtMi4zLTEuMy0zLjEiLz48L2c+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djIxMEgweiIgbWFzaz0idXJsKCN0ZXJtaW5hbC1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type TerminalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Terminal. */
export function TerminalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Terminal", style, ...props }: TerminalLogoProps) {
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

export default TerminalLogo;
