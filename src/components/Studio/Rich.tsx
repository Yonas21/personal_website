import {Fragment, memo} from 'react';

// Renders **bold** keywords inside plain copy. Only bold is supported, on purpose.
const Rich = memo(({text}: {text: string}) => (
  <>
    {text
      .split('**')
      .map((part, index) =>
        index % 2 === 1 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>,
      )}
  </>
));

export default Rich;
