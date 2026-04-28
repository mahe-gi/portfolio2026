export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
