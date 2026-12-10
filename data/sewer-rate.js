// Victor residential sewer rate, per month.
//
// Rule: every number and quote here must appear in a source, word for word.
// Nothing computed. Sources: VVC sewer rates page and VVC press release.
// Not yet checked against city records.
//
// Plain script (not JSON + fetch) so mockups open straight from disk with no server.
window.VVC_DATA = window.VVC_DATA || {};
window.VVC_DATA.sewerRate = {
  title: "Victor residential sewer rate, per month",
  rows: [
    { label: "Before Oct 1, 2024", value: 61.04 },
    // "+61%" is the press release's own figure. (VVC's sewer page says 60%.)
    { label: "From Oct 1, 2024", value: 98.5, change: "+61%" },
  ],
  // No new rate has been published, so the cut is stated, not drawn.
  notes: [
    "The City announced it will reduce monthly sewer fees by $35.49 per residential household (or ERU) per month.",
  ],
  sources: [
    {
      label: "City of Victor budget and audits",
      url: "https://victoridaho.gov/departments/city-treasurer-finance/budget",
    },
    {
      label: "VVC press release on the rate cut",
      url: "https://www.victorvalleycollective.org/s/VVC-Press-Release-on-Sewer-Fee-Decrease.pdf",
    },
  ],
};
