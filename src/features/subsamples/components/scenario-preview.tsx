"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { usePrototypeState } from "@/components/prototype-state";

export function ScenarioEmpty({ title, message }: { title: string; message: string }) {
  const { setScenario } = usePrototypeState();
  return <EmptyState title={title} description={message}><Button size="sm" variant="outline" onClick={() => setScenario("")}>Restore Current Data</Button></EmptyState>;
}
