import { useEffect, useRef, useState } from "react";
import { Image } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import {
  FaCompactDisc,
  FaListAlt,
  FaMicrophoneAlt,
  FaMusic,
  FaSignInAlt,
  FaSignOutAlt,
  FaUser,
  FaUserPlus,
} from "react-icons/fa";
import logo from "../../logo.png";
import "./Navigation.css";

import SearchField from "../Common/SearchField";

const navigationItems = [
  { to: "/albums/", label: "Albums", icon: FaCompactDisc },
  { to: "/artists/", label: "Artists", icon: FaMicrophoneAlt },
  { to: "/genres/", label: "Genres", icon: FaMusic },
  { to: "/playlists/", label: "Playlists", icon: FaListAlt },
];

function Navigation({ user, logout }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const closeRef = useRef(null);
  const closeNavigation = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeNavigation();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };
    const previousOverflow = document.body.style.overflow;
    const toggleElement = toggleRef.current;
    const closeElement = closeRef.current;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeElement?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      toggleElement?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <button
            type="button"
            className="navigation-toggle"
            ref={toggleRef}
            aria-label="Open navigation"
            aria-controls="app-navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(true)}
          >
            <span className="navigation-toggle-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          <NavLink className="app-brand" to="/albums/">
            <Image src={logo} alt="" className="app-brand-logo" />
            <span>Playback<span className="app-brand-accent">Journal</span></span>
          </NavLink>
          <div className="navigation-search">
            <SearchField />
          </div>
          <span className="app-header-caption">Your music, remembered.</span>
        </div>
      </header>

      <button
        type="button"
        className={`navigation-backdrop${isOpen ? " is-open" : ""}`}
        aria-label="Dismiss navigation backdrop"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={closeNavigation}
      />
      <aside
        className={`navigation-drawer${isOpen ? " is-open" : ""}`}
        ref={drawerRef}
        aria-labelledby="navigation-title"
        aria-hidden={!isOpen}
        aria-modal="true"
        id="app-navigation"
        role="dialog"
        inert={!isOpen}
      >
        <div className="drawer-header">
          <div>
            <span className="drawer-eyebrow">YOUR COLLECTION</span>
            <h2 className="drawer-title" id="navigation-title">Explore</h2>
          </div>
          <button
            type="button"
            className="drawer-close"
            ref={closeRef}
            aria-label="Close navigation"
            onClick={closeNavigation}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="drawer-body">
          <nav className="drawer-nav" aria-label="Main navigation">
            <span className="drawer-section-label">Library</span>
            {navigationItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeNavigation}
                className={({ isActive }) =>
                  `drawer-link${isActive ? " active" : ""}`
                }
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
                <span className="drawer-link-arrow" aria-hidden="true">›</span>
              </NavLink>
            ))}
          </nav>

          <div className="drawer-account">
            <span className="drawer-section-label">Account</span>
            {user ? (
              <>
                <NavLink
                  className="drawer-link"
                  to="/profile"
                  onClick={closeNavigation}
                >
                  <FaUser aria-hidden="true" />
                  <span>Profile</span>
                  <span className="drawer-link-arrow" aria-hidden="true">›</span>
                </NavLink>
                <button
                  type="button"
                  className="drawer-link drawer-action"
                  onClick={() => {
                    closeNavigation();
                    logout();
                  }}
                >
                  <FaSignOutAlt aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <NavLink
                  className="drawer-link"
                  to="/login"
                  onClick={closeNavigation}
                >
                  <FaSignInAlt aria-hidden="true" />
                  <span>Login</span>
                  <span className="drawer-link-arrow" aria-hidden="true">›</span>
                </NavLink>
                <NavLink
                  className="drawer-link"
                  to="/signup"
                  onClick={closeNavigation}
                >
                  <FaUserPlus aria-hidden="true" />
                  <span>Sign Up</span>
                  <span className="drawer-link-arrow" aria-hidden="true">›</span>
                </NavLink>
              </>
            )}
          </div>
          <div className="drawer-footer">A home for the music you love.</div>
        </div>
      </aside>
    </>
  );
}

export default Navigation;
