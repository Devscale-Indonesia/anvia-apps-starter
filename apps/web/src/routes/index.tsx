import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const { data } = useQuery({
    queryKey: ["trades"],
    queryFn: () => fetch("http://localhost:8000/trades").then((r) => r.json()),
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Trading Analyzer</h1>
      <pre className="mt-4 text-sm">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
