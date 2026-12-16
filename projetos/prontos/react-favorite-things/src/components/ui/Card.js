import styled from 'styled-components'
import { rise, calm, gradientText } from '../../styles/motion.js'

const mobile = '@media (max-width: 640px)'

export const Card = styled.div`
  display: flex;
  gap: 24px;
  align-items: flex-start;
  padding-bottom: 30px;
  margin-bottom: 30px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  animation: ${rise} ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`} both;

  /* stagger the entrance of the first few cards */
  &:nth-child(2) { animation-delay: 80ms; }
  &:nth-child(3) { animation-delay: 160ms; }
  &:nth-child(4) { animation-delay: 240ms; }

  ${calm}

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }

  ${mobile} {
    flex-direction: column;
    align-items: center;
  }
`

export const CardMedia = styled.div`
  /* keep the image above the text even on cards where it sits on the right */
  ${mobile} {
    order: -1;
  }
`

// $round: circular cover (games) instead of a poster (movies)
export const CardImage = styled.img`
  width: 220px;
  height: ${({ $round }) => ($round ? '220px' : '320px')};
  flex-shrink: 0;
  object-fit: cover;
  display: block;
  box-shadow: ${({ theme }) => theme.shadow};
  border-radius: ${({ $round }) => ($round ? '50%' : '15px 0 15px 0')};
  transition:
    transform ${({ theme }) => `${theme.durationSlow} ${theme.easingBounce}`},
    box-shadow ${({ theme }) => `${theme.durationSlow} ${theme.easingOut}`};

  /* lift and tilt when the card is hovered: posters lean, round covers spin a little */
  ${Card}:hover & {
    transform: translateY(-6px) rotate(${({ $round }) => ($round ? '6deg' : '-1.5deg')}) scale(1.03);
    box-shadow: ${({ theme }) => theme.shadow}, 0 18px 40px -12px ${({ theme }) => theme.accentGlow};
  }

  ${calm}

  ${mobile} {
    width: 180px;
    height: ${({ $round }) => ($round ? '180px' : '262px')};
  }
`

export const CardBody = styled.div``

export const CardTitle = styled.h3`
  font-size: 1.5rem;
  margin-top: 0;
  margin-bottom: 35px;
  text-transform: uppercase;
  display: inline-block;
  ${gradientText}
`

// row of buttons; vertical spacing between wrapped rows comes from each button's margin-top
export const CardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 10px;
`

export const CardText = styled.p`
  font-size: 1rem;
  margin-bottom: 15px;
  line-height: 1.5;
  text-align: left;
`
