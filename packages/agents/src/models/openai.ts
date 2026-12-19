import { openai } from "@anvia/openai";

export const openaiModel = (modelId: string) => openai(modelId);
