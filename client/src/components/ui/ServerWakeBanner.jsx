import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { SERVER_WAKING_EVENT, warmUpServer } from "../../api/client";

/**
 * Shows a small banner while the API is slow to answer (usually a free-tier cold start),
 * and pings the API once on load so it starts waking up straight away.
 */
export default function ServerWakeBanner() {
  const [waking, setWaking] = useState(false);

  useEffect(() => {
    const onChange = (event) => setWaking(Boolean(event.detail?.waking));
    window.addEventListener(SERVER_WAKING_EVENT, onChange);
    warmUpServer();
    return () => window.removeEventListener(SERVER_WAKING_EVENT, onChange);
  }, []);

  if (!waking) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center gap-2 bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900 shadow-sm"
    >
      <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      <span>Waking up the server… The first load can take up to a minute on free hosting. Thanks for waiting!</span>
    </div>
  );
}
