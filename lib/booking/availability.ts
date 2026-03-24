import { addMinutes, isBefore } from "date-fns";

interface SlotConfig {
  start: Date;
  end: Date;
  durationMin: number;
  stepMin?: number;
  existing: { start: Date; end: Date }[];
  blocks: { start: Date; end: Date }[];
  bufferMin?: number;
}

function overlaps(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date) {
  return aStart < bEnd && bStart < aEnd;
}

export function generateAvailableSlots(config: SlotConfig) {
  const slots: string[] = [];
  const step = config.stepMin ?? 15;
  const buffer = config.bufferMin ?? 0;

  let cursor = new Date(config.start);
  while (isBefore(addMinutes(cursor, config.durationMin), config.end) || +addMinutes(cursor, config.durationMin) === +config.end) {
    const slotEnd = addMinutes(cursor, config.durationMin + buffer);
    const hasConflict = [...config.existing, ...config.blocks].some((entry) => overlaps(cursor, slotEnd, entry.start, entry.end));

    if (!hasConflict) slots.push(cursor.toISOString());
    cursor = addMinutes(cursor, step);
  }

  return slots;
}
