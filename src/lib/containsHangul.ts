export function containsHangul(value?: string | null) {
  return /[가-힣]/.test(value ?? "");
}
