🎮 Tic-Tac-Toe — React 18 + Vite

A beautifully animated, modern, fully responsive Tic-Tac-Toe game built in React.

📌 Overview

This project is a modern re-imagining of the classic Tic-Tac-Toe game — built from scratch using React 18, Vite, functional components, React Hooks, and clean modular CSS.

It features:

Beautiful glassmorphism UI

Smooth animations for X/O

Confetti celebration on win

Modal popup for “Winner” or “Draw”

Highlighted winning line

Fully responsive layout

Keyboard support (playable via keyboard)

Reset + “Play Again” + R key shortcut

Clean, friendly codebase anyone can read

This project was built step-by-step as a learning exercise to master React fundamentals while building something visually impressive.

🚀 Tech Stack

React 18 (functional components + hooks)

Vite (blazing-fast bundler & dev server)

CSS3 (glassmorphism, gradients, animations)

JavaScript (ES6+)

No external UI libraries — all UI, animations, and effects are handcrafted.

🗂️ Project Structure
src/
│── App.jsx      # main React component & game logic
│── App.css      # complete styles (glassmorphism, animations, modal, confetti)
│── main.jsx     # React entry point
└── index.html   # root HTML file

🧠 How the Game Works
1️⃣ Board Representation

The game board is stored as:

Array(9).fill(null)


The indexes correspond to:

0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8


Each index contains:

null → empty

'X' or 'O' → player move

2️⃣ Player Turns

The variable:

const [xIsNext, setXIsNext] = useState(true)


determines whose turn it is.

true → X plays

false → O plays

After every valid move:

setXIsNext(!xIsNext)

3️⃣ Winner Detection

A perfect winner function checks all 8 possible winning combinations:

[0,1,2], [3,4,5], [6,7,8],  // rows  
[0,3,6], [1,4,7], [2,5,8],  // columns  
[0,4,8], [2,4,6]            // diagonals


It returns:

{
  player: 'X' or 'O',
  line: [a, b, c] // winning indexes
}


This allows:

showing the winner

highlighting the winning squares

triggering confetti

4️⃣ Preventing Invalid Moves

The click handler protects game rules:

if (winner) return        // game ended
if (board[i]) return      // already filled


Clean and predictable.

5️⃣ End of Game → Modal
When the game finishes (win or draw), a modal appears:
Displays the result
Shows “Play Again”
Keyboard-focus automatically moves to the Play Again button (accessibility)

6️⃣ Reset Behavior
Resetting the game:
Clears board
Resets turn to X
Stops confetti
Closes modal
Focuses the first square (keyboard friendly)
Plays a tiny “reset flash” animation on the board
You can also press R to instantly restart

🎨 UI & UX Features
✨ Glassmorphism

Textures + gradients create a soft, modern glass effect.

🎉 Confetti Animation

A lightweight, zero-library confetti implementation using CSS and dynamic <span> pieces.

🟥 Winning Highlights

Winning line squares get elevated + glowed with accent shadows.

🔔 Modal Popups

Beautiful, centered modal with fade-in animation
(“🎉 X wins!” or “🤝 Draw”).

⚡ Responsive

Board scales beautifully on:
Mobile
Tablet
Desktop

♿ Accessibility
Focus rings
ARIA labels
Keyboard playable
Reduced-motion support
AutoFocus on modal actions

This is exactly how professional front-end engineers consider UX.

🛠️ How to Run Locally
1. Create the project
npm create vite@latest my-tic-tac-toe --template react

2. Install dependencies
cd my-tic-tac-toe
npm install

3. Start dev server
npm run dev


Open the URL Vite gives you (usually http://localhost:5173).

📦 Production Build
npm run build
npm run preview

🔮 What I Learned Building This

This project helped me master:

✔ React component structure
✔ Props & reusable components
✔ useState & useEffect
✔ Immutability & clean updates
✔ Winner detection logic
✔ Modal + confetti effects
✔ Responsiveness & animations
✔ Accessibility best practices
✔ Managing game lifecycle
✔ Clean, maintainable code

This was more than just a simple game —
it was a full UI/logic/troubleshooting exercise that leveled up my real-world React skills.

🏁 Final Thoughts

This project isn’t just Tic-Tac-Toe:
It’s a demo of modern front-end skills — design, animations, logic, state management, and user experience.

Perfect for:

GitHub portfolio
College submission
Resume projects
React practice