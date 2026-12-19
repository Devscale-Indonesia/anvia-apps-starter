import {
  ChatProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  initialMessagesFromMemory,
  useChat,
} from "@anvia/react";
import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "../features/agent/components/sidebar";
import { getMessages, transport } from "../features/agent/service";

export const Route = createFileRoute("/")({
  loader: getMessages,
  component: Chat,
});

const markdown =
  "prose prose-invert max-w-none text-[15px] leading-6 prose-code:before:content-none prose-code:after:content-none [&_:first-child]:mt-0 [&_:last-child]:mb-0";

function Chat() {
  const messages = Route.useLoaderData();
  const chat = useChat({ transport, initialMessages: initialMessagesFromMemory(messages) });

  return (
    <ChatProvider controller={chat}>
      <div className="flex h-screen bg-[#262624] text-[#faf9f5]">
        <Sidebar />
        <ThreadPrimitive.Root className="flex min-w-0 flex-1 flex-col">
          <ThreadPrimitive.Viewport className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-3xl space-y-8 px-4 pb-12 pt-8">
              <ThreadPrimitive.Messages className="space-y-8">
                <MessagePrimitive.Root className="group data-[role=user]:flex data-[role=user]:justify-end">
                  <MessagePrimitive.Content
                    className={`${markdown} group-data-[role=user]:w-fit group-data-[role=user]:max-w-[85%] group-data-[role=user]:rounded-2xl group-data-[role=user]:bg-[#141413] group-data-[role=user]:px-4 group-data-[role=user]:py-2.5`}
                  >
                    <MessagePrimitive.Markdown />
                  </MessagePrimitive.Content>
                </MessagePrimitive.Root>
              </ThreadPrimitive.Messages>
              <ThreadPrimitive.Error className="text-sm text-red-400" />
            </div>
          </ThreadPrimitive.Viewport>

          <div className="pointer-events-none relative z-10 -mt-12 bg-gradient-to-t from-[#262624] from-60% to-transparent pt-12">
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
