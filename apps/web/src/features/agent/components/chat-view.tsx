import { useEffect, useRef } from "react";
import type { ClientTransport } from "@anvia/client";
import type { Message } from "@anvia/core";
import { defineComposeUITool, showChart, showTable } from "@anvia/core/ui";
import {
  ChatProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  UIChart,
  UITable,
  initialMessagesFromMemory,
  useChat,
  useGenerativeUI,
} from "@anvia/react";
import { useQueryClient } from "@tanstack/react-query";
import { Sidebar } from "./sidebar";

const MAX_TITLE_LENGTH = 60;

const composeUI = defineComposeUITool({ components: [showChart, showTable] });
const uiTools = [showChart, showTable] as const;

const markdown =
  "prose prose-invert max-w-none text-[15px] leading-6 prose-code:before:content-none prose-code:after:content-none [&_:first-child]:mt-0 [&_:last-child]:mb-0";

type ChatViewProps = {
  messages: Message[];
  transport: ClientTransport;
};

function ChatThread() {
  const { renderToolUI } = useGenerativeUI({
    tools: uiTools,
    renderers: {
      show_chart: (state) =>
        state.status === "ready" || state.status === "complete" ? (
          <div className="my-3 rounded-2xl border border-[#3d3d3a] bg-[#1f1e1d] p-4">
            <UIChart {...state.input} />
          </div>
        ) : null,
      show_table: (state) =>
        state.status === "ready" || state.status === "complete" ? (
          <div className="my-3 rounded-2xl border border-[#3d3d3a] bg-[#1f1e1d] p-4">
            <UITable {...state.input} />
          </div>
        ) : null,
    },
    compose: {
      declaration: composeUI,
      components: uiTools,
      renderers: {
        show_chart: (props) => (
          <div className="rounded-2xl border border-[#3d3d3a] bg-[#1f1e1d] p-4">
            <UIChart {...props} />
          </div>
        ),
        show_table: (props) => (
          <div className="rounded-2xl border border-[#3d3d3a] bg-[#1f1e1d] p-4">
            <UITable {...props} />
          </div>
        ),
      },
    },
  });

  return (
    <ThreadPrimitive.Messages className="space-y-8">
      <MessagePrimitive.Root className="group data-[role=user]:flex data-[role=user]:justify-end">
        <MessagePrimitive.Content
          className={`${markdown} group-data-[role=user]:w-fit group-data-[role=user]:max-w-[85%] group-data-[role=user]:rounded-2xl group-data-[role=user]:bg-[#141413] group-data-[role=user]:px-4 group-data-[role=user]:py-2.5`}
        >
          <MessagePrimitive.Markdown />
          <MessagePrimitive.Parts filter={(part) => part.type === "tool"}>
            <MessagePrimitive.Tool>{renderToolUI}</MessagePrimitive.Tool>
          </MessagePrimitive.Parts>
        </MessagePrimitive.Content>
      </MessagePrimitive.Root>
    </ThreadPrimitive.Messages>
  );
}

function getFirstUserMessageTitle(
  messages: readonly { role: string; parts: readonly { type: string; text?: string }[] }[],
) {
  const firstUserMessage = messages.find((message) => message.role === "user");

  if (!firstUserMessage) {
    return undefined;
  }

  const text = firstUserMessage.parts
    .filter((part) => part.type === "text" && typeof part.text === "string")
    .map((part) => part.text ?? "")
    .join(" ")
    .trim();

  return text ? text.slice(0, MAX_TITLE_LENGTH) : undefined;
}

export function ChatView({ messages, transport }: ChatViewProps) {
  const queryClient = useQueryClient();
  const chat = useChat({ transport, initialMessages: initialMessagesFromMemory(messages) });
  const composerRef = useRef<HTMLDivElement>(null);
  const prevStatusRef = useRef(chat.status);
  const isNewChatRef = useRef(messages.length === 0);

  useEffect(() => {
    const prevStatus = prevStatusRef.current;
    prevStatusRef.current = chat.status;

    const finishedResponse =
      (prevStatus === "submitted" || prevStatus === "streaming") && chat.status === "ready";

    if (!finishedResponse) {
      return;
    }

    composerRef.current?.querySelector<HTMLElement>(".ProseMirror")?.focus();
    void queryClient.invalidateQueries({ queryKey: ["sessions"] });

    if (isNewChatRef.current) {
      const title = getFirstUserMessageTitle(chat.messages);

      if (title) {
        document.title = title;
      }

      isNewChatRef.current = false;
    }
  }, [chat.messages, chat.status, queryClient]);

  return (
    <ChatProvider controller={chat}>
      <div className="flex h-screen bg-[#262624] text-[#faf9f5]">
        <Sidebar />
        <ThreadPrimitive.Root className="flex min-w-0 flex-1 flex-col">
          <ThreadPrimitive.Viewport className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-3xl space-y-8 px-4 pb-12 pt-8">
              <ChatThread />
              <ThreadPrimitive.Error className="text-sm text-red-400" />
            </div>
          </ThreadPrimitive.Viewport>

          <div
            ref={composerRef}
            className="pointer-events-none relative z-10 -mt-12 bg-gradient-to-t from-[#262624] from-60% to-transparent pt-12"
          >
            <div className="pointer-events-auto mx-auto w-full max-w-3xl px-4 pb-4">
              <ComposerPrimitive.Root className="group flex items-end gap-2 rounded-3xl border border-[#3d3d3a] bg-[#30302e] p-3 shadow-sm focus-within:border-[#52504b]">
                <ComposerPrimitive.Input
                  placeholder="How can I help you today?"
                  className="max-h-48 flex-1 overflow-y-auto text-[15px] bg-transparent px-2 py-1.5 outline-none [&_.ProseMirror]:outline-none"
                />
                <ComposerPrimitive.Stop className="hidden size-9 items-center justify-center rounded-full bg-[#c6613f] text-white group-data-[state=streaming]:flex group-data-[state=submitted]:flex">
                  <span className="size-3 rounded-[2px] bg-white" />
                </ComposerPrimitive.Stop>
                <ComposerPrimitive.Submit className="flex size-9 items-center justify-center rounded-full bg-[#c6613f] text-white transition-opacity hover:bg-[#b5573a] data-[state=disabled]:opacity-40 group-data-[state=streaming]:hidden group-data-[state=submitted]:hidden">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </svg>
                </ComposerPrimitive.Submit>
              </ComposerPrimitive.Root>
            </div>
          </div>
        </ThreadPrimitive.Root>
      </div>
    </ChatProvider>
  );
}
