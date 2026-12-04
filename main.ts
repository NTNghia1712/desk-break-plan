// Entry for make.fun "Seven-Day Desk-Break Plan": writes one seven-day desk-break plan to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PLAN = `7-Day Desk-Break Plan (5 min a day, seated or standing, no equipment)
Day 1, 10:30 Neck: chin tuck 5x, hold 5s; ear toward shoulder 20s each side; 20-20-20 eye rest (look 20 ft away for 20s) x3.
Day 2, 11:00 Shoulders: 10 slow shoulder rolls back; squeeze shoulder blades 10x, hold 3s; box breathing 4-4-4-4 x4.
Day 3, 14:00 Back: seated twist, hands on chair back, 20s each side; seated cat-cow 8x; palm over closed eyes 30s.
Day 4, 15:00 Wrists: prayer stretch 20s; reverse prayer 20s; open and close fists 10x; 20-20-20 x3.
Day 5, 10:30 Posture: stand with back to a wall, 5 slow wall slides; chin tuck 5x5s; breathe in 4s, out 6s, x5.
Day 6, 14:00 Legs: stand, 15 calf raises holding the desk; standing quad stretch holding the desk 20s each side; look out a window 1 min.
Day 7, 15:00 Full reset: 10 shoulder rolls; seated twist 20s each side; chin tuck 5x; 4-7-8 breaths x4.
Move gently and never into pain; stop if anything hurts.`;

// The gate takes 1 to 1000 characters of UTF-8 text, not only white space.
if (PLAN.trim().length === 0 || [...PLAN].length > 1000) {
  throw new Error("plan breaks the gate: " + [...PLAN].length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
