import { anthropic } from "@anvia/anthropic";

export const DEFAULT_ANTHROPIC_MODEL = "claude-sonnet-5-5";

export const anthropicModel = (modelId = DEFAULT_ANTHROPIC_MODEL) => anthropic(modelId);
