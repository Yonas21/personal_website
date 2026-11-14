import {memo, ReactNode} from 'react';

const SectionTitle = memo(({title, sub, id}: {title: ReactNode; sub: ReactNode; id?: string}) => (
  <header className="s-title" data-reveal>
    <h2 id={id}>{title}</h2>
    <p>{sub}</p>
  </header>
));

export default SectionTitle;
