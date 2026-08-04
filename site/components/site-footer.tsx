const packageBadgeHref = 'https://badge.fury.io/js/@greyharbor%2Fform-mailer';
const packageBadgeSrc = 'https://badge.fury.io/js/@greyharbor%2Fform-mailer.svg';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a
        className="package-badge package-badge-footer"
        href={packageBadgeHref}
        target="_blank"
        rel="noreferrer"
        aria-label="npm package version"
      >
        <img src={packageBadgeSrc} alt="" />
      </a>
      <div className="footer-links" aria-label="Related links">
        <a href="https://github.com/Grey-Harbor/form-mailer" target="_blank" rel="noreferrer">
          GitHub repository
        </a>
        <a href="https://www.greyharborsoftware.com" target="_blank" rel="noreferrer">
          Grey Harbor Software
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} Grey Harbor Software. All rights reserved.</p>
    </footer>
  );
}
