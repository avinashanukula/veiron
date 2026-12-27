/**
 * Shared flag so the homepage preloader always plays on a fresh load or refresh,
 * but is skipped when navigating back to `/` from another route in the same SPA session.
 * Set only AFTER the preloader completes (or when a subpage mounts) so React StrictMode's
 * mount -> cleanup -> remount cycle in development does not prematurely skip it.
 */
let preloaderSeen = false;

export const hasSeenPreloader = () => preloaderSeen;
export const markPreloaderSeen = () => {
  preloaderSeen = true;
};
