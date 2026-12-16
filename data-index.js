// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  physicist: { n: "Physicists", count: 626, min: 30, person: 1, f: ["Known for", "Field"] },
  chemist: { n: "Chemists", count: 166, min: 30, person: 1, f: ["Known for", "Field"] },
  biologist: { n: "Biologists", count: 302, min: 28, person: 1, f: ["Known for", "Field"] },
  nobel: { n: "Nobel Prize winners in science", count: 665, min: 20, person: 0, f: ["Field", "Known for"] },
  branch: { n: "Branches of science", count: 163, min: 15, person: 0, f: ["Part of"] },
  theory: { n: "Scientific theories", count: 565, min: 5, person: 0, f: ["Field", "Proposed by"] },
  law: { n: "Laws, equations and constants of science", count: 329, min: 3, person: 0, f: ["Field", "Named after", "Discovered by"] },
  phenomenon: { n: "Natural phenomena", count: 128, min: 10, person: 0, f: ["Studied by"] },
  experiment: { n: "Famous experiments", count: 129, min: 3, person: 0, f: ["Field", "Performed by"] },
  instrument: { n: "Scientific instruments", count: 168, min: 15, person: 0, f: ["Inventor"] },
  constant: { n: "Physical constants", count: 46, min: 8, person: 0, f: ["Named after"] },
  unit: { n: "Units of measurement", count: 49, min: 10, person: 0, f: ["Measures", "System"] }
};
