// Order is the order of the selection pipeline. Keep in sync with server/src/constants.js.
export const STAGES = [
  { value: 'applied', label: 'Applied' },
  { value: 'oa', label: 'OA' },
  { value: 'tr1', label: 'TR1' },
  { value: 'tr2', label: 'TR2' },
  { value: 'tr3', label: 'TR3' },
  { value: 'hr', label: 'HR Round' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

// Stages shown on the progress rail. Rejected is a dead end, so it has no place on the rail.
export const RAIL_STAGES = STAGES.filter((s) => s.value !== 'rejected');

export const MODES = [
  { value: 'off_campus', label: 'Off campus' },
  { value: 'on_campus', label: 'On campus' },
];

export const stageLabel = (value) => STAGES.find((s) => s.value === value)?.label ?? value;
export const modeLabel = (value) => MODES.find((m) => m.value === value)?.label ?? value;
