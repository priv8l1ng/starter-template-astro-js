import { style } from '@vanilla-extract/css';

export const buttonStyle = style({
    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)',
    ':hover': {
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 20px rgba(99, 102, 241, 0.4)',
    },
    ':active': {
        transform: 'translateY(1px)',
        boxShadow: '0 2px 10px rgba(99, 102, 241, 0.3)',
    }
});

export const titleGradient = style({
    background: 'linear-gradient(to right, #818cf8, #c084fc, #f472b6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent',
});
