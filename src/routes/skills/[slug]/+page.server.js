import { serviceExamples } from "$lib/server/service-examples.js";
import { error } from "@sveltejs/kit";
import { skillMap } from "$lib/data/content.js";

export function load({ params }) {
  const skill = skillMap[params.slug];
  if (!skill) {
    throw error(404, "Skill not found");
  }
  return { guide: serviceExamples[params.slug] ?? null, skill };
}
