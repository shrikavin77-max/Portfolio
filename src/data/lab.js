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

export const readings = [24, 48, 70, 83]
export function inspectQuery(input) {
  const parsed =
    /^select\s+(avg|min|max)\s*\(\s*([a-z_]+)\s*\)\s+from\s+([a-z_]+)\s*;?$/i.exec(
      input.trim(),
    )
  if (!parsed) return 'Unsupported syntax. Try SELECT AVG(load) FROM readings.'
  const [, op, column, table] = parsed.map((s) => s.toLowerCase())
  if (table !== 'readings' || column !== 'load')
    return 'Schema mismatch. Only readings.load exists.'
  const value =
    op === 'avg'
      ? readings.reduce((sum, n) => sum + n, 0) / readings.length
      : Math[op](...readings)
  return (
    value +
    '% · ' +
    (op === 'avg'
      ? 'Intent matches. The sum of all loads is divided by four.'
      : 'Intent mismatch. ' +
        op.toUpperCase() +
        ' returns one extreme, while the question asks for the average.')
  )
}
