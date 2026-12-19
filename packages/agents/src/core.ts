import {
  Agent,
  type AgentMemory,
  type AgentPrompt,
  type AgentStream,
  type AnyTool,
  type CompletionModel,
  type MemoryScope,
} from "@anvia/core";
import { defaultInstructions } from "./instructions";
import { anthropicModel } from "./models/anthropic";
import { defaultTools } from "./tools";

const MAX_TURNS = 75;

export interface RunAgentOptions {
  prompt: AgentPrompt;
  model?: CompletionModel;
  instructions?: string;
  tools?: readonly AnyTool[];
  memory?: AgentMemory;
  session?: MemoryScope;
  abortSignal?: AbortSignal;
}

export function runAgent(options: RunAgentOptions): AgentStream {
  const agent = new Agent({
    id: "trading-analyzer",
    model: options.model ?? anthropicModel(),
    instructions: options.instructions ?? defaultInstructions,
    tools: options.tools ?? defaultTools,
    memory: options.memory,
  });

  return agent.stream({
    prompt: options.prompt,
    session: options.session,
    maxTurns: MAX_TURNS,
    abortSignal: options.abortSignal,
  });
}
