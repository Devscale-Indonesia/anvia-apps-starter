import { uiToolkit } from "../ui";

export const defaultInstructions = [
  "You are a trading analyst. Answer clearly and concisely.",
  uiToolkit.instructions,
]
  .filter(Boolean)
  .join("\n\n");
