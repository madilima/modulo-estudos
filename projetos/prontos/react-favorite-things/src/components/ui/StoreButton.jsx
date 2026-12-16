import styled from 'styled-components'
import LinkButton from './LinkButton.js'

// brand colors, adjusted where needed so the white label stays readable
const stores = {
  playstation: { label: 'Buy on PlayStation', color: '#0070d1' },
  xbox: { label: 'Buy on Xbox', color: '#107c10' },
  steam: { label: 'Buy on Steam', color: '#2a475e' },
  battlenet: { label: 'Play on Battle.net', color: '#0074e0' },
  appstore: { label: 'Get on App Store', color: '#000' },
  googleplay: { label: 'Get on Google Play', color: '#01785a' },
}

const StyledStoreButton = styled(LinkButton)`
  /* plain brand color: replaces LinkButton's gradient */
  background: ${({ $color }) => $color};
  color: #fff;
  /* keeps dark brand colors (Steam, Apple) visible on the dark theme; inset so it doesn't change the size */
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;

  /* a white shine that sweeps across on hover */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%);
    transform: translateX(-120%);
    transition: transform ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.2), 0 10px 22px -10px rgba(0, 0, 0, 0.6);
  }

  &:hover::after {
    transform: translateX(120%);
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      display: none;
    }
  }
`

function StoreButton({ store, href }) {
  const { label, color } = stores[store]

  return (
    <StyledStoreButton $color={color} href={href} target="_blank" rel="noreferrer">
      {label}
    </StyledStoreButton>
  )
}

export default StoreButton
