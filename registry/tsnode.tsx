// ts-node logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMTc4YzYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk5OSAwYy0uMTk2IDAtLjM5Mi4wNS0uNTY4LjE1M0wyLjAyNiA1LjU4YTEuMTQgMS4xNCAwIDAgMC0uNTY4Ljk4M1YxNy40M2MwIC40MDYuMjE2Ljc4MS41NjguOTg0bDUuNzg3IDMuMzQ0di03LjM0NEg0Ljc0OHYtMS45NDNoOC4zNDJ2MS45NDNoLTMuMDY1djguNjIybDEuNDA2LjgxMmMuMzUxLjIwMy43ODQuMjAzIDEuMTM2IDBsMi4zMTctMS4zMzhhMy45NiAzLjk2IDAgMCAxLTEuMTk1LTEuNDEzbDEuODAxLTEuMDQyYy4zNjEuNTkuODA2IDEuMDYgMS40OCAxLjI1bDIuMTc0LTEuMjU2Yy0uMTI3LS41NjgtLjY5OC0uODIzLTEuNTg0LTEuMjFsLS41NTMtLjIzOGMtMS41OTYtLjY4LTIuNjU1LTEuNTMyLTIuNjU1LTMuMzM0IDAtMS42NTggMS4yNjUtMi45MjIgMy4yNC0yLjkyMiAxLjQwNiAwIDIuNDE3LjQ5IDMuMTQ0IDEuNzdsLTEuNzIzIDEuMTA1Yy0uMzc5LS42OC0uNzktLjk0OC0xLjQyMS0uOTQ4LS42NDggMC0xLjA2LjQxLTEuMDYuOTQ4IDAgLjY2My40MTIuOTMyIDEuMzYgMS4zNDNsLjU1My4yMzdjMS4zMzYuNTczIDIuMjU1IDEuMTU1IDIuNjc2IDIuMTA3bC44NTMtLjQ5M2MuMzUyLS4yMDMuNTY4LS41NzguNTY4LS45ODRWNi41NjVjMC0uNDA2LS4yMTYtLjc4Mi0uNTY4LS45ODRMMTIuNTY3LjE1M0ExLjEzIDEuMTMgMCAwIDAgMTEuOTk5IDAiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTk5IDBjLS4xOTYgMC0uMzkyLjA1LS41NjguMTUzTDIuMDI2IDUuNThhMS4xNCAxLjE0IDAgMCAwLS41NjguOTgzVjE3LjQzYzAgLjQwNi4yMTYuNzgxLjU2OC45ODRsNS43ODcgMy4zNDR2LTcuMzQ0SDQuNzQ4di0xLjk0M2g4LjM0MnYxLjk0M2gtMy4wNjV2OC42MjJsMS40MDYuODEyYy4zNTEuMjAzLjc4NC4yMDMgMS4xMzYgMGwyLjMxNy0xLjMzOGEzLjk2IDMuOTYgMCAwIDEtMS4xOTUtMS40MTNsMS44MDEtMS4wNDJjLjM2MS41OS44MDYgMS4wNiAxLjQ4IDEuMjVsMi4xNzQtMS4yNTZjLS4xMjctLjU2OC0uNjk4LS44MjMtMS41ODQtMS4yMWwtLjU1My0uMjM4Yy0xLjU5Ni0uNjgtMi42NTUtMS41MzItMi42NTUtMy4zMzQgMC0xLjY1OCAxLjI2NS0yLjkyMiAzLjI0LTIuOTIyIDEuNDA2IDAgMi40MTcuNDkgMy4xNDQgMS43N2wtMS43MjMgMS4xMDVjLS4zNzktLjY4LS43OS0uOTQ4LTEuNDIxLS45NDgtLjY0OCAwLTEuMDYuNDEtMS4wNi45NDggMCAuNjYzLjQxMi45MzIgMS4zNiAxLjM0M2wuNTUzLjIzN2MxLjMzNi41NzMgMi4yNTUgMS4xNTUgMi42NzYgMi4xMDdsLjg1My0uNDkzYy4zNTItLjIwMy41NjgtLjU3OC41NjgtLjk4NFY2LjU2NWMwLS40MDYtLjIxNi0uNzgyLS41NjgtLjk4NEwxMi41NjcuMTUzQTEuMTMgMS4xMyAwIDAgMCAxMS45OTkgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TsnodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ts-node, brand colour #3178C6. */
export function TsnodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ts-node", style, ...props }: TsnodeLogoProps) {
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

export default TsnodeLogo;
