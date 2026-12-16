import { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  html {
    font: 18px/145% ${({ theme }) => theme.font};
    letter-spacing: 0.18px;
    color-scheme: light dark;
    color: ${({ theme }) => theme.text};
    background: ${({ theme }) => theme.pageBg};
    background-attachment: fixed;
    min-height: 100%;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    @media (max-width: 1024px) {
      font-size: 16px;
    }
  }

  body {
    margin: 0;
  }
`

export default GlobalStyle
