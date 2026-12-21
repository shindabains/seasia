/**
 * Global route-segment loader.
 * Shows a sleek horizontal loading bar at the top of the page
 * instead of a full-screen overlay.
 */
export default function Loading() {
  return (
    <div
      className="page-top-bar-container"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="page-top-bar-track">
        <div className="page-top-bar-inner" />
      </div>
    </div>
  );
}
