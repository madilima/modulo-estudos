import styled from 'styled-components'
import { rise, shift, float, calm, gradientText } from '../../styles/motion.js'

export const Container = styled.div`
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid ${({ theme }) => theme.border};
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  background: ${({ theme }) => theme.surface};
  /* clip, not hidden, so the sticky Nav keeps working */
  overflow-x: clip;
  isolation: isolate;
`

export const Header = styled.header`
  padding: 32px 24px 0;
  position: relative;

  /* two soft glows floating behind the title */
  &::before,
  &::after {
    content: '';
    position: absolute;
    z-index: -1;
    border-radius: 50%;
    filter: blur(48px);
    opacity: 0.45;
    animation: ${float} 9s ${({ theme }) => theme.easingOut} infinite;
    pointer-events: none;
  }

  &::before {
    width: 260px;
    height: 260px;
    top: -90px;
    left: 12%;
    background: ${({ theme }) => theme.accent};
  }

  &::after {
    width: 220px;
    height: 220px;
    top: -60px;
    right: 14%;
    background: ${({ theme }) => theme.popOrange};
    animation-delay: -4s;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before,
    &::after {
      animation: none;
    }
  }
`

export const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 800;
  letter-spacing: -0.5px;
  ${gradientText}
  /* rise in once, then keep the gradient drifting */
  animation:
    ${rise} ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`} both,
    ${shift} 6s linear infinite;
  ${calm}
`

export const Subtitle = styled.p`
  font-size: 1rem;
  margin-bottom: 15px;
  line-height: 1.5;
  animation: ${rise} ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`} 120ms both;
  ${calm}
`
