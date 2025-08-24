// ts-ignore
"use client"
import { useState, useEffect, useCallback, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
// import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"
import Confetti from "react-confetti"
import useWindowSize from "react-use/lib/useWindowSize"

type Tile = {
  id: number
  value: number
  mergedFrom?: Tile[]
}

type Grid = (Tile | null)[][]

const GRID_SIZE = 4
const CELL_SIZE = 20
// const CELL_GAP = 2

const Game2048 = () => {
  const [grid, setGrid] = useState<Grid>([])
  const [score, setScore] = useState(0)
  const [isWon, setIsWon] = useState(false)
  const [gameOver, setGameOver] = useState(false)  // Renamed state
//   const { toast } = useToast()
  const { width, height } = useWindowSize()
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    resetGame()
  }, [])

  const resetGame = () => {
    const newGrid = Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(null))
    addRandomTile(newGrid)
    addRandomTile(newGrid)
    setGrid(newGrid)
    setScore(0)
    setIsWon(false)
    setGameOver(false)  // Reset state on game reset
  }

    const addRandomTile = useCallback((grid: Grid): boolean => {
    const availableCells = []
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (!grid[i][j]) {
          availableCells.push({ i, j })
        }
      }
    }
    if (availableCells.length > 0) {
      const { i, j } = availableCells[Math.floor(Math.random() * availableCells.length)]
      grid[i][j] = { 
        id: Math.random(), 
        value: Math.random() < 0.9 ? 2 : 4 
      }
      return true
    }
    return false
  }, [])

