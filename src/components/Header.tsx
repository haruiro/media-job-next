"use client";

import Link from "next/link"
import { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  }

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen])

  return (
    <header id="masthead" className="site-header">
      <div className="site-header__inner">

        <div className="site-header__logo">
          <a href="">
            <img src="/logo.png" alt="Media Job Logo" />
          </a>
        </div>

        <nav id="site-navigation" className={`site-header__nav ${isMenuOpen ? 'is-open' : ''}`}>
          <div className="sp-only site-header__logo-sp">
            <a href="">
              <img src="/logo.png" alt="Media Job Logo" />
            </a>
          </div>

          <ul id="primary-menu" className="site-header__menu">
            <Link href="/">Top</Link>
            <Link href="/jobs">Jobs</Link>
            <Link href="/about">About</Link>
          </ul>
          <a href="" className="btn btn--main">Post a Job</a>
        </nav>

        <button className={`menu-toggle ${isMenuOpen ? 'is-active' : ''}`}
                onClick={handleToggleMenu}
                data-menu-toggle
                aria-controls="primary-menu"
                aria-expanded={isMenuOpen}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header;
