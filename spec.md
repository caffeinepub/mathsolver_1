# Street Runner

## Current State
Project has a MathSolver app with basic backend. We need to replace/add a full 2D endless runner game inspired by Subway Surfers.

## Requested Changes (Diff)

### Add
- Full 2D endless runner game playable in the browser
- Player character that runs automatically and can jump/slide/move lanes
- Randomly generated obstacles (barriers, trains, cones) in 3 lanes
- Collectible coins with score tracking
- Increasing speed/difficulty over time
- Game over screen with score display and restart
- Touch and keyboard controls (arrow keys / swipe)
- Animated background with scrolling city/urban scenery
- High score tracking (stored in backend)

### Modify
- Replace math solver UI with the game UI

### Remove
- Math solver functionality

## Implementation Plan
1. Generate Motoko backend to store high scores per player
2. Build Canvas-based 2D endless runner game in React/TypeScript
   - 3-lane system with player movement (left/right)
   - Jump and slide mechanics
   - Obstacle spawning with collision detection
   - Coin collection and scoring
   - Scrolling parallax city background
   - Game loop with requestAnimationFrame
   - Increasing difficulty curve
3. Game UI: start screen, HUD (score/lives), game over screen
4. Wire high score backend to frontend
