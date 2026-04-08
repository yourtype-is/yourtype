import { Direction } from "./questions";

export function calculateType(answers: Record<number, Direction>): string {
  const scores: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  Object.values(answers).forEach((direction) => {
    scores[direction]++;
  });

  const e_or_i = scores["E"] >= scores["I"] ? "E" : "I";
  const s_or_n = scores["S"] >= scores["N"] ? "S" : "N";
  const t_or_f = scores["T"] >= scores["F"] ? "T" : "F";
  const j_or_p = scores["J"] >= scores["P"] ? "J" : "P";

  return `${e_or_i}${s_or_n}${t_or_f}${j_or_p}`;
}
