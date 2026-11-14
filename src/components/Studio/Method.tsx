import {LightBulbIcon, MagnifyingGlassIcon, ShieldCheckIcon} from '@heroicons/react/24/solid';
import {memo} from 'react';

import {methodSteps} from '../../data/studio';
import SectionTitle from './SectionTitle';

const icons = [MagnifyingGlassIcon, LightBulbIcon, ShieldCheckIcon];

const Method = memo(() => (
  <section aria-labelledby="method-title" className="s-section" id="method">
    <div className="s-wrap">
      <SectionTitle id="method-title" sub="Same three steps, every incident." title="How I Work" />
      <ol className="s-method">
        {methodSteps.map((step, index) => {
          const Icon = icons[index];
          return (
            <li data-reveal key={step.title}>
              <pre aria-hidden="true" className="s-trace">
                {step.trace.join('\n')}
              </pre>
              <span aria-hidden="true" className="s-method-icon">
                <Icon />
              </span>
              <h3>
                <span className="s-sr">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p>{step.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
));

export default Method;
