// OpenStack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MSI+PHBhdGggZmlsbD0iI2RhMWEzMiIgZD0iTTU3LjgyIDE3MC43MjN2OS4xNTZjMCA3LjEwNCA1Ljc1NiAxMi44NiAxMi44NiAxMi44NmgxMTQuNjVjNy4xMDQgMCAxMi44Ni01Ljc1NiAxMi44Ni0xMi44NnYtOS4xNTZIMjU2djU2LjA1MWMwIDEzLjA4Mi0xMC43MDMgMjMuNzg1LTIzLjc4NSAyMy43ODVIMjMuNzg1QzEwLjcwMyAyNTAuNTU5IDAgMjM5Ljg1NiAwIDIyNi43NzR2LTU2LjA1MXptLS4wMS03NC4zNTN2NTcuODA5SDB2LTU3Ljgxem0xOTguMTkgMHY1Ny44MDloLTU3Ljgxdi01Ny44MXpNMjMyLjIxNSAwQzI0NS4yOTcgMCAyNTYgMTAuNzAzIDI1NiAyMy43OTV2NTYuMDQxaC01Ny44MVY3MC42OGMwLTcuMTA0LTUuNzU2LTEyLjg2LTEyLjg2LTEyLjg2SDcwLjY3Yy03LjEwNCAwLTEyLjg2IDUuNzU2LTEyLjg2IDEyLjg2djkuMTU2SDBWMjMuNzg1QzAgMTAuNzAzIDEwLjcwMyAwIDIzLjc4NSAwWiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNTc1IDkuMjloNS40MTh2NS40MmgtNS40MTh6TTAgOS4yOWg1LjQxOXY1LjQySDB6bTE4LjU3NSA3LjgyN2ExLjIwNyAxLjIwNyAwIDAgMS0xLjIwNiAxLjIwNkg2LjYyM2ExLjIwNyAxLjIwNyAwIDAgMS0xLjIwNS0xLjIwNnYtLjg1OEgwdjUuMjUyYTIuMjM2IDIuMjM2IDAgMCAwIDIuMjI5IDIuMjNoMTkuNTNBMi4yMzcgMi4yMzcgMCAwIDAgMjQgMjEuNTEyVjE2LjI2aC01LjQyNXpNMjEuNzYzLjI1OEgyLjIzM2EyLjIzNiAyLjIzNiAwIDAgMC0yLjIzIDIuMjNWNy43NGg1LjQxOXYtLjg1OGExLjIwNiAxLjIwNiAwIDAgMSAxLjIwNS0xLjIwNmgxMC43NDZhMS4yMDYgMS4yMDYgMCAwIDEgMS4yMDUgMS4yMDZ2Ljg1OEgyNFYyLjQ4N0EyLjIzNyAyLjIzNyAwIDAgMCAyMS43NjMuMjU4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OpenstackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenStack, brand colour #ED1944. */
export function OpenstackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenStack", style, ...props }: OpenstackLogoProps) {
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

export default OpenstackLogo;
