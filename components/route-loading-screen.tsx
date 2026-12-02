/** Route-level fallback: a slim progress line only. The branded intro plays once per session (see intro-loader.tsx). */
export default function RouteLoadingScreen() {
  return (
    <div className="of-route-loading" role="status" aria-live="polite" aria-label="Loading page">
      <span className="of-route-bar" aria-hidden="true" />
      <span className="of-sr">Loading</span>
    </div>
  );
}
