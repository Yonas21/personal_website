import {ArrowDownTrayIcon, PrinterIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {education} from '../../data/data';
import {experience} from '../../data/experience';
import {sideProjects} from '../../data/projects';
import {PERSON_EMAIL, PERSON_LOCATION, PERSON_PHONE} from '../../data/site';
import {toolGroups} from '../../data/studio';

// Same summary as the original PDF résumé.
const summary =
  'Full-stack engineer with six years building and fixing production systems where money, scale, or uptime really matter: payment rails, real-money gaming, marketplace data pipelines, and AI-powered ad tech. I’m usually the one called in when something that used to work stops working, whether that’s a cron job going silent after a deploy, a migration history that has drifted from production, or a report that takes two hours instead of thirty minutes. I’m comfortable on either side of the stack, from PostgreSQL schema design and Node.js services to React front ends and the AWS infrastructure holding it all together, and I like staying with a system long enough to make the fix durable, not just the ticket closed.';

const formatPhone = (phone: string) => phone.replace(/^\+(\d{3})(\d{3})(\d{3})(\d{3})$/, '+$1 $2 $3 $4');

// The quiet version: one column, no incidents, no animation. It is also the source of public/assets/resume.pdf
// (printed from /?view=resume), so the PDF and the site can't drift apart.
const ResumeView = memo(() => (
  <main className="rv" id="main">
    <header className="rv-head">
      <div>
        <h1>Yonas Alem</h1>
        <p className="rv-role">Senior Full Stack Engineer · 6 years in production</p>
        <p className="rv-contact">
          <a href={`mailto:${PERSON_EMAIL}`}>{PERSON_EMAIL}</a>
          <span>{PERSON_LOCATION} · UTC+3 · open to remote</span>
          <a href={`tel:${PERSON_PHONE}`}>{formatPhone(PERSON_PHONE)}</a>
          <a href="https://www.linkedin.com/in/yonasalem21/" rel="noreferrer" target="_blank">
            linkedin.com/in/yonasalem21
          </a>
          <a href="https://github.com/Yonas21" rel="noreferrer" target="_blank">
            github.com/Yonas21
          </a>
          <a href="https://yonasalem.vercel.app">yonasalem.vercel.app</a>
        </p>
      </div>
      <div className="rv-actions">
        <button onClick={() => window.print()} type="button">
          <PrinterIcon aria-hidden="true" /> Print
        </button>
        <a download="Yonas_Alem_Senior_Software_Engineer_Resume.pdf" href="/assets/resume.pdf">
          <ArrowDownTrayIcon aria-hidden="true" /> PDF
        </a>
      </div>
    </header>

    <section aria-labelledby="rv-sum">
      <h2 id="rv-sum">Summary</h2>
      <p>{summary}</p>
    </section>

    <section aria-labelledby="rv-exp">
      <h2 id="rv-exp">Experience</h2>
      {experience.map(item => (
        <article className="rv-item" key={item.company}>
          <div className="rv-item-head">
            <h3>
              {item.title}, {item.company}
            </h3>
            <span>{item.date}</span>
          </div>
          <p className="rv-meta">
            {item.location}
            {item.note && ` · ${item.note}`}
          </p>
          <div className="rv-bullets">{item.content}</div>
        </article>
      ))}
    </section>

    <section aria-labelledby="rv-proj">
      <h2 id="rv-proj">Selected projects</h2>
      {sideProjects.map(project => (
        <article className="rv-item" key={project.name}>
          <div className="rv-item-head">
            <h3>
              {project.url ? (
                <a href={project.url} rel="noreferrer" target="_blank">
                  {project.name}
                </a>
              ) : (
                project.name
              )}
              , {project.tagline}
            </h3>
            <span>{project.status === 'LIVE' ? 'Live' : project.status === 'CLIENT' ? 'Client' : 'Contract'}</span>
          </div>
          <ul className="rv-list">
            {project.points.map(point => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>

    <section aria-labelledby="rv-skills">
      <h2 id="rv-skills">Skills</h2>
      <dl className="rv-skills">
        {toolGroups.map(group => (
          <div key={group.name}>
            <dt>{group.name}</dt>
            <dd>{group.tools.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section aria-labelledby="rv-edu">
      <h2 id="rv-edu">Education &amp; certification</h2>
      {education.map(item => (
        <article className="rv-item" key={item.title}>
          <div className="rv-item-head">
            <h3>
              {item.title}, {item.company}
            </h3>
          </div>
          <p className="rv-meta">{item.date}</p>
        </article>
      ))}
    </section>
  </main>
));

export default ResumeView;
