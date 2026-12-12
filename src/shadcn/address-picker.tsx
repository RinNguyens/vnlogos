"use client";

// Address picker from vnlogos (https://github.com/RinNguyens/vnlogos): province, then ward, for
// Vietnamese addresses since 1/7/2025 (34 provinces, 3,321 wards, no districts). shadcn's Popover
// and Command draw it; the lists and the search are vnlogos/address's, so "ba dinh" finds
// Phường Ba Đình and "binh duong" finds Hồ Chí Minh, which it is now part of.
//   npx shadcn@latest add RinNguyens/vnlogos/address-picker
import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import * as builtInAddress from "vnlogos/address";
import { NO_WARDS, type Address, type Province, type Ward } from "vnlogos/address";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export type AddressValue = {
  /** Province code, "01". */
  province?: string | null;
  /** Ward code, "00004". */
  ward?: string | null;
};

export type AddressPickerLabels = {
  province: string;
  ward: string;
  provincePlaceholder: string;
  wardPlaceholder: string;
  search: string;
  noResults: string;
};

const LABELS: AddressPickerLabels = {
  province: "Tỉnh, thành phố",
  ward: "Phường, xã",
  provincePlaceholder: "Chọn tỉnh, thành phố",
  wardPlaceholder: "Chọn phường, xã",
  search: "Gõ tên để tìm",
  noResults: "Không tìm thấy",
};

export type AddressPickerProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  /** Codes of the chosen province and ward (controlled). */
  value?: AddressValue;
  defaultValue?: AddressValue;
  onChange?: (
    value: { province: string | null; ward: string | null },
    entries: { province: Province | null; ward: Ward | null },
  ) => void;
  /** Which units to list: the built-in lists, or `createAddress({ provinces, wards })` from vnlogos/address. */
  address?: Address;
  /** Ask for the ward too. Default true. */
  wards?: boolean;
  /** Field labels and messages, Vietnamese by default. */
  labels?: Partial<AddressPickerLabels>;
  disabled?: boolean;
};

type Option = { key: string; label: string };

/** One field: a label and a button that opens the searchable list. */
function AddressField({
  id,
  label,
  placeholder,
  search,
  empty,
  disabled,
  selected,
  find,
  onSelect,
}: {
  id: string;
  label: string;
  placeholder: string;
  search: string;
  empty: string;
  disabled?: boolean;
  selected: Option | null;
  find: (query: string) => Option[];
  onSelect: (key: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const options = open ? find(query) : [];
  const toggle = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Popover open={open} onOpenChange={toggle}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className="w-full justify-between font-normal"
          >
            <span className={cn("truncate", !selected && "text-muted-foreground")}>{selected ? selected.label : placeholder}</span>
            <ChevronsUpDownIcon aria-hidden="true" className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="p-0" style={{ width: "var(--radix-popover-trigger-width)" }}>
          {/* The search is vnlogos/address's (accents optional, best match first), not cmdk's. */}
          <Command shouldFilter={false} label={label} defaultValue={selected?.key}>
            <CommandInput placeholder={search} value={query} onValueChange={setQuery} />
            <CommandList>
              <CommandEmpty>{empty}</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.key}
                    value={option.key}
                    onSelect={() => {
                      if (option.key !== selected?.key) onSelect(option.key);
                      toggle(false);
                    }}
                  >
                    {option.label}
                    <CheckIcon aria-hidden="true" className={cn("ml-auto", option.key === selected?.key ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

/**
 * Province, then ward. `value` is codes: { province: "01", ward: "00004" }; `onChange(value,
 * { province, ward })` also gets the entries. Another province clears the ward; the list opens on the
 * chosen one. `wards={false}` asks for the province only.
 * <AddressPicker onChange={(v) => form.setValue("address", v)} />
 */
export function AddressPicker({
  value,
  defaultValue,
  onChange,
  address = builtInAddress,
  wards = true,
  labels: own,
  disabled = false,
  id,
  className,
  ...props
}: AddressPickerProps) {
  if (wards && !address.hasWards) throw new Error(NO_WARDS);
  const autoId = React.useId();
  const base = id ?? `address-${autoId.replace(/[^\w-]/g, "")}`;
  const labels = { ...LABELS, ...own };
  const [inner, setInner] = React.useState<AddressValue>(() => defaultValue ?? {});
  const current = (value !== undefined ? value : inner) ?? {};
  const province = current.province ? address.province(current.province) : null;
  const found = wards && province && current.ward ? address.ward(current.ward) : null;
  const ward = found && province && found.provinceCode === province.code ? found : null;
  const set = (next: { province: string | null; ward: string | null }) => {
    if (value === undefined) setInner(next);
    onChange?.(next, {
      province: next.province ? address.province(next.province) : null,
      ward: next.ward ? address.ward(next.ward) : null,
    });
  };
  return (
    <div
      role="group"
      aria-label={wards ? `${labels.province}, ${labels.ward}` : labels.province}
      className={cn("grid gap-4", className)}
      {...props}
    >
      <AddressField
        id={`${base}-province`}
        label={labels.province}
        placeholder={labels.provincePlaceholder}
        search={labels.search}
        empty={labels.noResults}
        disabled={disabled}
        selected={province ? { key: province.code, label: province.name } : null}
        find={(q) => address.searchProvinces(q).map((p) => ({ key: p.code, label: p.name }))}
        onSelect={(code) => set({ province: code, ward: null })}
      />
      {wards ? (
        <AddressField
          id={`${base}-ward`}
          label={labels.ward}
          placeholder={labels.wardPlaceholder}
          search={labels.search}
          empty={labels.noResults}
          disabled={disabled || !province}
          selected={ward ? { key: ward.code, label: ward.fullName } : null}
          find={(q) =>
            (province ? (q.trim() ? address.search(q, { province: province.code, limit: 50 }) : address.wards(province.code)) : []).map((w) => ({
              key: w.code,
              label: w.fullName,
            }))
          }
          onSelect={(code) => set({ province: province?.code ?? null, ward: code })}
        />
      ) : null}
    </div>
  );
}
