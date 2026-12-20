import { resolve } from "node:path";
import { loadSkills, skill } from "@anvia/core";

const skillsDir = resolve(import.meta.dir, "../../../../.skills");

export const tradingSkills = await loadSkills(skill.local(skillsDir));