const deepCloneGrid = (grid: Grid): Grid => {
    return grid.map(row => 
      row.map(tile => tile ? { ...tile } : null)
    )
  }

  const hasReached2048 = (grid: Grid): boolean => {
    return grid.some(row => 
      row.some(tile => tile && tile.value === 2048)
    )
  }

  const moveTiles = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      if (gameOver) return;

      let moved = false
      let scoreIncrease = 0
      const newGrid = deepCloneGrid(grid)
      
      // Reset merged state for all tiles
      for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
          if (newGrid[i][j]) {
            newGrid[i][j]!.mergedFrom = undefined
          }
        }
      }
  
      const move = (i: number, j: number, di: number, dj: number) => {
        const tile = newGrid[i][j]
        if (!tile) return false
      
        let newI = i + di
        let newJ = j + dj
        let hasMoved = false

        while (newI >= 0 && newI < GRID_SIZE && newJ >= 0 && newJ < GRID_SIZE) {
          const nextTile = newGrid[newI][newJ]
          
          if (!nextTile) {
            // Move to empty cell
            newGrid[newI][newJ] = tile
            newGrid[i][j] = null
            i = newI
            j = newJ
            hasMoved = true
            moved = true
          } else if (nextTile.value === tile.value && !nextTile.mergedFrom) {
            // Merge tiles
            const newValue = tile.value * 2
            newGrid[newI][newJ] = {
              id: Math.random(),
              value: newValue,
              mergedFrom: [tile, nextTile],
            }
            newGrid[i][j] = null
            scoreIncrease += newValue
            moved = true
            
            // Check for win condition (2048)
            if (newValue === 2048 && !isWon) {
              setIsWon(true)
            }
            
            return true
          } else {
            // Can't move further
            break
          }
          
          newI += di
          newJ += dj
        }
        
        return hasMoved
      }
  
      // Process moves based on direction
      const processDirection = () => {
        if (direction === "up") {
          for (let j = 0; j < GRID_SIZE; j++) {
            for (let i = 1; i < GRID_SIZE; i++) {
              move(i, j, -1, 0)
            }
          }
        } else if (direction === "down") {
          for (let j = 0; j < GRID_SIZE; j++) {
            for (let i = GRID_SIZE - 2; i >= 0; i--) {
              move(i, j, 1, 0)
            }
          }
        } else if (direction === "left") {
          for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 1; j < GRID_SIZE; j++) {
              move(i, j, 0, -1)
            }
          }
        } else if (direction === "right") {
          for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = GRID_SIZE - 2; j >= 0; j--) {
              move(i, j, 0, 1)
            }
          }
        }
      }
      
      processDirection()
  
      if (moved) {
        const newGridWithTile = deepCloneGrid(newGrid)
        const tileAdded = addRandomTile(newGridWithTile)
        
        // Only update state if the move was valid
        setGrid(newGridWithTile)
        if (scoreIncrease > 0) {
          setScore(prev => prev + scoreIncrease)
        }
        
        // Check for game over after a valid move
        if (isGameOver(newGridWithTile)) {
          setGameOver(true)
        }
      }
    },
    [grid, isWon, gameOver, addRandomTile]
  )
  
  const isGameOver = (grid: Grid) => {
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (!grid[i][j]) return false
        if (
          (i < GRID_SIZE - 1 && grid[i][j]?.value === grid[i + 1][j]?.value) ||
          (j < GRID_SIZE - 1 && grid[i][j]?.value === grid[i][j + 1]?.value)
        ) {
          return false
        }
      }
    }
    return true
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault()
        moveTiles(e.key.replace("Arrow", "").toLowerCase() as "up" | "down" | "left" | "right")
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [moveTiles])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return

    const touchEnd = {
      x: e.changedTouches[0].clientX,
      y: e.changedTouches[0].clientY,
    }

    const dx = touchEnd.x - touchStartRef.current.x
    const dy = touchEnd.y - touchStartRef.current.y

    if (Math.abs(dx) > Math.abs(dy)) {
      moveTiles(dx > 0 ? "right" : "left")
    } else {
      moveTiles(dy > 0 ? "down" : "up")
    }

    touchStartRef.current = null
  }

  const getTileColor = (value: number) => {
    const colors: { [key: number]: string } = {
      2: "bg-gradient-to-br from-blue-400 to-blue-500",
      4: "bg-gradient-to-br from-green-400 to-green-500",
      8: "bg-gradient-to-br from-purple-400 to-purple-500",
      16: "bg-gradient-to-br from-pink-400 to-pink-500",
      32: "bg-gradient-to-br from-red-400 to-red-500",
      64: "bg-gradient-to-br from-yellow-400 to-yellow-500",
      128: "bg-gradient-to-br from-indigo-400 to-indigo-500",
      256: "bg-gradient-to-br from-teal-400 to-teal-500",
      512: "bg-gradient-to-br from-cyan-400 to-cyan-500",
      1024: "bg-gradient-to-br from-amber-400 to-amber-500",
      2048: "bg-gradient-to-br from-fuchsia-400 to-fuchsia-500",
    }
    return colors[value] || "bg-gradient-to-br from-rose-400 to-rose-500"
  }

  return (
    <Card
      className="p-6 bg-white/90 border border-gray-200 shadow-2xl rounded-2xl overflow-hidden relative backdrop-blur-sm"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiNmOGY5ZmEiLz48cGF0aCBkPSJNMCAyMEg0ME0yMCA0MFYwIiBzdHJva2U9IiNlNmU3ZTgiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-30"></div>
      <div className="relative z-10 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            2048
          </h1>
          <p className="text-sm text-gray-600">Combine the numbers to reach 2048!</p>
        </div>
        <div className="text-right space-y-2">
          <div className="relative overflow-hidden px-5 py-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <p className="text-xs font-medium text-blue-100 mb-1">SCORE</p>
            <div className="text-2xl font-extrabold text-white drop-shadow-md">{score}</div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="absolute -top-2 -left-2 w-8 h-8 bg-pink-400 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
          </div>
          <Button 
            onClick={resetGame} 
            className={cn(
              "relative overflow-hidden group px-6 py-3 rounded-xl text-base font-extrabold",
              "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500",
              "hover:from-blue-600 hover:via-purple-600 hover:to-pink-600",
              "text-white shadow-xl hover:shadow-2xl",
              "transition-all duration-300 transform hover:-translate-y-0.5",
              "before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent",
              "before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300"
            )}
          >
            New Game
          </Button>
        </div>
      </div>
      <div
        className="grid gap-3 bg-gray-100 p-3 rounded-xl shadow-inner relative z-10 border border-gray-200"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}vmin)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, ${CELL_SIZE}vmin)`,
        }}
      >
        {grid.flat().map((tile, index) => (
          <motion.div
            key={index}
            className={cn(
              "flex items-center justify-center rounded-xl shadow-lg font-extrabold transition-all duration-200 transform hover:scale-105",
              tile ? `${getTileColor(tile.value)} text-white` : "bg-white border border-gray-100 shadow-sm",
              tile && "text-shadow"
            )}
            initial={{ scale: tile?.mergedFrom ? 0 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <AnimatePresence>
              {tile && (
                <motion.div
                  key={tile.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className={cn(
                    "w-full h-full flex items-center justify-center",
                    "text-3xl md:text-4xl font-black",
                    "drop-shadow-lg",
                    "text-white"
                  )}
                >
                  {tile.value}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      {isWon && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <Card className="p-6 bg-[#1E1E1E] border-gray-700 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-4">Congratulations! You won!</h2>
            <div className="flex justify-between">
              <Button onClick={() => setIsWon(false)} variant="secondary">
                Continue
              </Button>
              <Button onClick={resetGame} variant="secondary">
                Restart
              </Button>
            </div>
          </Card>
          <Confetti width={width} height={height} />
        </div>
      )}
      {gameOver && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative w-full max-w-md"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-75 blur-lg"></div>
            <Card className="relative bg-white/95 backdrop-blur-lg border-0 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10"></div>
              <div className="relative p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-pink-500 mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
                    <path d="M12 2v8"></path>
                    <path d="m3 3 18 18"></path>
                  </svg>
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-2 bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-600">
                  Game Over!
                </h2>
                <p className="text-gray-600 mb-6">
                  You scored <span className="font-bold text-gray-900">{score}</span> points
                </p>
                <Button 
                  onClick={resetGame} 
                  className="relative overflow-hidden group w-full py-6 text-base font-bold rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <span className="relative z-10">Play Again</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </div>
            </Card>
          </motion.div>
          <Confetti 
            width={width} 
            height={height} 
            colors={["#EF4444", "#EC4899", "#8B5CF6", "#3B82F6"]} 
            gravity={0.2}
            recycle={false}
            numberOfPieces={100}
          />
        </div>
      )}
    </Card>
  )
}

export default Game2048

