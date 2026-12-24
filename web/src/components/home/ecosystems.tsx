// Ecosystems (#ecosystems): every group in data/groups.json as a card on a moving rail (SenUI Logo
// Marquee), one rail of Vietnamese groups and one of tech companies, running opposite ways. Under
// them a third rail for Web3: no company owns those, so it is not groups but the best-known of the
// Web3 logos themselves (coins, chains, wallets, exchanges and tools), each opening its own page,
// and the heading opens the whole Web3 category (/tech/category/web3/).
// A card is the parent company, how much is under it and the first few logos, and opens the group's page
// (/group/<id>/, /tech/group/<id>/). A rail stops under the pointer or focus; under reduced motion it
// stands still and scrolls sideways (styles/home.css).
import type { CSSProperties } from "react"
import { ArrowRightIcon } from "lucide-react"
import { LogoMarquee } from "@/components/sen/logo-marquee"
import { LogoArt } from "@/components/site/logo-card"
import { SiteLink } from "@/components/site/site-link"
import { groupHref, groupIds, groups, memberCount, memberOf, parentOf, techGroups, viGroups, type Group } from "@/lib/data"
import { useT } from "@/lib/i18n"
import { techCatHref, techUrl } from "@/lib/tech-file"
import { Sec, SecHead, rv } from "./section"

const SHOWN = 6

function GroupTag({ g }: { g: Group }) {
  const t = useT()
  const parent = parentOf(g), n = memberCount(g)
  // One left over would take the room of its own "+1": show it instead.
  const some = groupIds(g).slice(1, n === SHOWN + 1 ? n + 1 : SHOWN + 1)
  return (
    <SiteLink to={groupHref(g)} className="eco-card" style={{ "--b": parent.accent } as CSSProperties}>
      <span className="eco-top">
        <span className="eco-art eco-parent" aria-hidden="true"><LogoArt entry={parent} /></span>
        <span>
          <b>{parent.name}</b>
          <small>{g.tech ? t(`${n} products and brands`, `${n} sản phẩm và thương hiệu`) : t(`${n} companies and brands`, `${n} công ty và thương hiệu`)}</small>
        </span>
      </span>
      <span className="eco-row" aria-hidden="true">
        {some.map((id) => <span key={id} className="eco-art"><LogoArt entry={memberOf(id)} /></span>)}
        {n > some.length && <span className="eco-more">+{n - some.length}</span>}
      </span>
    </SiteLink>
  )
}

// By id and name: the tech logos themselves load only when the Logos browser needs them (browse.tsx).
const WEB3: [string, string][] = [
  ["bitcoin", "Bitcoin"], ["ethereum", "Ethereum"], ["solana", "Solana"], ["bnb", "BNB"], ["tether", "Tether"], ["usdc", "USDC"], ["xrp", "XRP"],
  ["cardano", "Cardano"], ["dogecoin", "Dogecoin"], ["tron", "TRON"], ["ton", "TON"], ["avalanche", "Avalanche"], ["chainlink", "Chainlink"],
  ["polkadot", "Polkadot"], ["polygon", "Polygon"], ["sui", "Sui"], ["near", "NEAR Protocol"], ["litecoin", "Litecoin"], ["stellar", "Stellar"],
  ["cosmos", "Cosmos Hub"], ["arbitrum", "Arbitrum"], ["uniswap", "Uniswap"], ["aave", "Aave"], ["metamask", "MetaMask"], ["binance", "Binance"],
  ["coinbase", "Coinbase"], ["opensea", "OpenSea"], ["solidity", "Solidity"], ["hardhat", "Hardhat"],
]

const railHead = "px-4 text-[15px] font-semibold tracking-[-0.02em] sm:px-5 lg:px-8 2xl:px-12"
const railLink = "group inline-flex min-h-11 items-center gap-2 outline-none hover:text-gold focus-visible:underline"

function Web3Rail() {
  const t = useT()
  const label = t("Web3 ecosystem", "Hệ sinh thái Web3")
  return (
    <div>
      <h3 className={railHead}>
        <SiteLink to={techCatHref("web3")} className={railLink}>
          {label}<ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </SiteLink>
      </h3>
      <LogoMarquee speed={0.8} gap={10} fade={72} dim={1} label={label} className="min-w-0 py-1">
        {WEB3.map(([id, name]) => (
          <SiteLink key={id} to={`tech/${id}/`} className="hm-tag">
            <span className="grid size-7 flex-none place-items-center rounded-[7px] bg-plate"><img src={techUrl({ id })} alt="" width={18} height={18} loading="lazy" className="size-[18px]" /></span>
            {name}
          </SiteLink>
        ))}
      </LogoMarquee>
    </div>
  )
}

function Rail({ list, label, to, back }: { list: Group[]; label: string; to: string; back?: boolean }) {
  return (
    <div>
      <h3 className={railHead}>
        <SiteLink to={to} className={railLink}>
          {label}<span className="font-mono text-[12px] font-normal tracking-normal text-muted-foreground">{list.length}</span>
          <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </SiteLink>
      </h3>
      <LogoMarquee direction={back ? "right" : "left"} speed={0.8} gap={12} fade={72} dim={1} label={label} className="min-w-0 py-1">
        {list.map((g) => <GroupTag key={g.id} g={g} />)}
      </LogoMarquee>
    </div>
  )
}

export function Ecosystems() {
  const t = useT()
  return (
    <Sec id="ecosystems" aria-labelledby="eco-title">
      <SecHead
        id="eco-title"
        title={t("One group, every logo under it", "Một tập đoàn, mọi logo bên dưới")}
        lead={t("The big Vietnamese groups and banks, and tech companies from Google to xAI, with the companies, brands and products they own. Pick one to see everything under it.", "Các tập đoàn, ngân hàng lớn của Việt Nam và các hãng công nghệ từ Google đến xAI, cùng những công ty, thương hiệu và sản phẩm của họ. Chọn một nhóm để xem mọi thứ bên trong.")}
        action={
          <SiteLink to="groups/" className="group inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-muted-foreground transition-colors hover:text-foreground">
            {t(`All ${groups.length} ecosystems`, `Cả ${groups.length} hệ sinh thái`)}<ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </SiteLink>
        }
      />
      {/* The rails run to the frame's sides, past the section's padding. */}
      <div className="eco-rails rv -mx-4 grid gap-4 overflow-hidden sm:-mx-5 lg:-mx-8 2xl:-mx-12" style={rv(1)}>
        <Rail list={viGroups} label={t("Vietnamese groups", "Tập đoàn Việt Nam")} to="groups/" />
        <Rail list={techGroups} back label={t("Tech companies", "Hãng công nghệ")} to="groups/#tech" />
        <Web3Rail />
      </div>
    </Sec>
  )
}
