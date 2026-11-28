// Shared mutable motion state updated directly by DOM listeners
// so the R3F render loop stays at 60 FPS without React re-renders.
export const worldMotion = {
  scrollProgress: 0,
  pointerX: 0,
  pointerY: 0,
}
