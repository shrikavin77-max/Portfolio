export function mask(text) {
  const counts = { email: 0, phone: 0 }
  const output = text.replace(
    /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\b\d{3}[- .]\d{3}[- .]\d{4}\b/g,
    (value) => {
      const key = value.includes('@') ? 'email' : 'phone'
      return '[' + key.toUpperCase() + ' ' + ++counts[key] + ']'
    },
  )
  return { output, ...counts }
}
export const samples = [
  [0.12, false],
  [0.21, false],
  [0.37, true],
  [0.48, false],
  [0.61, true],
  [0.72, false],
  [0.87, true],
  [0.94, true],
]
export function evaluate(threshold) {
  const counts = { TP: 0, TN: 0, FP: 0, FN: 0 }
  for (const [score, label] of samples) {
    const positive = score >= threshold
    counts[(positive === label ? 'T' : 'F') + (positive ? 'P' : 'N')]++
  }
  return counts
}
