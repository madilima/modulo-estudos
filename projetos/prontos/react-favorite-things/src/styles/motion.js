import { css, keyframes } from 'styled-components'

export const rise = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: none; }
`

export const shift = keyframes`
  to { background-position: 200% center; }
`

export const float = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(18px, -12px) scale(1.08); }
`

// turn motion off for people who ask their system for less of it
export const calm = css`
  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
`

// slowly drifting gradient text; line-height leaves room for descenders,
// since background-clip: text is clipped to the line box
export const gradientText = css`
  background: ${({ theme }) => theme.gradientTitle};
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  line-height: 1.15;
  padding-bottom: 0.08em;
  animation: ${shift} 6s linear infinite;
  ${calm}
`
