<script>
  let { caption = "", columns = [], rows = [] } = $props();
  let sortKey = $state("");
  let sortDirection = $state("asc");

  const activeKey = $derived(columns.some(column => column.key === sortKey) ? sortKey : columns[0]?.key);

  function cellText(value) {
    if (value && typeof value === "object") return value.text || "";
    return value == null ? "" : String(value);
  }

  function cellHref(value) {
    return value && typeof value === "object" ? value.href : "";
  }

  function compareValues(a, b) {
    const numericA = Number.parseFloat(String(a).replace(/[^0-9.-]/g, ""));
    const numericB = Number.parseFloat(String(b).replace(/[^0-9.-]/g, ""));
    const bothNumeric = Number.isFinite(numericA) && Number.isFinite(numericB) && /\d/.test(a) && /\d/.test(b);
    if (bothNumeric) return numericA - numericB;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
  }

  function sortBy(key) {
    if (activeKey === key) {
      sortDirection = sortDirection === "asc" ? "desc" : "asc";
      return;
    }
    sortKey = key;
    sortDirection = "asc";
  }

  function sortButtonLabel(column) {
    if (activeKey !== column.key) return `Sort by ${column.label}`;
    return `Sort by ${column.label}, currently ${sortDirection === "asc" ? "ascending" : "descending"}`;
  }

  const sortedRows = $derived([...rows].sort((a, b) => {
    const comparison = compareValues(cellText(a[activeKey]), cellText(b[activeKey]));
    return sortDirection === "asc" ? comparison : -comparison;
  }));

  function ariaSort(key) {
    if (activeKey !== key) return "none";
    return sortDirection === "asc" ? "ascending" : "descending";
  }
</script>

<div class="sortable-table-wrap">
  <div class="table-sort">
    <label>Sort by
      <select value={activeKey} onchange={(event) => sortBy(event.currentTarget.value)}>
        {#each columns as column}<option value={column.key}>{column.label}</option>{/each}
      </select>
    </label>
    <button type="button" onclick={() => sortBy(activeKey)} aria-label={sortDirection === "asc" ? "Sort descending" : "Sort ascending"}>
      {sortDirection === "asc" ? "↑" : "↓"}
    </button>
  </div>
  <div class="sortable-table-scroll">
    <table class="sortable-table">
      {#if caption}<caption>{caption}</caption>{/if}
      <thead>
        <tr>
          {#each columns as column}
            <th aria-sort={ariaSort(column.key)}>
              <button type="button" aria-label={sortButtonLabel(column)} onclick={() => sortBy(column.key)}>
                <span>{column.label}</span>
                <span
                  class={`sort-indicator ${activeKey === column.key ? "sort-indicator--active" : ""} ${activeKey === column.key && sortDirection === "desc" ? "sort-indicator--desc" : ""}`}
                  aria-hidden="true"
                ></span>
              </button>
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each sortedRows as row}
          <tr>
            {#each columns as column}
              <td data-label={column.label}>
                {#if cellHref(row[column.key])}
                  <a href={cellHref(row[column.key])} title={`View ${cellText(row[column.key])}`}>{cellText(row[column.key])}</a>
                {:else}
                  {cellText(row[column.key])}
                {/if}
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
  .table-sort { display: none; }
  @container (max-width: 720px) {
    .table-sort { display: flex; align-items: end; gap: 12px; padding: 14px; }
    .table-sort label { display: grid; flex: 1; min-width: 0; gap: 6px; font-size: 13px; }
    .table-sort button { border: 1px solid #446175; background: #173543; color: #b7ffe8; width: 48px; height: 48px; border-radius: 7px; }
    .sortable-table thead { display: none; }
  }
</style>
