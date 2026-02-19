import { useEffect, useRef, useState } from 'react'
import { Box, Typography, Button } from '@mui/material'

interface Ant {
  x: number
  y: number
  speed: number
  color: string
  points: number
  image: HTMLImageElement
  isGood?: boolean
}

interface Bullet {
  x: number
  y: number
  angle: number
}

const ANT_TYPES = [
  { color: 'red', image: '/assets/images/red_ant.png', points: 25, speed: 0.3 },
  { color: 'tan', image: '/assets/images/tan_ant.png', points: 50, speed: 0.4 },
  { color: 'yellow', image: '/assets/images/yellow_ant.png', points: 100, speed: 0.5 },
  { color: 'pink', image: '/assets/images/pink_ant.png', points: 75, speed: 0.45 },
  { color: 'green', image: '/assets/images/green_ant.png', points: 150, speed: 0.6 },
  { color: 'blue', image: '/assets/images/blue_ant.png', points: 0, speed: 0.3, isGood: true },
]

export const Game2D = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(25)
  const [gameOver, setGameOver] = useState(false)
  const [hillHealth, setHillHealth] = useState(100)
  const antsRef = useRef<Ant[]>([])
  const bulletsRef = useRef<Bullet[]>([])
  const mouseXRef = useRef(400)
  const mouseYRef = useRef(300)
  const gunImageRef = useRef<HTMLImageElement>()
  const hillImageRef = useRef<HTMLImageElement>()
  const blueAntImageRef = useRef<HTMLImageElement>()
  const speedMultiplierRef = useRef(1)
  const gameStartTimeRef = useRef(Date.now())

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 800
    canvas.height = 600

    const gunImg = new Image()
    gunImg.src = '/assets/images/gun.png'
    gunImg.onload = () => {
      gunImageRef.current = gunImg
    }

    const hillImg = new Image()
    hillImg.src = '/assets/images/anthill_game.png'
    hillImg.onload = () => {
      hillImageRef.current = hillImg
    }

    const blueAntImg = new Image()
    blueAntImg.src = '/assets/images/blue_ant.png'
    blueAntImg.onload = () => {
      blueAntImageRef.current = blueAntImg
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseXRef.current = e.clientX - rect.left
      mouseYRef.current = e.clientY - rect.top
    }

    const handleClick = () => {
      const centerX = canvas.width / 2
      const centerY = canvas.height - 60
      const angle = Math.atan2(mouseYRef.current - centerY, mouseXRef.current - centerX)
      
      bulletsRef.current.push({ 
        x: centerX, 
        y: centerY,
        angle
      })
    }

    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('click', handleClick)

    const spawnAnt = () => {
      if (gameOver) return
      
      const elapsedMinutes = (Date.now() - gameStartTimeRef.current) / 60000
      speedMultiplierRef.current = 1 + Math.floor(elapsedMinutes / 5) * 0.5
      
      const spawnGoodAnt = Math.random() < 0.15
      
      let type
      if (spawnGoodAnt) {
        type = ANT_TYPES[5]
      } else {
        let availableTypes = [ANT_TYPES[0]]
        if (score >= 1500) availableTypes.push(ANT_TYPES[1])
        if (score >= 3200) availableTypes.push(ANT_TYPES[2], ANT_TYPES[3])
        if (score >= 3700) availableTypes.push(ANT_TYPES[4])
        type = availableTypes[Math.floor(Math.random() * availableTypes.length)]
      }
      
      const img = new Image()
      img.src = type.image
      
      antsRef.current.push({
        x: Math.random() * 750,
        y: 0,
        speed: type.speed * speedMultiplierRef.current,
        color: type.color,
        points: type.points,
        image: img,
        isGood: type.isGood,
      })
    }

    const gameLoop = () => {
      if (gameOver) return

      ctx.fillStyle = '#1a1a1a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (hillImageRef.current) {
        ctx.drawImage(hillImageRef.current, canvas.width / 2 - 40, canvas.height - 100, 80, 80)
      }

      if (blueAntImageRef.current) {
        ctx.drawImage(blueAntImageRef.current, canvas.width / 2 - 12.5, canvas.height - 80, 25, 40)
      }

      if (gunImageRef.current) {
        const centerX = canvas.width / 2
        const centerY = canvas.height - 60
        const angle = Math.atan2(mouseYRef.current - centerY, mouseXRef.current - centerX)
        
        ctx.save()
        ctx.translate(centerX, centerY)
        ctx.rotate(angle)
        ctx.drawImage(gunImageRef.current, 0, -10, 40, 20)
        ctx.restore()
      }

      antsRef.current = antsRef.current.filter((ant) => {
        ant.y += ant.speed

        if (ant.y > canvas.height - 100) {
          if (ant.isGood) {
            setHillHealth((prev) => Math.min(100, prev + 25))
          } else {
            setHillHealth((prev) => {
              const newHealth = prev - 25
              if (newHealth <= 0) setGameOver(true)
              return Math.max(0, newHealth)
            })
          }
          return false
        }

        if (ant.image.complete) {
          ctx.drawImage(ant.image, ant.x, ant.y, 25, 40)
        }

        return true
      })

      bulletsRef.current = bulletsRef.current.filter((bullet) => {
        bullet.x += Math.cos(bullet.angle) * 10
        bullet.y += Math.sin(bullet.angle) * 10

        ctx.fillStyle = '#4fc3f7'
        ctx.fillRect(bullet.x - 2, bullet.y - 2, 4, 4)

        let hit = false
        antsRef.current = antsRef.current.filter((ant) => {
          if (
            bullet.x > ant.x &&
            bullet.x < ant.x + 25 &&
            bullet.y > ant.y &&
            bullet.y < ant.y + 40
          ) {
            setScore((prev) => prev + ant.points)
            hit = true
            return false
          }
          return true
        })

        return bullet.x > 0 && bullet.x < canvas.width && bullet.y > 0 && bullet.y < canvas.height && !hit
      })

      ctx.fillStyle = '#4fc3f7'
      ctx.font = '20px Arial'
      ctx.fillText(`Score: ${score}`, 10, 30)
      
      const healthColor = hillHealth > 50 ? '#4caf50' : hillHealth > 25 ? '#ff9800' : '#f44336'
      ctx.fillStyle = healthColor
      ctx.fillRect(10, 50, hillHealth * 2, 20)
      ctx.strokeStyle = '#fff'
      ctx.strokeRect(10, 50, 200, 20)

      requestAnimationFrame(gameLoop)
    }

    const spawnInterval = setInterval(spawnAnt, 2000)
    gameLoop()

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('click', handleClick)
      clearInterval(spawnInterval)
    }
  }, [gameOver, score, hillHealth])

  const handleRestart = () => {
    setScore(25)
    setGameOver(false)
    setHillHealth(100)
    antsRef.current = []
    bulletsRef.current = []
    speedMultiplierRef.current = 1
    gameStartTimeRef.current = Date.now()
  }

  return (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <Typography variant="h4" gutterBottom>2D Ant Hill Game</Typography>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Move your mouse to aim, click to shoot!
      </Typography>
      <canvas
        ref={canvasRef}
        style={{
          border: '2px solid #4fc3f7',
          borderRadius: '8px',
          cursor: 'crosshair',
        }}
      />
      {gameOver && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="h5" color="error" sx={{ mb: 2 }}>
            Game Over! Final Score: {score}
          </Typography>
          <Button variant="contained" onClick={handleRestart}>
            Start Over
          </Button>
        </Box>
      )}
    </Box>
  )
}
