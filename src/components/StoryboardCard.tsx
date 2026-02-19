import { Paper, Box, Typography, Grid } from '@mui/material'

interface StoryboardCardProps {
  image: string
  title: string
  description: string
}

export const StoryboardCard = ({ image, title, description }: StoryboardCardProps) => (
  <Grid item xs={12} md={4}>
    <Paper sx={{ p: 2 }}>
      <Box sx={{ width: '100%', height: '100%', bgcolor: 'grey.800', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
        <Box component="img" src={image} alt="Ant Hill Storyboard" sx={{ width: '100%', mb: 4 }} />
      </Box>
      <Typography variant="h6" color="primary">{title}</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        {description}
      </Typography>
    </Paper>
  </Grid>
)
