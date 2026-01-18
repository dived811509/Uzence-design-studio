export function rafThrottle(fn: () => void) {
  let schedule = false;
  return () => {
    if (!schedule) {
      schedule = true;
      requestAnimationFrame(() => {
        fn();
        schedule = false;
      });
    }
  };
}
