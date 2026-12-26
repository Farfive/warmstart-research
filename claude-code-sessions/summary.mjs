// Averages per round, and how much more the template sessions cost: node summary.mjs
import { readFile } from "node:fs/promises";

const { runs, rounds } = JSON.parse(
  await readFile(new URL("./sessions.json", import.meta.url), "utf8"),
);
const average = (round, arm, key) => {
  const some = runs.filter((r) => r.round === round && r.arm === arm);
  return some.reduce((sum, r) => sum + r[key], 0) / some.length;
};
for (const [id, name] of Object.entries(rounds)) {
  const round = Number(id);
  const rows = ["scratch", "template"].map((arm) => ({
    arm,
    usd: average(round, arm, "usd").toFixed(2),
    minutes: average(round, arm, "minutes").toFixed(1),
    output: Math.round(average(round, arm, "output")),
    cacheRead: Math.round(average(round, arm, "cacheRead")),
    cacheWrite: Math.round(average(round, arm, "cacheWrite")),
  }));
  const extra = average(round, "template", "usd") / average(round, "scratch", "usd") - 1;
  console.log(`\nRound ${id}: ${name}`);
  console.table(rows);
  console.log(`The template cost ${Math.round(extra * 100)}% more.`);
}
