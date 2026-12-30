"use client";

import { useEffect, useState, type ReactNode } from "react";

// Remounts on navigation; the module flag keeps the first load (LCP) un-animated.
let visited = false;

export default function Template({ children }: { children: ReactNode }): React.JSX.Element {
  const [animate] = useState(visited);
  useEffect(() => {
    visited = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
