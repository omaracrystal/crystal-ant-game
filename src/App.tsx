import { Container, Typography, Grid } from '@mui/material'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { StoryboardCard } from './components/StoryboardCard'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#4fc3f7' },
  },
})

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <Header />
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h5" gutterBottom>Game Storyboard</Typography>
      <Grid container spacing={2}>
        <StoryboardCard
          image="/assets/images/sb_1.png"
          title="Menu Screen"
          description="Welcome to Ant Hill. Above is your character, a blue army ant! This is the Menu Screen. Your mission is to protect your ant hill from the invading ants: Red Ants, Fire, Crazy, Carpenter and Little Black Ants. You play for highest score! Each level builds on the previous one."
        />
        <StoryboardCard
          image="/assets/images/sb_2.png"
          title="First Level (25 points)"
          description="In the first level you have your gun that never runs out of ammunition. The first type of ant that come towards your ant hill are worth 25 points. You must shoot at the pace they are worth 25 points when destroyed."
        />
        <StoryboardCard
          image="/assets/images/sb_3.png"
          title="Second Level (1500 points)"
          description="In the second level, after you gain 1500 points, another type of ant comes toward. This is the carpenter ant. They are worth 50 points. The first ants are still coming down. These guys are worth 50 points. When you hit any of the ants they explode and disappear."
        />
        <StoryboardCard
          image="/assets/images/sb_4.png"
          title="Third Level (3200 points)"
          description="Once you earn 3200 points, the ants invade! They are fast. Shoot them fast! Every time an ant enters your hill then you lose 25 points. You can still gain points by shooting ant hillside by firing the blue ants. As long as your ant hill meter has green, then you can keep playing points. Once it is red, game over."
        />
        <StoryboardCard
          image="/assets/images/sb_5.png"
          title="Game Over"
          description="Once you get +500 points, another ant joins the invading party. This is the CRAZY ant! The yellow guy runs in circles. He is worth 100 points. As time goes on more and more ants invade. It is so that you will never beat the game. The goal is to defend your ant hill and its worth 150 points. As time goes on more and more ants invade your hill but then again you play for highest score."
        />
        <StoryboardCard
          image="/assets/images/sb_8.png"
          title="Leaderboard"
          description="Compete for the top 10 high scores. Track your rank and see if you can become the King of Ant Hill!"
        />
      </Grid>
      <Footer />
    </Container>
  </ThemeProvider>
)

export default App
