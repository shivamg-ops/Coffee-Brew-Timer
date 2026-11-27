import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setMethod, THEMES } from '../app/store';
import { Coffee } from 'lucide-react';

export const BrewCard = ({ method }) => {
  const dispatch = useDispatch();
  const { selectedMethod, theme } = useSelector((state) => state.brew);
  const colors = THEMES[theme];
  const [imgError, setImgError] = useState(false);

  const isSelected = selectedMethod.id === method.id;

  return (
    <div
      onClick={() => dispatch(setMethod(method.id))}
      style={{
        backgroundColor: colors.card,
        borderRadius: '16px',
        border: `2px solid ${isSelected ? colors.accent : colors.border}`,
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s ease',
      }}
    >
      {/* Image container - full visibility */}
      <div
        style={{
          width: '100%',
          height: '160px',
          backgroundColor: colors.surface,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {!imgError ? (
          <img
            src={method.image}
            alt={method.name}
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              color: colors.muted,
            }}
          >
            <Coffee size={32} color={colors.accent} />
            <span style={{ fontSize: '13px' }}>{method.name}</span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '17px', fontWeight: '700', color: colors.text }}>
            {method.name}
          </h3>
          <span
            style={{
              fontSize: '12px',
              fontWeight: '700',
              color: colors.accent,
              backgroundColor: colors.surface,
              padding: '4px 8px',
              borderRadius: '8px',
              border: `1px solid ${colors.border}`,
            }}
          >
            Ratio {method.ratio}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '13px', color: colors.muted, lineHeight: 1.4 }}>
          {method.desc}
        </p>
      </div>
    </div>
  );
};
