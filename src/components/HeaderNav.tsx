import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

type NavItem = { label: string; href: string };

interface HeaderNavProps {
  currentPath: string;
  items: readonly NavItem[];
  siteName: string;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="menu-icon" aria-hidden="true">
      <motion.span animate={{ y: open ? 3.5 : 0, rotate: open ? 45 : 0 }} />
      <motion.span animate={{ y: open ? -3.5 : 0, rotate: open ? -45 : 0 }} />
    </span>
  );
}

export default function HeaderNav({ currentPath, items, siteName }: HeaderNavProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const close = () => setOpen(false);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('resize', close);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const navItems = [...items, { label: 'Search', href: '/search/' }];

  return (
    <header className="site-header">
      <div className="container container--wide header-inner">
        <a href="/" className="brand" aria-label={`${siteName} home`}>
          <span className="brand-counter">Counter</span>
          <span className="brand-space">Space</span>
        </a>

        <nav aria-label="Main">
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <MenuIcon open={open} />
          </button>

          <ul id="main-nav" className="nav-list nav-list--desktop">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={currentPath.startsWith(item.href) ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <AnimatePresence>
            {open ? (
              <motion.div
                className="mobile-panel"
                initial={reduceMotion ? false : { opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <ul className="nav-list nav-list--mobile">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: reduceMotion ? 0 : index * 0.035 }}
                    >
                      <a href={item.href} aria-current={currentPath.startsWith(item.href) ? 'page' : undefined}>
                        <span>{item.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
}
