import {memo} from 'react';

// One quiet line. The contact section above it is the page's real ending.
const StudioFooter = memo(() => (
  <footer className="inc-footer">
    <div className="s-wrap">
      <span>Built by hand in Addis Ababa · BSc Software Engineering, Addis Ababa University</span>
      <span>© {new Date().getFullYear()} Yonas Alem</span>
    </div>
  </footer>
));

export default StudioFooter;
