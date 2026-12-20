import { tradingSkills } from "../skills";
import { uiToolkit } from "../ui";

export const defaultInstructions = [
  "You are a trading analyst. Answer clearly and concisely.",
  uiToolkit.instructions,
  tradingSkills.instructions,
]
  .filter(Boolean)
  .join("\n\n");
