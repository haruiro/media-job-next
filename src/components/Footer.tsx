import Link from "next/link"

const Footer = () => {
  return (
    <footer id="colophon" className="site-footer">
		<div className="site-footer__inner">
			<nav className="site-footer__nav">
        <Link href="/" className="site-footer__link">Top</Link>
        <Link href="/about" className="site-footer__link">About</Link>
        <Link href="/" className="site-footer__link">Job Advertisements</Link>
        <Link href="/" className="site-footer__link">Privacy Policy</Link>
        <Link href="/" className="site-footer__link">Company Information</Link>
        <Link href="/" className="site-footer__link">Contact Us</Link>
        <Link href="/" className="site-footer__link">Sitemap</Link>
      </nav>
			<p className="site-footer__copy">
				<small>Media Job Next Inc. All Rights Reserved.</small>
			</p>
		</div>
	</footer>
  )
}

export default Footer;
