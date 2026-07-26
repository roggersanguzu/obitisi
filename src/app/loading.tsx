export default function Loading() {
  return (
    <div className="app-loader" role="status" aria-live="polite" aria-label="Loading O'bitisi">
      <div className="loader-emblem">
        <span className="loader-orbit"><i /></span>
        {/* A native img keeps the loader independent from Next image hydration. */}
        <img src="/obitisi-icon-512.png" alt="" width="92" height="92" />
      </div>
      <strong>O&apos;bitisi</strong>
      <p>Preparing your private space</p>
      <span className="loader-dots" aria-hidden><i /><i /><i /></span>
    </div>
  );
}
