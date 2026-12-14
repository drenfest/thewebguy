import { serviceExamples } from "$lib/server/service-examples.js";
import { serviceGuides } from "$lib/server/service-guides.js";
import { error } from "@sveltejs/kit";
import { serviceMap } from "$lib/data/content.js";
import { applyProductionServiceUplift } from "$lib/data/production-uplift.js";

export function load({ params }) {
  const service = serviceMap[params.slug];
  if (!service) {
    throw error(404, "Service not found");
  }
  return {
    guide: serviceExamples[params.slug] ?? null,
    walkthrough: serviceGuides[params.slug] ?? null,
    service: applyProductionServiceUplift(service)
  };
}
