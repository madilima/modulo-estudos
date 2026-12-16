import styled from 'styled-components'

export const Section = styled.section`
  padding: 8px 24px 40px;
  text-align: left;
`

export const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-top: 48px;
  margin-bottom: 40px;
  padding-bottom: 12px;
  border-bottom: 2px solid ${({ theme }) => theme.accentBorder};
  color: ${({ theme }) => theme.textH};
`
