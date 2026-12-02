import type { UseQueryResult } from "@tanstack/react-query";
import { Card } from "./card";

interface Props<T> {
  query: UseQueryResult<T>;
  isEmpty?: (data: T) => boolean;
  emptyText: string;
  children: (data: T) => React.ReactNode;
}

/** One place for loading, error and empty states so every screen behaves the same. */
export function QueryState<T>({ query, isEmpty, emptyText, children }: Props<T>) {
  if (query.isPending) return <Card className="h-40 animate-pulse" aria-busy />;
  if (query.isError) {
    return (
      <Card className="p-8 text-sm">
        <p className="text-danger">{query.error.message}</p>
        <button onClick={() => query.refetch()} className="mt-2 font-medium underline">Try again</button>
      </Card>
    );
  }
  if (isEmpty?.(query.data)) return <Card className="p-10 text-center text-sm text-muted">{emptyText}</Card>;
  return <>{children(query.data)}</>;
}
