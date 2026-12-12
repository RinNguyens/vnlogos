<!--
  One field of AddressPicker: a text field with a list of options under it (WAI-ARIA combobox,
  list autocomplete). Focus stays in the field; the arrow keys move aria-activedescendant.
-->
<script>
  import { comboboxKey } from "../address.js";
  import { ACTIVE, FIELD, LIST, OPTION, UNSEEN } from "./picker.js";

  let { id, label, placeholder, disabled = false, selected = null, find, onselect, icon = null, labels } = $props();
  let query = $state(null);
  let open = $state(false);
  let active = $state(-1);
  const results = $derived(disabled ? [] : find(query ?? ""));
  const shown = $derived(open ? results : []);
  const listId = $derived(`${id}-list`);
  const optionId = (i) => `${id}-option-${i}`;

  $effect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView?.({ block: "nearest" });
  });

  function close() {
    open = false;
    active = -1;
  }
  function choose(option) {
    query = null;
    close();
    onselect(option.item);
  }
  function onkeydown(event) {
    const r = comboboxKey(event.key, { open, active, count: results.length, altKey: event.altKey });
    if (!r) return;
    if (r.prevent) event.preventDefault();
    if (r.choose !== undefined) return choose(results[r.choose]);
    if (r.clear) {
      query = null;
      return;
    }
    if (r.open !== undefined) open = r.open;
    if (r.active !== undefined) active = r.active;
  }
  function oninput(event) {
    query = event.currentTarget.value;
    open = true;
    active = query.trim() ? 0 : -1;
  }
  function onblur() {
    if (query !== null && !query.trim() && selected) onselect(null);
    query = null;
    close();
  }
</script>

<div style={FIELD}>
  <label for={id}>{label}</label>
  <input
    {id}
    type="text"
    role="combobox"
    autocomplete="off"
    spellcheck="false"
    {disabled}
    {placeholder}
    aria-autocomplete="list"
    aria-expanded={String(open && shown.length > 0)}
    aria-controls={listId}
    aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
    value={query ?? (selected ? selected.label : "")}
    {oninput}
    onclick={() => (open = true)}
    {onkeydown}
    {onblur}
    style="font:inherit"
  />
  <ul id={listId} role="listbox" aria-label={label} hidden={!shown.length} style={LIST}>
    {#each shown as option, i (option.key)}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_interactive_supports_focus (the keyboard works in the field, through aria-activedescendant) -->
      <li
        id={optionId(i)}
        role="option"
        aria-selected={String(selected?.key === option.key)}
        data-active={i === active ? "" : undefined}
        onmousedown={(event) => event.preventDefault()}
        onmousemove={() => {
          if (i !== active) active = i;
        }}
        onclick={() => choose(option)}
        style={i === active ? ACTIVE : OPTION}
      >
        {#if icon}{@render icon(option.item)}{/if}
        {option.label}
      </li>
    {/each}
  </ul>
  <span role="status" aria-live="polite" style={UNSEEN}>{open ? (shown.length ? labels.results(shown.length) : labels.noResults) : ""}</span>
</div>
