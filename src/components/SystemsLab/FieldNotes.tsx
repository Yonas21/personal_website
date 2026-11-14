import Image from 'next/image';
import {memo} from 'react';

import {education, experience, skills} from '../../data/data';
import profileImage from '../../images/profilepic.jpg';
import References from './References';

// "April 2022 – October 2025" → "2022"; the current role reads "NOW" on the rail.
const startYear = (date: string) => date.match(/\d{4}/)?.[0] ?? '';

const FieldNotes = memo(() => (
  <section className="lab-about lab-section" id="about">
    <div className="lab-container">
      <div className="lab-section-heading" data-reveal>
        <div>
          <p className="lab-eyebrow">03 / THE ENGINEER</p>
          <h2>
            Curiosity, with
            <br />
            <em>production access.</em>
          </h2>
        </div>
        <p>
          Based in Addis Ababa.
          <br />
          Building for people everywhere.
        </p>
      </div>
      <div className="engineer-grid">
        <div className="engineer-profile" data-reveal>
          <div className="engineer-portrait">
            <Image alt="Yonas Alem" placeholder="blur" sizes="(max-width: 700px) 80vw, 320px" src={profileImage} />
            <span className="lab-mono">YONAS ALEM / ADDIS ABABA</span>
          </div>
          <h3>
            I like finding out <em>why.</em>
          </h3>
          <p>
            Why a job stopped running. Why a query takes minutes. Why the numbers don’t add up. Then I stay with the
            problem until the fix holds.
          </p>
          <p>
            My work spans Node.js, PostgreSQL, React, and AWS. At Mereb, I grew into a lead role: gathering
            requirements, coordinating delivery with clients, and mentoring junior engineers while staying hands-on with
            the code.
          </p>
          <a className="lab-text-link" href="https://github.com/Yonas21" rel="noreferrer" target="_blank">
            On GitHub <span>↗</span>
          </a>
        </div>
        <div className="engineer-record" data-reveal id="resume">
          <div className="record-heading lab-mono">
            <span>INCIDENT TIMELINE / CAREER</span>
            <span>6 YEARS IN PRODUCTION</span>
          </div>
          {experience.map((item, index) => (
            <details
              className={`career-entry${index === 0 ? ' is-current' : ''}`}
              key={`${item.company}-${item.date}`}
              open={index === 0}>
              <summary>
                <span aria-hidden="true" className="career-rail lab-mono">
                  <span>{startYear(item.date)}</span>
                  <i />
                </span>
                <span>
                  {index === 0 && <span className="career-status lab-mono">● ACTIVE</span>}
                  <span className="career-company">{item.company}</span>
                  <span className="career-title">{item.title}</span>
                  <span className="career-date lab-mono">{item.date}</span>
                </span>
                <span aria-hidden="true" className="career-plus">
                  +
                </span>
              </summary>
              <div className="career-content">
                <p className="lab-eyebrow">
                  {item.location}
                  {item.note && ` / ${item.note}`}
                </p>
                {item.content}
                <ul className="lab-tags">
                  {item.technologies?.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
          <div className="education-note">
            <span className="lab-eyebrow">FOUNDATIONS</span>
            {education.map(item => (
              <p key={item.company}>
                {item.title}
                <br />
                <span>{item.company}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="lab-toolkit" data-reveal id="skills">
        <p className="lab-eyebrow">TOOLS OF THE TRADE</p>
        <div>
          {skills.map(group => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.skills.join(' / ')}</p>
            </div>
          ))}
        </div>
      </div>
      <References />
    </div>
  </section>
));

export default FieldNotes;
