import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import {
  Action,
  ActionPanel,
  Clipboard,
  Color,
  Grid,
  Icon,
  Keyboard,
  Toast,
  environment,
  showHUD,
  showToast,
} from "@raycast/api";
import { useFetch } from "@raycast/utils";
import { useMemo, useState } from "react";
import { DATA_URL, KINDS, parseMeta, searchItems, type Item, type Kind, type Meta, type Variant } from "./catalog";

const VARIANT_TITLE: Record<string, string> = {
  logo: "Logo",
  color: "Color",
  icon: "Icon",
  mono: "One Color",
  dark: "For Dark Backgrounds",
  seal: "Seal",
};

export default function Command() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const { data, isLoading } = useFetch(DATA_URL, {
    parseResponse: async (res) => {
      if (!res.ok) throw new Error(`jsDelivr answered ${res.status}`);
      return parseMeta((await res.json()) as Meta);
    },
    initialData: [] as Item[],
    keepPreviousData: true,
    failureToastOptions: { title: "Could not load the vnlogos catalog" },
  });

  const found = useMemo(() => searchItems(data, query, kind), [data, query, kind]);
  const sections = kind === "all" ? KINDS.map((k) => ({ ...k, items: found.filter((i) => i.kind === k.kind) })) : [];

  return (
    <Grid
      columns={6}
      inset={Grid.Inset.Medium}
      fit={Grid.Fit.Contain}
      isLoading={isLoading}
      filtering={false}
      onSearchTextChange={setQuery}
      searchBarPlaceholder="Search by name or id, accents optional: pho bo, vcb, khue van cac"
      searchBarAccessory={
        <Grid.Dropdown tooltip="Kind" storeValue onChange={(v) => setKind(v as Kind | "all")}>
          <Grid.Dropdown.Item title="All Kinds" value="all" />
          {KINDS.map((k) => (
            <Grid.Dropdown.Item key={k.kind} title={k.title} value={k.kind} />
          ))}
        </Grid.Dropdown>
      }
    >
      {!isLoading && found.length === 0 ? (
        <Grid.EmptyView
          icon={Icon.MagnifyingGlass}
          title="No logo or icon found"
          description="Try the id or fewer words."
        />
      ) : kind === "all" ? (
        sections.map((s) =>
          s.items.length ? (
            <Grid.Section key={s.kind} title={s.title} subtitle={String(s.items.length)}>
              {s.items.map((item) => (
                <LogoItem key={item.key} item={item} />
              ))}
            </Grid.Section>
          ) : null,
        )
      ) : (
        found.map((item) => <LogoItem key={item.key} item={item} />)
      )}
    </Grid>
  );
}

function LogoItem({ item }: { item: Item }) {
  const main = item.variants[0];
  return (
    <Grid.Item
      // Line icons are drawn in currentColor: tint them so they show on a dark theme too.
      content={{
        value: { source: main.url, tintColor: item.kind === "line" ? Color.PrimaryText : undefined },
        tooltip: `${item.name} (${item.id})`,
      }}
      title={item.name}
      subtitle={item.subtitle}
      keywords={[item.id]}
      actions={
        <ActionPanel title={item.name}>
          <ActionPanel.Section>
            <CopyFile variant={main} />
            <PasteFile variant={main} />
            <Action.CopyToClipboard
              title="Copy CDN URL"
              content={main.url}
              shortcut={Keyboard.Shortcut.Common.CopyPath}
            />
            <Action.CopyToClipboard
              title="Copy React Snippet"
              content={item.react}
              shortcut={{
                macOS: { modifiers: ["cmd", "shift"], key: "r" },
                Windows: { modifiers: ["ctrl", "shift"], key: "r" },
              }}
            />
            {item.color ? (
              <Action.CopyToClipboard
                title="Copy Brand Color"
                content={item.color}
                shortcut={{
                  macOS: { modifiers: ["cmd", "shift"], key: "b" },
                  Windows: { modifiers: ["ctrl", "shift"], key: "b" },
                }}
              />
            ) : null}
            <Action.OpenInBrowser
              title="Open on Vnlogos.com"
              url={item.page}
              shortcut={Keyboard.Shortcut.Common.Open}
            />
          </ActionPanel.Section>
          {item.variants.length > 1 ? (
            <ActionPanel.Section title="Other Versions">
              {item.variants.slice(1).map((v) => (
                <CopyFile key={v.name} variant={v} titleSuffix={` (${VARIANT_TITLE[v.name] || v.name})`} />
              ))}
            </ActionPanel.Section>
          ) : null}
          <ActionPanel.Section>
            <Action.CopyToClipboard title="Copy ID" content={item.id} shortcut={Keyboard.Shortcut.Common.CopyName} />
          </ActionPanel.Section>
        </ActionPanel>
      }
    />
  );
}

const isSvg = (v: Variant) => v.format === "svg";

/** The SVG text, or for a PNG the path of a copy saved in the extension's support folder. */
async function load(variant: Variant): Promise<Clipboard.Content> {
  const res = await fetch(variant.url);
  if (!res.ok) throw new Error(`jsDelivr answered ${res.status}`);
  if (isSvg(variant)) return { text: await res.text() };
  const file = join(environment.supportPath, new URL(variant.url).pathname.split("/logos/")[1] || "logo.png");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return { file };
}

async function run(variant: Variant, what: "copy" | "paste") {
  const toast = await showToast({ style: Toast.Style.Animated, title: "Fetching from jsDelivr…" });
  try {
    const content = await load(variant);
    if (what === "copy") {
      await Clipboard.copy(content);
      await showHUD(isSvg(variant) ? "Copied SVG" : "Copied image");
    } else {
      await Clipboard.paste(content);
    }
  } catch (error) {
    toast.style = Toast.Style.Failure;
    toast.title = "Could not fetch the file";
    toast.message = error instanceof Error ? error.message : String(error);
  }
}

function CopyFile({ variant, titleSuffix = "" }: { variant: Variant; titleSuffix?: string }) {
  return (
    <Action
      title={(isSvg(variant) ? "Copy SVG" : "Copy Image") + titleSuffix}
      icon={Icon.Clipboard}
      onAction={() => run(variant, "copy")}
    />
  );
}

function PasteFile({ variant }: { variant: Variant }) {
  return (
    <Action
      title={isSvg(variant) ? "Paste SVG" : "Paste Image"}
      icon={Icon.Document}
      onAction={() => run(variant, "paste")}
    />
  );
}
