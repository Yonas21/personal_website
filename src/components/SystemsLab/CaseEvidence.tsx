import {memo} from 'react';

export const caseLabels = ['RELIABILITY', 'PERFORMANCE', 'PAYMENTS', 'DATA ACCESS', 'SOFTWARE INTEGRITY', 'AI PRODUCT'];
const workers = Array.from({length: 17}, (_, index) => String(index + 1).padStart(2, '0'));

const CaseEvidence = memo(({index}: {index: number}) => (
  <div className={`case-visual case-visual-${index}`}>
    <span aria-hidden="true" className="case-registration">
      +
    </span>
    {index === 0 && (
      <div className="worker-evidence">
        <div>
          <strong>17</strong>
          <span className="case-unit">
            processes.
            <br />
            one lifecycle fix.
          </span>
        </div>
        <div aria-label="17 cron processes" className="worker-grid">
          {workers.map(worker => (
            <span key={worker}>
              {worker}
              <i />
            </span>
          ))}
        </div>
      </div>
    )}
    {index === 1 && (
      <div aria-label="Report duration: before 120 minutes, after under 30 minutes" className="report-evidence">
        <div>
          <span className="lab-mono">BEFORE</span>
          <span className="report-before">120 min</span>
        </div>
        <div>
          <span className="lab-mono">AFTER</span>
          <span className="report-after">&lt;30 min</span>
        </div>
        <p>Same million records. Less waiting.</p>
      </div>
    )}
    {index === 2 && (
      <div className="payment-evidence">
        <span className="lab-mono">ONE PRODUCT. MULTIPLE RAILS.</span>
        <div>
          <span>Mastercard</span>
          <span>Visa</span>
          <span>Telebirr</span>
        </div>
        <span aria-hidden="true" className="payment-junction" />
        <span className="payment-state lab-mono">CALLBACK → VERIFY → RECONCILE</span>
      </div>
    )}
    {index === 3 && (
      <div className="query-evidence">
        <strong>
          10×<span>+</span>
        </strong>
        <div>
          <span className="lab-mono">FASTER EMAIL OPERATIONS</span>
          <code>
            incoming_email
            <br />
            <span>└─ index lookup</span>
            <br />
            &nbsp;&nbsp; └─ result
          </code>
        </div>
      </div>
    )}
    {index === 4 && (
      <div className="integrity-evidence">
        <div>
          <span>FILE COMPARISON</span>
          <span aria-hidden="true">− / +</span>
        </div>
        <div>
          <span>SOURCE-FILE HASHING</span>
          <span aria-hidden="true">#</span>
        </div>
        <p>REQUIREMENTS → TEAM + CLIENT → DELIVERY</p>
      </div>
    )}
    {index === 5 && (
      <div className="coaching-evidence">
        <div>
          <span>TELEGRAM</span>
          <span aria-hidden="true">↔</span>
          <span>COACHING BOT</span>
        </div>
        <p>REGISTER → DAILY WORKOUT + MEAL PLAN</p>
        <div>
          <span>COACH UPDATES</span>
          <span>1:1 CONSULTATION</span>
        </div>
      </div>
    )}
    <span className="case-visual-note lab-mono">
      {index === 2 ? 'SIMPLIFIED CLIENT WORKFLOW' : 'CASE STUDY / ILLUSTRATED OUTCOME'}
    </span>
  </div>
));

export default CaseEvidence;
