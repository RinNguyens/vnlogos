// VIB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIuNTcgMy4zNSA3My42MyAzMi43IiB3aWR0aD0iNzMuNjMiIGhlaWdodD0iMzIuNyI+PGRlZnM+PGNsaXBQYXRoIGlkPSJ2aWJzeW0iPjxyZWN0IHg9IjUwIiB5PSIwIiB3aWR0aD0iMjgiIGhlaWdodD0iMjQiIC8+PC9jbGlwUGF0aD48L2RlZnM+PGcgdHJhbnNmb3JtPSJzY2FsZSgwLjk3NSAwLjk1KSI+PGc+PHBhdGggZD0iTTIzLjQsMTYuNGgtMi42Yy0wLjgsMC0xLjEsMC4zLTEuNCwxLjVjLTEsNC4xLTIuMSwxMC41LTQuNCwxMy45YzAsMC0wLjUsMC45LTEuMiwwLjlzLTEuMy0wLjktMS4zLTAuOSBjLTIuMy0zLjQtMy45LTkuOC00LjgtMTMuOWMtMC4zLTEuMi0wLjUtMS41LTEuNC0xLjVIMy43Yy0wLjksMC0xLjEsMC43LTEsMS40YzEsNC4yLDIuNCwxMC42LDUuNiwxNi4xYzEuNSwyLjYsMyw0LDUuNSw0LjEgYzIuNiwwLDQtMS40LDUuNS00LjFjMy4yLTUuNSw0LjItMTEuOSw1LTE2LjFDMjQuNSwxNy4yLDI0LjMsMTYuNCwyMy40LDE2LjQgTTMxLjQsMTYuNGgtMi45Yy0wLjUsMC0wLjksMC40LTAuOSwwLjl2MTkuMyBjMCwwLjUsMC40LDAuOSwwLjksMC45aDIuOWMwLjUsMCwwLjktMC40LDAuOS0wLjlWMTcuNEMzMi4zLDE2LjksMzEuOSwxNi40LDMxLjQsMTYuNCBNNDYuNSwzMy45aC01LjN2LTUuN2g1LjMgYzIuMiwwLDMuNywwLjksMy43LDIuOUM1MC4yLDMzLjMsNDguMywzMy45LDQ2LjUsMzMuOSBNNDEuMiwyMGg0LjdjMS45LDAsMywwLjgsMywyLjNjMCwxLjYtMS4yLDIuNC0yLjgsMi40aC00LjlWMjB6IE01MC43LDI2LjEgYzAuMi0wLjEsMC4yLTAuMSwwLjMtMC4yYzEuNS0wLjgsMi43LTIuNCwyLjctNC4zYzAtMy43LTIuOS01LjEtNy4xLTUuMWMwLDAtOC40LDAtOSwwYy0wLjcsMC0xLjEsMC40LTEuMSwxLjF2MTguOCBjMCwwLjksMC40LDEuMiwxLDEuMnMxMC4xLDAsMTAuMSwwYzQuMywwLDcuNC0xLjksNy40LTYuMkM1NS4xLDI4LjcsNTMuNCwyNi43LDUwLjcsMjYuMSIgZmlsbD0iIzAwNjZiMyIgLz48L2c+PC9nPjxnIGNsaXAtcGF0aD0idXJsKCN2aWJzeW0pIj48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1MCAwKSBzY2FsZSgwLjcpIj48Zz48cGF0aCBkPSJNMjguOSw0LjhjLTIuNywwLTMuOCwwLjctNS40LDIuMmwtMy40LDMuN0wxNi44LDdjLTEuNS0xLjUtMi42LTIuMi01LjQtMi4yaC00YzAsMCw2LjIsNy43LDcsOC42IGMxLjQsMS41LDIuMiwyLjIsNC4xLDIuMmgzLjNjMS44LDAsMi43LTAuNyw0LjEtMi4yYzAuOC0wLjgsNy04LjYsNy04LjZTMjguOSw0LjgsMjguOSw0Ljh6IiBmaWxsPSIjRkNCODEzIiAvPjxwYXRoIGQ9Ik0yNi43LDE0LjljLTEuOSwwLjQtMywwLjgtNCwyLjVsLTAuOCwxLjRMMjEsMjAuMWMtMSwxLjYtMC43LDIuNy0wLjEsNC43YzAuNCwxLjEsNCwxMC4zLDQsMTAuM2wxLjktMy40IGMxLjQtMi4zLDEuNC0zLjcsMC44LTUuOGwtMS41LTQuN2w0LjktMS4xYzIuMS0wLjUsMy4yLTEuMiw0LjUtMy42bDEuOS0zLjRDMzcuNiwxMy4xLDI3LjgsMTQuNiwyNi43LDE0LjkiIGZpbGw9IiNGMzc5MjAiIC8+PHBhdGggZD0iTTE5LjEsMjAuMWwtMC44LTEuNGwtMC44LTEuNGMtMS0xLjYtMi4xLTIuMS00LTIuNWMtMS4xLTAuMy0xMS0xLjgtMTEtMS44bDEuOSwzLjRjMS40LDIuMywyLjUsMyw0LjUsMy42IGw1LjEsMS4xTDEyLjUsMjZDMTIsMjgsMTIsMjkuNCwxMy4zLDMxLjdsMS45LDMuNGMwLDAsMy42LTkuMiw0LTEwLjNDMTkuOSwyMi44LDIwLjEsMjEuNywxOS4xLDIwLjEiIGZpbGw9IiNGNjkyMUUiIC8+PC9nPjwvZz48L2c+PC9zdmc+";
const mask = color;

export type VibLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** VIB wordmark, brand colour #0066B3. The colour logo is made for light backgrounds. */
export function VibLogo({ height = 24, variant = "color", tint = "currentColor", alt = "VIB", style, ...props }: VibLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 2.252), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default VibLogo;
