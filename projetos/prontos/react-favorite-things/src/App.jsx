import { useEffect, useRef, useSyncExternalStore } from 'react'
import { ThemeProvider } from 'styled-components'
import MovieList from './components/MovieList.jsx'
import AnimatedList from './components/AnimatedList.jsx'
import SeriesList from './components/SeriesList.jsx'
import GamesList from './components/GamesList.jsx'
import BooksList from './components/BooksList.jsx'
import { Container, Header, Title, Subtitle, Nav, NavBrand, NavLinks, NavLink, CategoryStage, CategoryGrid, CategoryTile, CategoryName, CategoryBlurb, Oneko } from './components/ui'
import { pages, useRoute, href } from './router.js'
import GlobalStyle from './styles/GlobalStyle.js'
import { lightTheme, darkTheme } from './styles/theme.js'

const darkQuery = '(prefers-color-scheme: dark)'

const lists = {
  '/movies': MovieList,
  '/animated': AnimatedList,
  '/series': SeriesList,
  '/games': GamesList,
  '/books': BooksList,
}

function Home() {
  const stageRef = useRef(null)

  return (
    <>
      <Header>
        <Title>Favorite Things</Title>
        <Subtitle>Welcome to my favorite things page!</Subtitle>
      </Header>

      <CategoryStage ref={stageRef}>
        <CategoryGrid>
          {pages.slice(1).map((page, i) => (
            <li key={page.path}>
              <CategoryTile href={href(page.path)} $index={i}>
                <CategoryName>{page.label}</CategoryName>
                <CategoryBlurb>{page.blurb}</CategoryBlurb>
              </CategoryTile>
            </li>
          ))}
        </CategoryGrid>
        <Oneko stageRef={stageRef} />
      </CategoryStage>
    </>
  )
}

function subscribeToColorScheme(onChange) {
  const media = window.matchMedia(darkQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function App() {
  const prefersDark = useSyncExternalStore(subscribeToColorScheme, () => window.matchMedia(darkQuery).matches)
  const route = useRoute()
  const page = pages.find((p) => p.path === route)
  const List = lists[route]

  // each page starts at the top, with its own tab title
  useEffect(() => {
    window.scrollTo(0, 0)
    // on small screens the menu scrolls sideways: bring the current page's link into view
    document.querySelector('nav [aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
    document.title = page.title ? `${page.label} · Favorite Things` : 'Favorite Things'
  }, [page])

  return (
    <ThemeProvider theme={prefersDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Container>
        <Nav aria-label="Main">
          <NavBrand href={href('/')}>Favorite Things</NavBrand>
          <NavLinks>
            {pages.map((p) => (
              <li key={p.path}>
                <NavLink href={href(p.path)} aria-current={p.path === route ? 'page' : undefined}>
                  {p.label}
                </NavLink>
              </li>
            ))}
          </NavLinks>
        </Nav>

        {/* key remounts the page so its cards animate in again */}
        <main key={route}>{List ? <List /> : <Home />}</main>
      </Container>
    </ThemeProvider>
  )
}

export default App
