// Victor residential sewer rate, per month.
//
// These are VVC's published figures, NOT yet verified against city records.
// Plain script (not JSON + fetch) so mockups open straight from disk with no server.
//
// status: "reported" = figure stated on VVC's site and press release
//         "pending"  = derived or unconfirmed; drawn hatched and footnoted
window.VVC_DATA = window.VVC_DATA || {};
window.VVC_DATA.sewerRate = {
  title: "Victor residential sewer rate, per month",
  rows: [
    { label: "Before Oct 2024", value: 61.04, status: "reported" },
    { label: "From Oct 1, 2024", value: 98.5, status: "reported" },
    {
      label: "After 2026 cut",
      value: 63.01,
      status: "pending",
      // $98.50 minus the $35.49 cut in VVC's press release. Our arithmetic, not a city figure.
      note: "VVC reports a $35.49/month cut. New rate ($98.50 − $35.49) and effective date not yet confirmed.",
    },
  ],
  verification: "VVC figures, not yet checked against city records",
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
