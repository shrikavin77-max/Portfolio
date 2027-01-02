import { useState } from 'react'
import { inspectQuery, readings } from '../data/lab'

const examples = [
  'SELECT AVG(load) FROM readings',
  'SELECT MAX(load) FROM readings',
  'SELECT AVG(power) FROM readings',
]
export default function QueryLab() {
  const [sql, edit] = useState(examples[0])
  const [result, set] = useState(null)
  function change(value) {
    edit(value)
    set(null)
  }
  return (
    <article className="queryLab">
      <div>
        <small>TRUSTDB-AI · Synthetic readings</small>
        <h3>Can a valid query give the wrong answer?</h3>
        <p>
          Find the average load across four samples. Compare the result with the
          question, then try a different aggregate or column.
        </p>
        <table>
          <caption>readings</caption>
          <tbody>
            <tr>
              <th scope="row">Sample</th>
              {readings.map((_, i) => (
                <th scope="col" key={i}>
                  {i + 1}
                </th>
              ))}
            </tr>
            <tr>
              <th scope="row">Load (%)</th>
              {readings.map((v) => (
                <td key={v}>{v}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          set(inspectQuery(sql))
        }}
      >
        <div className="steps">
          {examples.map((example, i) => (
            <button key={example} type="button" onClick={() => change(example)}>
              {['Average', 'Wrong intent', 'Unknown column'][i]}
            </button>
          ))}
        </div>
        <label>
          Query
          <input
            id="query"
            value={sql}
            onChange={(e) => change(e.target.value)}
            maxLength={120}
            spellCheck="false"
          />
        </label>
        <button id="run" className="btn primary">
          Check query
        </button>
        <output id="answer" aria-live="polite">
          {result ||
            'Local exercise. Only AVG, MIN and MAX of load are supported. No SQL server is connected.'}
        </output>
      </form>
    </article>
  )
}
