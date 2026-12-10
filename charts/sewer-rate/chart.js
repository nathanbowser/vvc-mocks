// Sewer rate chart: horizontal bars, one series, one per rate period.
//
// Usage:  VVC.sewerRateChart(element, VVC_DATA.sewerRate)
// Needs:  d3 v7 loaded first, and charts/lib/chart.css.
//
// Each page styles the chart through CSS custom properties on the element,
// so one chart serves five designs (and later, Squarespace custom CSS):
//   --chart-ink  --chart-muted  --chart-bar  --chart-grid  --chart-surface
//   --chart-bar-height (unitless px, default 24)
(function () {
  const money = d3.format("$,.2f");

  // Bar with a 4px rounded data-end and a square baseline end.
  function barPath(x0, y, w, h, r) {
    r = Math.max(0, Math.min(r, w, h / 2));
    return `M${x0},${y}H${x0 + w - r}Q${x0 + w},${y} ${x0 + w},${y + r}` +
      `V${y + h - r}Q${x0 + w},${y + h} ${x0 + w - r},${y + h}H${x0}Z`;
  }

  function cssVar(el, name, fallback) {
    const v = getComputedStyle(el).getPropertyValue(name).trim();
    return v || fallback;
  }

  let uid = 0;

  function sewerRateChart(el, data) {
    const id = `vvc-chart-${++uid}`;
    const root = d3.select(el).classed("vvc-chart", true);
    root.selectAll("*").remove();

    root.append("p").attr("class", "vvc-chart__title").attr("id", `${id}-title`).text(data.title);
    const plot = root.append("div").attr("class", "vvc-chart__plot");
    const svg = plot.append("svg").attr("role", "img").attr("aria-labelledby", `${id}-title`);
    const tip = plot.append("div").attr("class", "vvc-chart__tip").attr("aria-hidden", "true");

    // Footnotes for pending rows, then sources and the verification status.
    const pending = data.rows.filter((d) => d.status === "pending");
    pending.forEach((d) => root.append("p").attr("class", "vvc-chart__note").text(`* ${d.note}`));
    const src = root.append("p").attr("class", "vvc-chart__source");
    src.append("span").text("Sources: ");
    data.sources.forEach((s, i) => {
      if (i) src.append("span").text(" · ");
      src.append("a").attr("href", s.url).attr("target", "_blank").attr("rel", "noopener").text(s.label);
    });
    root.append("p").attr("class", "vvc-chart__status").text(data.verification);

    // Table view: same numbers, for screen readers and anyone who wants them plain.
    const details = root.append("details").attr("class", "vvc-chart__table");
    details.append("summary").text("Show as a table");
    const table = details.append("table");
    table.append("thead").append("tr").selectAll("th").data(["Period", "Monthly rate"])
      .join("th").attr("scope", "col").text((d) => d);
    table.append("tbody").selectAll("tr").data(data.rows).join("tr")
      .call((tr) => tr.append("th").attr("scope", "row").text((d) => d.label))
      .call((tr) => tr.append("td").text((d) => money(d.value) + (d.status === "pending" ? " *" : "")));

    function draw() {
      const width = el.clientWidth;
      if (!width) return;
      const ink = cssVar(el, "--chart-ink", "#1f2328");
      const muted = cssVar(el, "--chart-muted", "#5b6470");
      const bar = cssVar(el, "--chart-bar", "#2b5d8a");
      const grid = cssVar(el, "--chart-grid", "#e3e5e8");
      const barH = +cssVar(el, "--chart-bar-height", "24");

      svg.selectAll("*").remove();

      // Measure the longest label in the page's own font, so any typeface fits.
      const probe = svg.append("g").attr("font-size", 14);
      const longest = d3.max(data.rows, (d) => probe.append("text").text(d.label).node().getComputedTextLength());
      probe.remove();

      // Narrow screens put each label above its bar instead of beside it.
      const narrow = width < 460;
      const labelW = narrow ? 0 : Math.ceil(longest) + 16;
      const labelH = narrow ? 20 : 0;
      const rowGap = narrow ? 18 : 16;
      const valueRoom = 150; // space right of the longest bar for "$98.50 +61%"
      const rowH = labelH + barH + rowGap;
      const axisH = 24;
      const height = data.rows.length * rowH + axisH;

      const x = d3.scaleLinear()
        .domain([0, d3.max(data.rows, (d) => d.value)]).nice()
        .range([labelW, Math.max(labelW + 80, width - valueRoom)]);

      svg.attr("width", width).attr("height", height).attr("viewBox", `0 0 ${width} ${height}`);

      const defs = svg.append("defs");
      defs.append("pattern").attr("id", `${id}-hatch`).attr("patternUnits", "userSpaceOnUse")
        .attr("width", 6).attr("height", 6).attr("patternTransform", "rotate(45)")
        .append("rect").attr("width", 2).attr("height", 6).attr("fill", bar);

      // Recessive hairline grid with a few ticks.
      const ticks = x.ticks(width < 360 ? 2 : 4);
      const axisY = data.rows.length * rowH;
      const g = svg.append("g").attr("class", "vvc-chart__grid");
      g.selectAll("line").data(ticks).join("line")
        .attr("x1", (d) => x(d)).attr("x2", (d) => x(d))
        .attr("y1", 0).attr("y2", axisY - rowGap / 2)
        .attr("stroke", grid).attr("stroke-width", 1).attr("shape-rendering", "crispEdges");
      g.selectAll("text").data(ticks).join("text")
        .attr("x", (d) => x(d)).attr("y", axisY + 10)
        .attr("text-anchor", "middle").attr("fill", muted).attr("font-size", 12)
        .text((d) => d3.format("$,")(d));

      const rows = svg.append("g").attr("class", "vvc-chart__bars").selectAll("g").data(data.rows).join("g")
        .attr("transform", (d, i) => `translate(0,${i * rowH})`)
        .attr("tabindex", 0)
        .attr("aria-label", (d) => `${d.label}: ${money(d.value)} per month${d.status === "pending" ? ", not yet confirmed" : ""}`);

      // Generous invisible hit target, bigger than the bar.
      rows.append("rect").attr("x", 0).attr("y", 0).attr("width", width).attr("height", labelH + barH + 8)
        .attr("fill", "transparent");

      rows.append("text")
        .attr("x", narrow ? x(0) : labelW - 10)
        .attr("y", narrow ? 13 : barH / 2)
        .attr("dy", narrow ? 0 : "0.35em")
        .attr("text-anchor", narrow ? "start" : "end")
        .attr("fill", ink).attr("font-size", 14)
        .text((d) => d.label);

      rows.append("path")
        .attr("class", (d) => `vvc-chart__bar vvc-chart__bar--${d.status}`)
        .attr("d", (d) => barPath(x(0), labelH, x(d.value) - x(0), barH, 4))
        .attr("fill", (d) => (d.status === "pending" ? `url(#${id}-hatch)` : bar))
        .attr("stroke", (d) => (d.status === "pending" ? bar : "none"))
        .attr("stroke-width", 1.5)
        .attr("stroke-dasharray", (d) => (d.status === "pending" ? "4 3" : null));

      // Direct value labels: only three bars, and the values are the point.
      const first = data.rows[0].value;
      const val = rows.append("text")
        .attr("x", (d) => x(d.value) + 8)
        .attr("y", labelH + barH / 2).attr("dy", "0.35em")
        .attr("fill", ink).attr("font-size", 15).attr("font-weight", 700);
      val.append("tspan").text((d) => money(d.value) + (d.status === "pending" ? "*" : ""));
      val.append("tspan").attr("fill", muted).attr("font-weight", 400).attr("dx", 6)
        .text((d, i) => {
          if (d.status === "pending") return "not confirmed";
          if (i === 0) return "";
          return `+${Math.round((d.value / first - 1) * 100)}%`;
        });

      // Hover and keyboard focus tooltip.
      function show(event, d) {
        const i = data.rows.indexOf(d);
        tip.html("")
          .call((t) => t.append("strong").text(d.label))
          .call((t) => t.append("span").text(`${money(d.value)} per month`))
          .call((t) => { if (d.note) t.append("span").attr("class", "vvc-chart__tip-note").text(d.note); });
        tip.style("left", `${Math.min(x(d.value), width - 220)}px`)
          .style("top", `${i * rowH + labelH + barH + 6}px`)
          .classed("is-visible", true);
      }
      const hide = () => tip.classed("is-visible", false);
      rows.on("mouseenter focus", show).on("mouseleave blur", hide);
    }

    draw();
    new ResizeObserver(draw).observe(el);
    // Redraw once web fonts arrive so label widths are right.
    if (document.fonts) document.fonts.ready.then(draw);
  }

  window.VVC = window.VVC || {};
  window.VVC.sewerRateChart = sewerRateChart;
})();
