import {memo} from 'react';

const steps = [
  {
    title: 'Reproduce it.',
    body: 'Before touching code, I make the failure happen on purpose. A bug I can trigger is a bug I can fix; a bug I can’t is a guess.',
    trace: ['$ deploy --staging', '> 17 workers running', '> SIGTERM', '> sync job: stranded ✗'],
  },
  {
    title: 'Find the why.',
    body: 'Logs, job state, query plans, provider docs that disagree with themselves. I follow the evidence until the cause explains every symptom.',
    trace: ['EXPLAIN ANALYZE …', 'Seq Scan on email_records', '  rows=… time=minutes', '→ missing index'],
  },
  {
    title: 'Make it hold.',
    body: 'The fix ships with whatever stops it coming back: shutdown hooks, idempotent migrations, verification steps. Then I write down what happened.',
    trace: ['on SIGTERM:', '  stop intake', '  drain in-flight jobs', '  exit 0 ✓'],
  },
];

// Three-step working method, told in the language of the work itself.
const HowIWork = memo(() => (
  <section aria-labelledby="method-title" className="lab-method lab-container" id="method">
    <div className="lab-section-heading" data-reveal>
      <div>
        <p className="lab-eyebrow">HOW I WORK</p>
        <h2 id="method-title">
          Same three steps,
          <br />
          <em>every incident.</em>
        </h2>
      </div>
      <p>
        Whether it’s a cron job, a slow report,
        <br />
        or a payment that won’t reconcile.
      </p>
    </div>
    <ol className="method-steps">
      {steps.map((step, index) => (
        <li data-reveal key={step.title}>
          <span className="method-index lab-mono">STEP / 0{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
          <pre aria-hidden="true" className="method-trace lab-mono">
            {step.trace.join('\n')}
          </pre>
        </li>
      ))}
    </ol>
  </section>
));

export default HowIWork;
