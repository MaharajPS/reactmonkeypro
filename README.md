# 🐒 Monkey Rush Game - React Only

A fun and addictive arcade game built entirely in **React** (No backend needed!)

## 🎮 Game Features

- **🐒 Control Your Monkey** - Move across 3 lanes to avoid obstacles
- **🥥 Dodge Coconuts** - Avoid incoming coconuts or game over!
- **💰 Collect Coins** - Gather coins to boost your score
- **📈 Progressive Difficulty** - Speed increases with each level
- **⌨️ Responsive Controls** - Use arrow keys or click buttons

## 🎯 How to Play

1. **Move Left/Right** using arrow keys or buttons
2. **Collect coins** 💰 to increase your score
3. **Avoid coconuts** 🥥 at all costs
4. **Level up** every 100 points
5. Game gets faster with each level!

## 🚀 Quick Start

### Install Dependencies
```bash
cd Monkeytrackgame
npm install
```

### Run the Game
```bash
npm start
```

The game will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 📊 Game Mechanics

| Item | Effect |
|------|--------|
| 💰 Coin | +10 points |
| 🥥 Coconut | Game Over |
| Level Up | Every 100 points, speed +1 |

## 🎯 Scoring System

- Collect 1 coin = 10 points
- Collect 10 coins = 100 points → Level Up!
- Each level increases the speed of obstacles and coins

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Styling**: CSS3 with animations
- **Game Logic**: React Hooks (useState, useEffect, useRef)
- **No Backend Required**: Completely client-side

## 📁 Project Structure

```
Monkeytrackgame/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── MonkeyGame.js       (Main game component)
│   │   └── MonkeyGame.css      (Game styles)
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎮 Controls

- **⬅️ Arrow Left / LEFT Button** - Move left
- **➡️ Arrow Right / RIGHT Button** - Move right
- **Spacebar** - (Optional) Can be added for pause feature

## 🎨 Animations

- 🐒 Monkey floats up and down smoothly
- 💰 Coins spin as they fall
- 🥥 Coconuts bounce slightly
- Smooth transitions for all movements

## 🐛 Bugs Fixed

✅ Collision detection working properly
✅ Coin collection adds to score immediately
✅ Level progression triggers at correct thresholds
✅ Speed increases with each level
✅ All objects spawn and move smoothly

## 📝 Future Enhancements

- Sound effects (collision, coin collection)
- Leaderboard/High scores
- Different game modes (Time Attack, Endless)
- Power-ups (Shield, Slow-motion)
- Mobile touch controls

## 🤝 Contributing

Feel free to fork and improve the game!

## 📄 License

MIT License - Free to use and modify

---

**Enjoy the game! 🎮🐒💰**
