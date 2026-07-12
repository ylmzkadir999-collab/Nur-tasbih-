import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon, BeadsIcon, MosqueIcon, BookIcon,
  SparkleIcon, MoonIcon, GearIcon,
} from './Icons';

const links = [
  { to: '/',        Icon: HomeIcon,   label: 'Ana Sayfa' },
  { to: '/tasbih',  Icon: BeadsIcon,  label: 'Tesbih'    },
  { to: '/prayer',  Icon: MosqueIcon, label: 'Vakitler'  },
  { to: '/quran',   Icon: BookIcon,   label: 'Kuran'     },
  { to: '/premium', Icon: SparkleIcon,label: 'Premium'   },
  { to: '/dream',   Icon: MoonIcon,   label: 'Rüya'      },
  { to: '/settings',Icon: GearIcon,   label: 'Ayarlar'   },
];

export default function NavBar() {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 40,
      height: 56, boxSizing: 'content-box',
      background: 'rgba(6,6,15,0.97)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      backdropFilter: 'blur(20px)',
      display: 'flex',
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {links.map(({ to, Icon, label }) => (
        <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textDecoration: 'none',
          color: isActive ? '#f5b800' : 'rgba(255,255,255,0.35)',
          gap: 4, transition: 'color 0.15s',
        })}>
          <Icon size={21} />
          <span style={{ fontSize: 8, letterSpacing: '0.06em', fontFamily: "'DM Sans', sans-serif" }}>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
