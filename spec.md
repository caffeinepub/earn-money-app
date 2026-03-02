# Specification

## Summary
**Goal:** Build EarnHub, a core earn-money platform where users complete tasks to accumulate coins/points, track their balance, and compete on a leaderboard.

**Planned changes:**
- Backend Motoko actor managing user accounts (principal-based), balances, available tasks (title, description, reward), task completion records, and a leaderboard query; admin can add/deactivate tasks
- Dashboard page showing current balance, total lifetime earnings, and the 5 most recently completed tasks
- Tasks page listing all active task cards (title, description, reward); users click "Complete Task" to earn the reward; already-completed tasks are marked and disabled
- Leaderboard page showing the top 10 earners by total earnings with rank, username/principal, and the current user's rank highlighted
- Bold dark theme with gold/amber and emerald-green accents, modern typography, card-based layouts, animated balance counters, and reward pop-up feedback on task completion
- Custom logo displayed in the navigation bar and a hero banner displayed on the dashboard landing section

**User-visible outcome:** Users can register, browse and complete tasks to earn coins, watch their balance update with animated feedback, review their earnings history on the dashboard, and see where they rank on the leaderboard — all within a visually bold, consistent dark-gold theme.
