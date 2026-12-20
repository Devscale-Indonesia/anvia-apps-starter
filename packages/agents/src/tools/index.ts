import type { AnyTool } from "@anvia/core";
import { tradingSkills } from "../skills";
import { uiToolkit } from "../ui";

export const defaultTools: AnyTool[] = [...uiToolkit.tools, ...tradingSkills.tools];
