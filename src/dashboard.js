async function loadAggregate() {
  const response = await fetch("data/synthetic_aggregate.json");
  return response.json();
}

function render(data) {
  document.querySelector("#record-count").textContent = data.record_count;
  document.querySelector("#threshold").textContent = data.min_public_cohort;
  document.querySelector("#freshness").textContent = data.status;

  const chart = document.querySelector("#chart");
  chart.replaceChildren();

  for (const dimension of data.dimensions) {
    const row = document.createElement("div");
    row.className = "bar-row";

    const meta = document.createElement("div");
    meta.className = "bar-meta";

    const label = document.createElement("strong");
    label.textContent = dimension.name.replaceAll("_", " ");

    const value = document.createElement("span");
    const suppressed = dimension.count < data.min_public_cohort;
    value.textContent = suppressed ? "Suppressed" : `${dimension.count} records`;
    if (suppressed) value.className = "suppressed";

    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = suppressed ? "0%" : `${(dimension.count / data.record_count) * 100}%`;
    track.append(fill);

    meta.append(label, value);
    row.append(meta, track);
    chart.append(row);
  }
}

loadAggregate().then(render);
