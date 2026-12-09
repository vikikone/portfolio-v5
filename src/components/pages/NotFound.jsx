import { DisplayTab } from '@/components/layout/Header';

const NotFound = ({ theme, setTheme, motion, setMotion }) => (
  <>
    <DisplayTab theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />
    <main id="main-content" className="not-found" tabIndex="-1">
      <div className="not-found-content">
        <p className="eyebrow">Page not found</p>
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1>This page is off the map.</h1>
        <p className="not-found-copy">
          The link may be outdated, or the page may have moved. Let’s get you back on track.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="/">Back to home</a>
          <a className="btn" href="/portfolios">Browse portfolio archive</a>
        </div>
      </div>
    </main>
  </>
);

export default NotFound;
