import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChatView } from "../features/agent/components/chat-view";
import { createSessionTransport, getSession } from "../features/agent/service";

export const Route = createFileRoute("/thread/$id")({
  loader: ({ params }) => getSession(params.id),
  component: Thread,
});

function Thread() {
  const { sessionId, messages } = Route.useLoaderData();
  const transport = useMemo(() => createSessionTransport(sessionId), [sessionId]);

  return <ChatView key={sessionId} messages={messages} transport={transport} />;
}
