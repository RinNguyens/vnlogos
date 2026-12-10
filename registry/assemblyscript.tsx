// AssemblyScript logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDdhY2MiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMHYyNGgyNFYwaC05LjIyNWMwIDEuNDA2LTEuMDQgMi44MTMtMi43NTYgMi44MTNBMi43NjYgMi43NjYgMCAwIDEgOS4yMzQgMHptMTguMjA0IDEwLjk0N3ExLjA2IDAgMS44Mi40MTIuNzc1LjM5NiAxLjMzIDEuMzYxbC0xLjcyNiAxLjEwOHEtLjI4NS0uNTA3LS42MTctLjcyOGExLjQgMS40IDAgMCAwLS44MDctLjIyMnEtLjQ5IDAtLjc3Ni4yN2EuOS45IDAgMCAwLS4yODUuNjhxMCAuNTA2LjMxNy43NzUuMzMzLjI1NSAxLjA0NS41N2wuNTU0LjIzOHEuNzExLjMgMS4yNS42MzMuNTU0LjMxNS45MTguNzI4YTIuNiAyLjYgMCAwIDEgLjU3LjkxOHEuMjA2LjUwNi4yMDYgMS4yMDNhMyAzIDAgMCAxLS4yODUgMS4zM3EtLjI3LjU3LS43Ni45NjVhMy40IDMuNCAwIDAgMS0xLjE3MS42MDFxLS42NjUuMTktMS40NTYuMTlhNS4zIDUuMyAwIDAgMS0xLjQxLS4xNzQgNC42IDQuNiAwIDAgMS0xLjEzOS0uNDc1IDQgNCAwIDAgMS0uODg2LS43MTIgNC41IDQuNSAwIDAgMS0uNjAyLS45MDJMMTYuMSAxOC42N3EuMzYzLjU4NS44NTUuOTY2LjUwNS4zOCAxLjMzLjM4LjY5NSAwIDEuMDkxLS4zMDEuNDEyLS4zMTYuNDEyLS43OTIgMC0uNTctLjQyOC0uODU0LS40MjctLjI4NS0xLjE4Ny0uNjE4bC0uNTU0LS4yMzdhOCA4IDAgMCAxLTEuMDkyLS41NTQgMy42IDMuNiAwIDAgMS0uODM5LS42OTYgMi45IDIuOSAwIDAgMS0uNTM4LS45MDMgMy40IDMuNCAwIDAgMS0uMTktMS4xODcgMyAzIDAgMCAxIC4yMjItMS4xNTUgMi45IDIuOSAwIDAgMSAuNjQ5LS45MzRxLjQyOC0uMzk2IDEuMDI5LS42MTcuNi0uMjIyIDEuMzQ1LS4yMjJ6bS04Ljc5Ni4wMzJoLjE5bDQuOTIyIDEwLjg1OGgtMi4zMjdsLS41MDYtMS4yMTlINy4zMThsLS41MDYgMS4yMTlINC42NzV6bS4wNjMgMy45ODhhMjIgMjIgMCAwIDEtLjIwNi42OTdsLS4yMDUuNjQ5YTcgNyAwIDAgMS0uMjIyLjU4NWwtLjc3NiAxLjg2OGgyLjgzNGwtLjc3Ni0xLjg2OGExNiAxNiAwIDAgMS0uMjM3LS42MzMgMjQgMjQgMCAwIDEtLjQxMi0xLjI5OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDI0VjBoLTkuMjI1YzAgMS40MDYtMS4wNCAyLjgxMy0yLjc1NiAyLjgxM0EyLjc2NiAyLjc2NiAwIDAgMSA5LjIzNCAwem0xOC4yMDQgMTAuOTQ3cTEuMDYgMCAxLjgyLjQxMi43NzUuMzk2IDEuMzMgMS4zNjFsLTEuNzI2IDEuMTA4cS0uMjg1LS41MDctLjYxNy0uNzI4YTEuNCAxLjQgMCAwIDAtLjgwNy0uMjIycS0uNDkgMC0uNzc2LjI3YS45LjkgMCAwIDAtLjI4NS42OHEwIC41MDYuMzE3Ljc3NS4zMzMuMjU1IDEuMDQ1LjU3bC41NTQuMjM4cS43MTEuMyAxLjI1LjYzMy41NTQuMzE1LjkxOC43MjhhMi42IDIuNiAwIDAgMSAuNTcuOTE4cS4yMDYuNTA2LjIwNiAxLjIwM2EzIDMgMCAwIDEtLjI4NSAxLjMzcS0uMjcuNTctLjc2Ljk2NWEzLjQgMy40IDAgMCAxLTEuMTcxLjYwMXEtLjY2NS4xOS0xLjQ1Ni4xOWE1LjMgNS4zIDAgMCAxLTEuNDEtLjE3NCA0LjYgNC42IDAgMCAxLTEuMTM5LS40NzUgNCA0IDAgMCAxLS44ODYtLjcxMiA0LjUgNC41IDAgMCAxLS42MDItLjkwMkwxNi4xIDE4LjY3cS4zNjMuNTg1Ljg1NS45NjYuNTA1LjM4IDEuMzMuMzguNjk1IDAgMS4wOTEtLjMwMS40MTItLjMxNi40MTItLjc5MiAwLS41Ny0uNDI4LS44NTQtLjQyNy0uMjg1LTEuMTg3LS42MThsLS41NTQtLjIzN2E4IDggMCAwIDEtMS4wOTItLjU1NCAzLjYgMy42IDAgMCAxLS44MzktLjY5NiAyLjkgMi45IDAgMCAxLS41MzgtLjkwMyAzLjQgMy40IDAgMCAxLS4xOS0xLjE4NyAzIDMgMCAwIDEgLjIyMi0xLjE1NSAyLjkgMi45IDAgMCAxIC42NDktLjkzNHEuNDI4LS4zOTYgMS4wMjktLjYxNy42LS4yMjIgMS4zNDUtLjIyMnptLTguNzk2LjAzMmguMTlsNC45MjIgMTAuODU4aC0yLjMyN2wtLjUwNi0xLjIxOUg3LjMxOGwtLjUwNiAxLjIxOUg0LjY3NXptLjA2MyAzLjk4OGEyMiAyMiAwIDAgMS0uMjA2LjY5N2wtLjIwNS42NDlhNyA3IDAgMCAxLS4yMjIuNTg1bC0uNzc2IDEuODY4aDIuODM0bC0uNzc2LTEuODY4YTE2IDE2IDAgMCAxLS4yMzctLjYzMyAyNCAyNCAwIDAgMS0uNDEyLTEuMjk4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AssemblyscriptLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AssemblyScript, brand colour #007ACC. */
export function AssemblyscriptLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AssemblyScript", style, ...props }: AssemblyscriptLogoProps) {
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

export default AssemblyscriptLogo;
