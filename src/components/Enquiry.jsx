import Verify from './Verify'
import { useRef, useState } from 'react'
import { person } from '../data/portfolioData'
import { services, features, scope, rates } from '../data/business'
import { deliver } from './delivery'
const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
export default function Enquiry({ value }) {
  const freelance = value.path === 0,
    recruit = value.path === 1
  const [d, set] = useState({
    Service: value.service,
    Type: 'Website',
    Pages: '1',
    Animation: 'Minimal',
    Currency: 'INR',
    Method: 'Email',
  })
  const [guided, guide] = useState(false),
    [step, next] = useState(0),
    [feedback, report] = useState(''),
    [busy, wait] = useState(false),
    [done, finish] = useState(false)
  const token = useRef(''),
    [attempt, retry] = useState(0)
  const lock = useRef(false),
    heading = useRef(null)
  const change = (name, v) => set((old) => ({ ...old, [name]: v }))
  function field(name, label = name, required = false, type = 'text', options) {
    const props = {
      name,
      value: d[name] || '',
      required,
      onChange: (e) => change(name, e.target.value),
    }
    return (
      <label key={name}>
        {label}
        {required ? ' *' : ''}
        {options ? (
          <select {...props}>
            {['', ...options].map((o) => (
              <option key={o} value={o}>
                {o || 'Choose one'}
              </option>
            ))}
          </select>
        ) : type === 'area' ? (
          <textarea {...props} maxLength={3500} />
        ) : (
          <input
            {...props}
            type={type}
            min={1}
            max={1000}
            maxLength={160}
            pattern={
              type === 'text'
                ? '.*\\S.*'
                : type === 'url'
                  ? 'https?://.+'
                  : undefined
            }
          />
        )}
      </label>
    )
  }
  const check = (name) => (
    <label key={name}>
      <input
        type="checkbox"
        checked={!!d[name]}
        onChange={(e) => change(name, e.target.checked)}
      />{' '}
      {name}
    </label>
  )
  const service = field(
    'Service',
    'Primary service',
    true,
    '',
    services.map((s) => s[0]),
  )
  const goals = (
    <>
      {field('Project', 'Project name', true)}
      {field('Message', 'Project description and goals', true, 'area')}
      {field('Requirements', 'Other services or functionality')}
      {field('Existing', 'Existing website', false, 'url')}
    </>
  )
  const terms = (
    <>
      {field('Budget', 'Budget range with currency')}
      {field('Timeline', 'Expected timeline')}
      {field('Method', 'Preferred communication', true, '', [
        'Email',
        'Video call',
        'Phone call',
      ])}
    </>
  )
  const contact = (
    <>
      {field('Name', recruit ? 'Recruiter name' : 'Full name', true)}
      {field('Email', 'Email address', true, 'email')}
      {field('Company', 'Company or organization', recruit)}
      {field('Website', 'Website', false, 'url')}
    </>
  )
  const estimate = (
    <>
      {field('Pages', 'Pages', true, 'number')}
      {features.map(check)}
      {field('Animation', 'Animation', true, '', [
        'Minimal',
        'Moderate',
        'Complex',
      ])}
      {Object.keys(rates).length > 0 &&
        field('Currency', 'Currency', true, '', ['INR', 'USD'])}
      <p>
        One unit per page and selected feature. Motion adds 0, 1 or 2 units.
      </p>
      <output>{scope(d)}</output>
      {check('Attach scope')}
    </>
  )
  const quick = (
    <>
      {freelance ? (
        <>
          {service}
          {goals}
          <details>
            <summary>Budget, timeline and communication</summary>
            {terms}
          </details>
        </>
      ) : (
        <>
          {recruit ? (
            <>
              {field('Role', 'Role or opportunity', true)}
              {field('Job', 'Job description URL', false, 'url')}
            </>
          ) : value.path === 2 ? (
            <>
              {field('Area', 'Project or research area', true)}
              {field('Proposal', 'Collaboration proposal', true, 'area')}
              {field('Link', 'Relevant link', false, 'url')}
            </>
          ) : null}
          {field('Message', 'Message', true, 'area')}
        </>
      )}
      {contact}
    </>
  )
  const steps = guided
    ? [
        [
          'Project type',
          field('Type', 'Project type', true, '', [
            'Website',
            'Web application',
            'Portfolio',
            'Data project',
            'Prototype',
            'Other',
          ]),
        ],
        ['Service', service],
        ['Features and optional estimate', estimate],
        ['Goals', goals],
        ['Timing and budget', terms],
        ['Your details', contact],
      ]
    : [['Your enquiry', quick]]
  const review = step === steps.length
  function move(n) {
    next(n)
    report('')
    requestAnimationFrame(() => heading.current?.focus())
  }
  function summary() {
    const keys = [
      'Type',
      'Service',
      'Project',
      'Message',
      'Requirements',
      'Existing',
      'Budget',
      'Timeline',
      'Method',
      'Role',
      'Job',
      'Area',
      'Proposal',
      'Link',
      'Company',
      'Website',
    ]
    return keys
      .filter(
        (k) =>
          d[k] && (guided || k !== 'Type') && (freelance || k !== 'Method'),
      )
      .map((k) => k + ' — ' + d[k])
      .concat(
        guided
          ? [
              'Features — ' +
                (features.filter((f) => d[f]).join(', ') || 'None selected'),
              d['Attach scope'] ? 'Scope — ' + scope(d) : '',
            ]
          : [],
      )
      .join('\n')
  }
  async function submit(e) {
    e.preventDefault()
    if (lock.current) return
    if (
      [...e.currentTarget.elements].some(
        (el) => el.required && !el.value.trim(),
      )
    ) {
      report('Complete all required fields.')
      return
    }
    if (!review) {
      if (step === steps.length - 1) {
        const generated = summary()
        if (d.original !== generated)
          set({ ...d, original: generated, Brief: generated })
      }
      move(step + 1)
      return
    }
    if (!key) return
    if (!token.current) {
      report('Complete hCaptcha before sending.')
      return
    }
    lock.current = true
    wait(true)
    report('Sending…')
    try {
      await deliver({
        key,
        name: d.Name,
        email: d.Email,
        subject: 'Intelligence Atlas · ' + value.title,
        message: d.Brief,
        captcha: token.current,
        botcheck: e.currentTarget.elements.botcheck.checked,
      })
      finish(true)
      report(
        'Web3Forms accepted your enquiry. Inbox delivery is not confirmed.',
      )
    } catch (err) {
      report(err.message)
      token.current = ''
      retry((n) => n + 1)
      lock.current = false
    } finally {
      wait(false)
    }
  }
  return (
    <form className="briefForm" onSubmit={submit}>
      {!done && (
        <fieldset disabled={busy}>
          {freelance && !step && (
            <button
              type="button"
              className="textlink"
              onClick={() => {
                guide(!guided)
                move(0)
              }}
            >
              {guided
                ? 'Use short form'
                : 'Build a guided brief and estimate scope'}{' '}
              ↗
            </button>
          )}
          <progress
            max={steps.length + 1}
            value={step + 1}
            aria-label="Enquiry progress"
          />
          <h3 tabIndex={-1} ref={heading}>
            {step + 1} / {steps.length + 1}　
            {review ? 'Review and edit' : steps[step][0]}
          </h3>
          <div key={step + String(guided)} className="sheet">
            {review ? (
              <>
                <p>
                  {d.Name} · {d.Email}
                </p>
                {field('Brief', 'Message to send', true, 'area')}
                <p>Changing earlier answers regenerates this message.</p>
                {key && <Verify key={attempt} token={token} />}
                {key && (
                  <label>
                    <input type="checkbox" required /> I agree to send these
                    details through Web3Forms to Shri Kavin for a reply.
                  </label>
                )}
              </>
            ) : (
              steps[step][1]
            )}
          </div>
          <input
            hidden
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
          />
          <p>* Required. Avoid confidential or sensitive information.</p>
          {step > 0 && (
            <button
              type="button"
              className="btn"
              onClick={() => move(step - 1)}
            >
              Back
            </button>
          )}
          {!review || key ? (
            <button className="btn primary" type="submit">
              {review
                ? 'Send enquiry'
                : step === steps.length - 1
                  ? 'Review'
                  : 'Next'}
            </button>
          ) : (
            <a
              className="btn primary"
              href={
                'mailto:' +
                person.email +
                '?subject=' +
                encodeURIComponent(value.title) +
                '&body=' +
                encodeURIComponent(d.Brief)
              }
            >
              Open email app ↗
            </a>
          )}
        </fieldset>
      )}
      <p role="status">{feedback}</p>
      {!done && (
        <p>
          {key
            ? 'Submissions are processed by Web3Forms. '
            : 'Online delivery is not configured. Review and copy your message or use direct email. '}
          <a className="textlink" href={'mailto:' + person.email}>
            {person.email}
          </a>
        </p>
      )}
    </form>
  )
}
