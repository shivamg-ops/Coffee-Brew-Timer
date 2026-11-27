import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearHistory, deleteHistoryItem, THEMES } from '../app/store';
import { Trash2, Coffee } from 'lucide-react';

export const History = () => {
  const dispatch = useDispatch();
  const { history, theme } = useSelector((state) => state.brew);
  const colors = THEMES[theme];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '24px', color: colors.text }}>Brew History</h1>
          <p style={{ margin: 0, fontSize: '14px', color: colors.muted }}>
            Review past coffee extractions saved in this session.
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={() => dispatch(clearHistory())}
            style={{
              padding: '8px 14px',
              backgroundColor: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '10px',
              color: '#D32F2F',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Clear All
          </button>
        )}
      </div>

      {/* List */}
      {history.length === 0 ? (
        <div
          style={{
            backgroundColor: colors.card,
            padding: '40px 20px',
            borderRadius: '16px',
            border: `1px solid ${colors.border}`,
            textAlign: 'center',
            color: colors.muted,
          }}
        >
          <Coffee size={36} style={{ marginBottom: '10px', opacity: 0.5 }} />
          <p style={{ margin: 0, fontSize: '15px' }}>No brews recorded yet. Start brewing from Dashboard!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {history.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: colors.card,
                padding: '16px 20px',
                borderRadius: '14px',
                border: `1px solid ${colors.border}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <strong style={{ fontSize: '16px', color: colors.text, display: 'block' }}>
                  {item.name}
                </strong>
                <span style={{ fontSize: '13px', color: colors.muted }}>
                  Duration: {item.time} • Brewed at {item.date}
                </span>
              </div>
              <button
                onClick={() => dispatch(deleteHistoryItem(item.id))}
                title="Delete this record"
                style={{
                  background: 'none',
                  border: 'none',
                  color: colors.muted,
                  cursor: 'pointer',
                  padding: '6px',
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
