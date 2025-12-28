import { useEffect } from 'react';

interface UseClickOutsideOptions {
  ref: React.RefObject<HTMLElement>;
  handler: (event: MouseEvent | TouchEvent) => void;
  enabled?: boolean;
  excludeRefs?: React.RefObject<HTMLElement>[];
}

export function useClickOutside({
  ref,
  handler,
  enabled = true,
  excludeRefs = [],
}: UseClickOutsideOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      // #region agent log
      fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-click-outside.ts:19',message:'handleClickOutside triggered',data:{refExists:!!ref.current,targetTag:target.nodeName,targetClass:(target as Element).className||'',isInside:ref.current?.contains(target)||false},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'F'})}).catch(()=>{});
      // #endregion

      // Check if click is inside the main ref
      if (ref.current && ref.current.contains(target)) {
        // #region agent log
        fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-click-outside.ts:24',message:'Click is inside ref, ignoring',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'F'})}).catch(()=>{});
        // #endregion
        return;
      }

      // Check if click is inside any excluded refs
      const isInsideExcluded = excludeRefs.some(
        excludeRef => excludeRef.current && excludeRef.current.contains(target)
      );

      if (isInsideExcluded) {
        // #region agent log
        fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-click-outside.ts:32',message:'Click is inside excluded ref, ignoring',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'F'})}).catch(()=>{});
        // #endregion
        return;
      }

      // #region agent log
      fetch('http://127.0.0.1:7248/ingest/4eccc97d-2fcf-480a-b331-4955ef2ccf32',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'use-click-outside.ts:36',message:'Click is outside, calling handler',data:{targetTag:target.nodeName},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'F'})}).catch(()=>{});
      // #endregion
      handler(event);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [ref, handler, enabled, excludeRefs]);
}
