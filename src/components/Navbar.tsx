import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Divider from '@mui/material/Divider';
import logo from '../assets/wusl ieee cs logo .png';
import menuIcon from '../assets/menu-icon.svg';
import closeIcon from '../assets/close-icon.svg';
import styles from './Navbar.module.scss';

interface NavItem {
  name: string;
  to: string;
  isExternal?: boolean;
}

const navItems: NavItem[] = [
  { name: 'Home', to: '/' },
  { name: 'Events', to: '/events' },
  { name: 'Team', to: '/team' },
  { name: 'About', to: '/about' },
  {
    name: 'Join Us ↗',
    to: 'https://www.ieee.org/membership/join/index.html',
    isExternal: true,
  },
];

function Navbar() {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleToggle = () => setOpen((prevOpen) => !prevOpen);

  const handleClose = (event?: Event | React.SyntheticEvent) => {
    if (
      event &&
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    )
      return;
    setOpen(false);
  };

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current && !open) anchorRef.current?.focus();
    prevOpen.current = open;
  }, [open]);

  const isItemActive = (item: NavItem) => {
    if (item.isExternal) return false;
    if (item.to === '/') return location.pathname === '/' && !location.hash;
    if (item.to === '/about') return location.pathname === '/about' || location.hash === '#about';
    if (item.to === '/events') return location.pathname === '/events' || location.hash === '#events';
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  const handleItemClick = (item: NavItem, event: React.MouseEvent) => {
    handleClose(event);

    if (item.isExternal) {
      window.open(item.to, '_blank', 'noopener,noreferrer');
      return;
    }

    if (location.pathname === '/' && item.to === '/about') {
      const section = document.getElementById('about');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    navigate(item.to);
  };

  return (
    <nav className={styles.navbar}>
      <a href="/" className={styles.brand}>
        <img src={logo} alt="IEEE Computer Society - WUSL Logo" className={styles.logo} />
      </a>

      <div className={styles.menuWrapper}>
        <Button
          ref={anchorRef}
          id="composition-button"
          aria-controls={open ? 'composition-menu' : undefined}
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={handleToggle}
          variant="outlined"
          className={`${styles.menuButton} ${open ? styles.menuButtonOpen : ''}`}
        >
          {open ? <img src={closeIcon} alt="Close menu" className={styles.menuIcon} /> : <img src={menuIcon} alt="Open menu" className={styles.menuIcon} />}
        </Button>

        <Popper
          open={open}
          anchorEl={anchorRef.current}
          placement="bottom-end"
          transition
          className={styles.popper}
          modifiers={[
            { name: 'offset', options: { offset: [0, 8] } },
            { name: 'preventOverflow', options: { padding: 16 } },
          ]}
        >
          {({ TransitionProps }) => (
            <Grow {...TransitionProps} style={{ transformOrigin: 'right top' }}>
              <Paper elevation={0} className={styles.paper}>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id="composition-menu"
                    aria-labelledby="composition-button"
                    onKeyDown={handleListKeyDown}
                    className={styles.menuList}
                  >
                    {navItems.map((item, index) => {
                      const active = isItemActive(item);
                      return (
                        <React.Fragment key={item.name}>
                          <MenuItem
                            onClick={(event) => handleItemClick(item, event)}
                            className={`${styles.menuItem} ${active ? styles.menuItemActive : ''}`}
                          >
                            <span>{item.name}</span>
                          </MenuItem>
                          {index < navItems.length - 1 && (
                            <Divider className={styles.divider} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
    </nav>
  );
}

export default Navbar;
