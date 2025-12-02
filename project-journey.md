🧠 My React Tic-Tac-Toe Journey

A complete beginner learning React from absolute zero.

🚀 Why I Started

I didn’t want to fall into “tutorial hell” anymore.
So instead of watching endless videos, I picked one project — Tic-Tac-Toe — and promised myself:

👉 “I will understand EVERY LINE, EVERY FILE, and EVERY DECISION.”

I forced myself to build it step-by-step, like a real developer.

This was the best decision I made.

🔥 Step 1 — Creating the Vite + React Project

Before this, I didn’t even know what Vite exactly did.

What I learned:

✔ Vite creates the basic structure

index.html (root)

main.jsx (entry)

App.jsx (my actual app)

App.css (styling)

✔ React uses functional components

Not classes — just functions that return UI.

✔ The browser doesn’t understand JSX

Vite + React’s build tools convert it to normal JS.

This step made me confident that I could create any modern React app from scratch.

🔥 Step 2 — Building a Beautiful Static Board

At first, I thought “It’s just a 3×3 grid, easy.”

I was wrong 😂 — designing it was harder than coding it.

What I learned:

✔ Grid layout (display: grid)

This made the board perfect.

✔ CSS variables

Made my design consistent (colors, glow, size).

✔ Clamp() for responsive design

My board works on mobile automatically.

✔ Hover effects

Gave the game a premium feel.

✔ Glassmorphism

Using gradients + shadows made it look modern.

This step taught me more CSS than any tutorial ever did.

🔥 Step 3 — Making Squares Clickable

This was where React clicked.

I used:

useState(Array(9).fill(null))


And suddenly I understood:

✔ State = UI

When I update the state → React updates the UI automatically.

✔ Immutability

Never modify arrays directly.
Always copy → update → set new array.

✔ Components re-render

Each click re-renders the board.

For the first time, I felt like
“Okay... this React thing actually makes sense.”

🔥 Step 4 — Game Logic & Player Turns

This step made me think logically.

✔ Alternate turns

Using a boolean xIsNext was elegant.

✔ Preventing illegal moves

I added checks:

Don’t play when square is filled

Don’t play after someone wins

✔ Derived values

isBoardFull and isDraw made logic clean.

✔ useEffect

React watches values and reacts.
This was new to me, but very powerful.

This step gave me confidence in handling interactive UI logic.

🔥 Step 5 — Winner Detection

This was my proudest moment.

I manually wrote all 8 winning combinations:

3 rows
3 columns
2 diagonals


The logic:

1️⃣ Check if the first cell is not null
2️⃣ Check if all three cells match

When it worked for the first time,
I literally said “OMG IT WORKS!” out loud 😂

I also learned:

✔ Functions can return rich objects

We returned { player, line }
so we could highlight the winning squares.

This made me realize how data structures shape UI.

🔥 Step 6 — Modal, Confetti & Winning Highlights

This is where my game started to feel professional.

I learned:

✔ How to build a modal

Not from a library — manually.

✔ Z-index, overlays, animations

CSS is not just styling — it's UX.

✔ Accessibility matters

Using ARIA labels, focus management, autoFocus.

✔ Confetti logic

I built random confetti pieces using simple spans + CSS keyframes.

This feature made my game “portfolio-quality.”

🔥 Step 7 — Polished Reset & UX

I realized a good UI is not just functionality.

So I added:

Reset flash animation

Focus returning to first square

Keyboard shortcut: R to reset

Play Again auto-focus

Clean state reset logic

This step taught me that small UX details = big user happiness.

🧠 Core Concepts I Truly Understood
🎯 React State

Controls everything.
UI = a function of state.

🎯 React Rendering

Only updates what changes.
Fast and efficient.

🎯 Immutability

Makes state predictable.

🎯 useEffect

Lets React react to changes.

🎯 Component composition

Breaking UI into small pieces is simpler and cleaner.

🎯 CSS & UI polish

Good UI transforms even simple apps.

🎉 Final Feelings

I didn’t just learn React —
I understood it.

I didn’t follow a tutorial passively —
I built something end-to-end.

I didn’t memorize code —
I understood why every line exists.

This project made me confident enough to build:

bigger games

dashboards

interactive apps

real-world UIs

Now I can say proudly:

# I know how to build a complete React application — from zero to polished.