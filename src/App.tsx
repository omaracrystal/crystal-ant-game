import { Container, Tabs, Tab, Box } from '@mui/material'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { GameStoryboard } from './components/GameStoryboard'
import { Game2D } from './components/Game2D'
import { Game3D } from './components/Game3D'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#4fc3f7' },
  },
})

const App = () => {
  const [tab, setTab] = useState(0)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Tabs value={tab} onChange={(_, newValue) => setTab(newValue)} centered>
          <Tab label="Game Storyboard" />
          <Tab label="2D Game" />
          <Tab label="3D Game" />
        </Tabs>
        <Box sx={{ mt: 4 }}>
          {tab === 0 && <GameStoryboard />}
          {tab === 1 && <Game2D />}
          {tab === 2 && <Game3D />}
        </Box>
        <Footer />
      </Container>
    </ThemeProvider>
  )
}

export default App
