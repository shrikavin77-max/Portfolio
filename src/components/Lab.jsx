import QueryLab from './QueryLab'
import { useState } from 'react'
import { projects } from '../data/projects'
import { evaluate, mask, samples } from '../data/lab'

export default function Lab({ open }) {
  const [text, set] = useState(
    'Send the draft to alex@example.org or call 202-555-0147.',
  )
  const [threshold, adjust] = useState(0.5)
  const result = mask(text)
  const { TP, TN, FP, FN } = evaluate(threshold)
  const percent = (n, d) => (d ? Math.round((100 * n) / d) + '%' : 'Undefined')
  return (
    <section className="wrap" id="lab">
      <small>05 / Interactive experiments</small>
      <pre className="ascii" aria-hidden="true">
        {Array.from({ length: 10 }, (_, y) =>
          samples
            .map(([score]) =>
              (score * 10 >= 10 - y
                ? score >= threshold
                  ? '▓'
                  : '░'
                : '·'
              ).repeat(4),
            )
            .join(' '),
        ).join('\n')}
      </pre>
      <h2>
        Intelligence lab<span>.</span>
      </h2>
      <div className="bench">
        <article>
          <button className="textlink" onClick={() => open(projects[0])}>
            PromptShield AI ↗
          </button>
          <h3>What leaves the prompt?</h3>
          <p>
            Try fictional text only. This local rule matches email addresses and
            US phone numbers with separators. It can miss other private data.
          </p>
          <label>
            Sample prompt
            <textarea
              spellCheck={false}
              maxLength={600}
              value={text}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <small>
            {result.email} email · {result.phone} phone
          </small>
          <output key={result.output}>
            {result.output || 'Enter a sample above.'}
          </output>
        </article>
        <article>
          <small>Synthetic classifier · 8 samples</small>
          <h3>Where should the cutoff fall?</h3>
          <p>
            Move the threshold to change predictions. Bars show synthetic
            scores. A + or − marks each known label.
          </p>
          <div className="bars">
            {samples.map(([score, truth]) => (
              <div
                key={score}
                style={{ height: score * 100 + '%' }}
                className={score >= threshold ? 'positive' : ''}
                aria-label={'Score ' + score + ' label ' + truth}
              >
                {truth ? '+' : '−'}
              </div>
            ))}
            <i style={{ bottom: threshold * 100 + '%' }} />
          </div>
          <label>
            Positive threshold · {threshold.toFixed(2)}
            <input
              type="range"
              min="0"
              max="1"
              step=".01"
              value={threshold}
              onChange={(e) => adjust(+e.target.value)}
            />
          </label>
          <output key={threshold}>
            Precision {percent(TP, TP + FP)} · Recall {percent(TP, TP + FN)}
            <br />
            {TN} true negatives · {FP} false positives · {FN} false negatives
          </output>
        </article>
      </div>
      <QueryLab />{' '}
    </section>
  )
}
export function Graph({ open }) {
  const [selected, select] = useState('Python')
  const connections = {
    'Hack With AmyPo': ['trust'],
    'Academic projects': ['trust'],
    'Trustworthy AI': ['prompt', 'trust'],
    'Image analysis': ['vision'],
    'Waste heat': ['thermal'],
  }
  const stack = [
    ...Object.keys(connections),
    ...new Set(projects.flatMap((p) => p.stack)),
  ]
  const related = projects.filter(
    (p) => p.stack.includes(selected) || connections[selected]?.includes(p.id),
  )
  return (
    <section className="wrap split" id="atlas">
      <div>
        <small>06 / Knowledge atlas</small>
        <h2>Explore connections</h2>
        <div className="steps">
          {stack.map((name) => (
            <button
              key={name}
              aria-pressed={name === selected}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="network" key={selected}>
          <strong>{selected}</strong>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {related.map((p, i) => (
              <path
                key={p.id}
                d={
                  'M0 50 C50 50 50 ' +
                  (100 * (i + 0.5)) / related.length +
                  ' 100 ' +
                  (100 * (i + 0.5)) / related.length
                }
                fill="none"
                stroke="currentColor"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <ul aria-live="polite">
            {related.map((p) => (
              <li key={p.id}>
                <button onClick={() => open(p)}>
                  {p.title} ↗<small>{p.category}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p>
          {selected === 'Hack With AmyPo'
            ? 'The NEURA-X project README documents its finale entry.'
            : selected === 'Academic projects'
              ? 'TRUSTDB-AI was an academic collaboration with Nikhil Sanjay.'
              : connections[selected]
                ? related.map((p) => p.summary).join(' ')
                : 'Each linked project lists ' +
                  selected +
                  ' in its technical stack.'}
        </p>
      </div>
    </section>
  )
}
