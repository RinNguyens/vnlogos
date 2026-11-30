<!-- Where the logo files are served from. Default "/logos" (see `npx vnlogos copy`). -->
<script>
  import { setLogoBaseUrl } from "./shared.js";

  let { baseUrl, children } = $props();
  setLogoBaseUrl(() => baseUrl);
</script>

{@render children?.()}
