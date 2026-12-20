import { createFileRoute } from "@tanstack/react-router";
import { ChatView } from "../features/agent/components/chat-view";
import { getMessages, transport } from "../features/agent/service";

export const Route = createFileRoute("/")({
  loader: getMessages,
  component: Chat,
});

function Chat() {
  const messages = Route.useLoaderData();

  return <ChatView messages={messages} transport={transport} />;
}
