import { useEffect, useRef } from 'react';
import { attachMotion } from './runtime.mjs';
export function GenesisMotion({children}) {
  const root=useRef(null);
  useEffect(()=>root.current ? attachMotion(root.current) : undefined,[]);
  return <div ref={root}>{children}</div>;
}
