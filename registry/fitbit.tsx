// Fitbit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+Rml0Yml0PC90aXRsZT48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDE5MnYxOTJIMHoiLz48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk2IiByPSI4OCIgZmlsbD0iIzAwYjBiOSIvPjxwYXRoIGQ9Ik0xNDYuNDYgMTA4LjExYzYuNjggMCAxMi4wOS01LjQxIDEyLjA5LTEyLjA5cy01LjQxLTEyLjA5LTEyLjA5LTEyLjA5LTEyLjA5IDUuNDEtMTIuMDkgMTIuMDkgNS40MSAxMi4wOSAxMi4wOSAxMi4wOW0tMjcuMTgtMS4zOGM1Ljk0IDAgMTAuNzYtNC44MiAxMC43Ni0xMC43NnMtNC44Mi0xMC43Ni0xMC43Ni0xMC43Ni0xMC43NiA0LjgyLTEwLjc2IDEwLjc2YzAgNS45NSA0LjgyIDEwLjc2IDEwLjc2IDEwLjc2bTAtMjcuMjdjNS45NCAwIDEwLjc2LTQuODIgMTAuNzYtMTAuNzZzLTQuODItMTAuNzYtMTAuNzYtMTAuNzYtMTAuNzYgNC44Mi0xMC43NiAxMC43NiA0LjgyIDEwLjc2IDEwLjc2IDEwLjc2bTAgNTQuNDVjNS45NCAwIDEwLjc2LTQuODIgMTAuNzYtMTAuNzZzLTQuODItMTAuNzYtMTAuNzYtMTAuNzYtMTAuNzYgNC44Mi0xMC43NiAxMC43NmMwIDUuOTUgNC44MiAxMC43NiAxMC43NiAxMC43Nk05Mi4xNCAxMDUuNGM1LjIxIDAgOS40My00LjIyIDkuNDMtOS40MiAwLTUuMjEtNC4yMi05LjQzLTkuNDMtOS40M3MtOS40MyA0LjIyLTkuNDMgOS40M2MuMDEgNS4yIDQuMjMgOS40MiA5LjQzIDkuNDJtMC0yNy4yN2M1LjIxIDAgOS40My00LjIyIDkuNDMtOS40M3MtNC4yMi05LjQzLTkuNDMtOS40My05LjQzIDQuMjItOS40MyA5LjQzIDQuMjMgOS40MyA5LjQzIDkuNDNtMCA1NC41OWM1LjIxIDAgOS40My00LjIyIDkuNDMtOS40M3MtNC4yMi05LjQzLTkuNDMtOS40My05LjQzIDQuMjItOS40MyA5LjQzYy4wMSA1LjIxIDQuMjMgOS40MyA5LjQzIDkuNDNtMCAyNy4yOGM1LjIxIDAgOS40My00LjIyIDkuNDMtOS40MiAwLTUuMjEtNC4yMi05LjQzLTkuNDMtOS40M3MtOS40MyA0LjIyLTkuNDMgOS40M2MuMDEgNS4yIDQuMjMgOS40MiA5LjQzIDkuNDJtMC0xMDkuMTVjNS4yMSAwIDkuNDMtNC4yMiA5LjQzLTkuNDJTOTcuMzUgMzIgOTIuMTQgMzJzLTkuNDMgNC4yMi05LjQzIDkuNDMgNC4yMyA5LjQyIDkuNDMgOS40Mm0tMjcuMTggNTMuMjJjNC40NyAwIDguMDktMy42MiA4LjA5LTguMDlzLTMuNjItOC4wOS04LjA5LTguMDktOC4wOSAzLjYyLTguMDkgOC4wOSAzLjYyIDguMDkgOC4wOSA4LjA5bTAgMjcuMThjNC40NyAwIDguMDktMy42MiA4LjA5LTguMDlzLTMuNjItOC4wOS04LjA5LTguMDktOC4wOSAzLjYyLTguMDkgOC4wOSAzLjYyIDguMDkgOC4wOSA4LjA5bTAtNTQuMzFjNC40NyAwIDguMDktMy42MiA4LjA5LTguMDlzLTMuNjItOC4wOS04LjA5LTguMDktOC4wOSAzLjYyLTguMDkgOC4wOSAzLjYyIDguMDkgOC4wOSA4LjA5bS0yNC44IDI1Ljc1YTYuNzExIDYuNzExIDAgMSAwLTYuNzEtNi43MWMwIDMuNyAzLjAxIDYuNzEgNi43MSA2LjcxIi8+PC9zdmc+Cg==";

export type FitbitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fitbit, brand colour #00B0B9. */
export function FitbitLogo({ size = 48, alt = "Fitbit", style, ...props }: FitbitLogoProps) {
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

export default FitbitLogo;
