"use client";

import { useState } from "react";
import { paginateItems } from "@/lib/pagination";

export function useListPagination<T>(items: readonly T[], scope: string, targetIndex = -1) {
  const [state, setState] = useState({ scope, page: Math.max(1, Math.floor(targetIndex / 10) + 1), pageSize: 10 });
  const initialPage = Math.max(1, Math.floor(targetIndex / state.pageSize) + 1);
  if (state.scope !== scope) setState({ scope, page: initialPage, pageSize: state.pageSize });
  const pageSize = state.pageSize;
  const result = paginateItems(items, state.scope === scope ? state.page : initialPage, pageSize);
  return { ...result, total: items.length, pageSize,
    onPageChange: (page: number) => setState({ scope, page, pageSize }),
    onPageSizeChange: (size: number) => setState({ scope, page: 1, pageSize: size }),
  };
}
