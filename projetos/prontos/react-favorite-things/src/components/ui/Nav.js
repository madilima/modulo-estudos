import styled from 'styled-components'
import { calm, gradientText } from '../../styles/motion.js'

const mobile = '@media (max-width: 640px)'

// sticky bar with a frosted background so content scrolls underneath
export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 24px;
  background: ${({ theme }) => theme.navBg};
  backdrop-filter: saturate(1.4) blur(14px);
  -webkit-backdrop-filter: saturate(1.4) blur(14px);
  border-bottom: 1px solid ${({ theme }) => theme.border};

  ${mobile} {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
    padding: 10px 16px;
  }
`

export const NavBrand = styled.a`
  font-size: 1.1rem;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
  ${gradientText}
  padding-bottom: 0;

  ${mobile} {
    text-align: center;
  }
`

// scrolls sideways on small screens instead of wrapping
export const NavLinks = styled.ul`
  display: flex;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
  overflow-x: auto;
  scrollbar-width: none;

  /* fade the edges on small screens to hint that the menu scrolls */
  ${mobile} {
    mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent);
    padding-inline: 8px;
  }

  &::-webkit-scrollbar {
    display: none;
  }
`

export const NavLink = styled.a`
  display: block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  transition:
    transform ${({ theme }) => `${theme.durationQuick} ${theme.easingBounce}`},
    color ${({ theme }) => theme.durationQuick},
    background-color ${({ theme }) => theme.durationQuick};

  &:hover {
    color: ${({ theme }) => theme.textH};
    background-color: ${({ theme }) => theme.border};
    transform: translateY(-2px);
  }

  &[aria-current='page'] {
    color: ${({ theme }) => theme.accentText};
    background: ${({ theme }) => theme.gradientPop};
    box-shadow: 0 6px 16px -8px ${({ theme }) => theme.accentGlow};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.focusRing};
    outline-offset: 2px;
  }

  ${calm}
`
