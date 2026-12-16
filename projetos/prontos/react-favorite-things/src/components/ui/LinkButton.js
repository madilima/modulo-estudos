import styled from 'styled-components'
import { calm } from '../../styles/motion.js'

// a link that looks like a button
const LinkButton = styled.a`
  display: inline-flex;
  margin-top: 15px;
  background: ${({ theme }) => theme.gradientPop};
  background-size: 200% auto;
  color: ${({ theme }) => theme.accentText};
  text-decoration: none;
  border: none;
  padding: 10px 20px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: 5px;
  box-shadow: 0 4px 14px -6px ${({ theme }) => theme.accentGlow};
  transition:
    transform ${({ theme }) => `${theme.durationQuick} ${theme.easingBounce}`},
    box-shadow ${({ theme }) => `${theme.durationQuick} ${theme.easingOut}`},
    background-position ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`};

  &:hover {
    background-position: 100% center;
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 12px 26px -8px ${({ theme }) => theme.accentGlow};
  }

  &:active {
    transform: translateY(0) scale(0.97);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.focusRing};
    outline-offset: 3px;
  }

  ${calm}
`

export default LinkButton
