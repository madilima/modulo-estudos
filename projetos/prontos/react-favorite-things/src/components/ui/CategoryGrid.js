import styled from 'styled-components'
import { rise, calm } from '../../styles/motion.js'

// positioned wrapper so Oneko can walk on top of the grid
export const CategoryStage = styled.div`
  position: relative;
`

export const CategoryGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin: 40px 0 0;
  padding: 8px 24px 48px;
  list-style: none;
  text-align: left;

  /* staircase on wide screens: each tile spans two columns and steps one column right and one row down */
  @media (min-width: 900px) {
    grid-template-columns: repeat(6, 1fr);

    ${[1, 2, 3, 4, 5].map((n) => `& > li:nth-child(${n}) { grid-column: ${n} / span 2; grid-row: ${n}; }`).join('\n')}
  }
`

// gradient border: the padding-box layer is the tile, the border-box layer shows through the border
export const CategoryTile = styled.a`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  box-sizing: border-box;
  padding: 24px;
  border: 2px solid transparent;
  border-radius: 15px 0 15px 0;
  background:
    linear-gradient(${({ theme }) => theme.bg}, ${({ theme }) => theme.bg}) padding-box,
    ${({ theme }) => theme.gradientPop} border-box;
  color: ${({ theme }) => theme.text};
  text-decoration: none;
  box-shadow: ${({ theme }) => theme.shadow};
  animation: ${rise} ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`} both;
  animation-delay: ${({ $index = 0 }) => $index * 70}ms;
  transition:
    transform ${({ theme }) => `${theme.durationSlow} ${theme.easingBounce}`},
    box-shadow ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`};

  &:hover {
    transform: translateY(-6px) rotate(-1deg);
    box-shadow: ${({ theme }) => theme.shadow}, 0 18px 40px -12px ${({ theme }) => theme.accentGlow};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.focusRing};
    outline-offset: 3px;
  }

  ${calm}
`

export const CategoryName = styled.span`
  font-size: 1.2rem;
  white-space: nowrap;
  font-weight: 800;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textH};

  /* the arrow nudges right when the tile is hovered */
  &::after {
    content: ' \\2192'; /* → */
    display: inline-block;
    color: ${({ theme }) => theme.accent};
    transition: transform ${({ theme }) => `${theme.durationQuick} ${theme.easingBounce}`};
  }

  ${CategoryTile}:hover &::after {
    transform: translateX(6px);
  }
`

export const CategoryBlurb = styled.span`
  font-size: 1rem;
  line-height: 1.5;
`
