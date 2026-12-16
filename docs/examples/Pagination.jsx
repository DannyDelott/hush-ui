import React, { useState } from "react";
import { Pagination } from "../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={8} onPageChange={setPage} />;
}
