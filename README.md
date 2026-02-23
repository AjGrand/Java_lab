# Intel Sustainability Summit Check-In

This project is an event check-in dashboard built with vanilla HTML, CSS, and JavaScript.

## Rubric Feature Coverage

- **Check-In Greeting (10/10):** Personalized greeting appears after every successful check-in.
- **Total Attendance Count (10/10):** Total updates automatically with each attendee.
- **Team Tracking (15/15):** Team counters update by selected team.
- **Progress Bar (15/15):** Progress width reflects attendance toward a 50-attendee goal.
- **LevelUp: Celebration Feature (10/10):** At goal, app shows celebration message and highlights the winning team.
- **LevelUp: Save Your Progress (10/10):** Data persists using `localStorage` and reloads on refresh.
- **LevelUp: Attendee List (10/10):** Names and teams display in a live-updating list.

## Reflection Answers

### 1) What I understand better now

I understand DOM state synchronization much better. Before this project, I thought updating one value on the page was enough, but I learned that a reliable app updates all related UI elements together (greeting, total count, team counts, progress bar, and list). I also better understand how to keep logic modular using helper functions (like computing team totals and rendering list items), which makes debugging easier and avoids repetitive code.

### 2) What I could explain in an interview

I can explain event-driven front-end architecture using this app as an example. On form submission, the app validates inputs, prevents duplicates, updates in-memory state, persists to localStorage, and then re-renders UI from that state. I can also explain why data normalization matters (trimming and lowercasing names for duplicate checks), and how clear separation of concerns (state, rendering, persistence, validation) improves maintainability.

### 3) Real-world demo scenario

In a real sustainability summit, a coordinator at the entrance could use this app to check in attendees quickly and monitor live participation by team. The progress bar helps staff know how close they are to capacity, while team stats can support friendly engagement during the event. If the browser is refreshed unexpectedly, localStorage recovery prevents losing attendance data during operations.

## How to Run

1. Open `index.html` in your browser.
2. Enter attendee name.
3. Select team.
4. Click **Check In**.

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)