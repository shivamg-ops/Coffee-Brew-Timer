import React from 'react';
import { useSelector } from 'react-redux';
import { METHODS, THEMES } from '../app/store';
import { BrewCard } from '../components/BrewCard';
import { Timer } from '../components/Timer';

export const Dashboard = () => {
  const { theme, baristaName, history } = useSelector((state) => state.brew);
  const colors = THEMES[theme];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Top Banner */}
      <div
        style={{
          backgroundColor: colors.card,
          padding: '20px 24px',
          borderRadius: '16px',
          border: `1px solid ${colors.border}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '24px', color: colors.text }}>
            Welcome, {baristaName}
          </h1>
          <p style={{ margin: 0, fontSize: '14px', color: colors.muted }}>
            Choose a brewing method and start your live extraction timer.
          </p>
        </div>
        <div
          style={{
            backgroundColor: colors.surface,
            padding: '8px 16px',
            borderRadius: '12px',
            border: `1px solid ${colors.border}`,
            fontSize: '13px',
            color: colors.text,
          }}
        >
          Total Brews: <strong>{history.length}</strong>
        </div>
      </div>

      {/* Main Grid: Timer & Brew Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        {/* Active Timer */}
        <Timer />

        {/* Method Selection Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 style={{ margin: '0 0 4px', fontSize: '18px', color: colors.text }}>
            Select Brewing Method
          </h2>
          {METHODS.map((method) => (
            <BrewCard key={method.id} method={method} />
          ))}
        </div>
      </div>
    </div>
  );
};
