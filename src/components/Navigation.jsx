import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { THEMES } from '../app/store';
import { LayoutDashboard, History } from 'lucide-react';

export const Navigation = ({ isMobile }) => {
  const theme = useSelector((state) => state.brew.theme);
  const colors = THEMES[theme];

  const links = [
    { to: '/dashboard', label: 'Dashboard', mobileLabel: 'Dashboard', icon: LayoutDashboard },
    { to: '/history', label: 'Brew History', mobileLabel: 'History', icon: History },
  ];

  if (isMobile) {
    return (
      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60px',
          backgroundColor: colors.card,
          borderTop: `1px solid ${colors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 20,
        }}
      >
        {links.map(({ to, mobileLabel, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              textDecoration: 'none',
              fontSize: '11px',
              color: isActive ? colors.accent : colors.muted,
            })}
          >
            <Icon size={20} />
            <span>{mobileLabel}</span>
          </NavLink>
        ))}
      </nav>
    );
  }

  return (
    <aside
      style={{
        width: '220px',
        backgroundColor: colors.card,
        borderRight: `1px solid ${colors.border}`,
        padding: '24px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '12px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: '600',
            color: isActive ? '#FFFFFF' : colors.text,
            backgroundColor: isActive ? colors.accent : 'transparent',
            transition: 'background-color 0.2s',
          })}
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </aside>
  );
};

