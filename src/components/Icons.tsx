const s = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
export const PlayIcon = () => <svg {...s}><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>;
export const PauseIcon = () => <svg {...s}><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>;
export const NextIcon = () => <svg {...s}><path d="M5 6.2v11.6a.8.8 0 0 0 1.25.66L14.6 12.7a.8.8 0 0 0 0-1.4L6.25 5.54A.8.8 0 0 0 5 6.2Z" /><rect x="16.5" y="5" width="2.5" height="14" rx="1" /></svg>;
export const PrevIcon = () => <svg {...s} style={{ transform: "scaleX(-1)" }}><path d="M5 6.2v11.6a.8.8 0 0 0 1.25.66L14.6 12.7a.8.8 0 0 0 0-1.4L6.25 5.54A.8.8 0 0 0 5 6.2Z" /><rect x="16.5" y="5" width="2.5" height="14" rx="1" /></svg>;
export const PlayRing = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden><circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeWidth="1.6" /><path d="M10 8.3v7.4l6-3.7-6-3.7Z" fill="currentColor" /></svg>
);
