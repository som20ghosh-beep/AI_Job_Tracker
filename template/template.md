# JobTrackerAI — UI Template & Design System

> A futuristic, dark-mode Kanban job tracker built with React + Vite + IndexedDB.
> This template defines the complete visual language, layout structure, component design, and interaction patterns.

---

## 🎨 Design Philosophy

> **"Mission Control for your Job Search"**

The UI should feel like a **futuristic command dashboard** — dark, glowing, precise. Think NASA mission control meets a modern SaaS product. Every element is intentional, every interaction is smooth. The user should feel in control.

- **Theme:** Dark mode only
- **Aesthetic:** Cyber-minimal — clean grid, neon accents, glowing borders
- **Feel:** Confident, focused, professional

---

## 🖌️ Design Tokens

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg-base` | `#080C14` | App background |
| `--bg-surface` | `#0D1117` | Column & card backgrounds |
| `--bg-elevated` | `#131B2E` | Modal, dropdown backgrounds |
| `--border-subtle` | `#1E2D45` | Card borders, dividers |
| `--border-glow` | `#1E90FF` | Focused inputs, active cards |
| `--accent-primary` | `#1E90FF` | Buttons, links, highlights |
| `--accent-cyan` | `#00F5FF` | Glow effects, active states |
| `--accent-green` | `#00E676` | "Yes" column, success states |
| `--accent-red` | `#FF4C6A` | "No" column, delete actions |
| `--accent-yellow` | `#FFD740` | Follow-Up column accent |
| `--accent-purple` | `#A259FF` | Done column accent |
| `--text-primary` | `#E8F1FF` | Main body text |
| `--text-muted` | `#5A7A9E` | Subtitles, meta info |
| `--text-faint` | `#2E4A6A` | Placeholder text |

### Typography

```css
/* Display / Headings */
font-family: 'Space Grotesk', sans-serif;

/* Body / UI Text */
font-family: 'Inter', sans-serif;

/* Monospace / Codes / Chips */
font-family: 'JetBrains Mono', monospace;
```

| Scale | Size | Weight | Usage |
|---|---|---|---|
| `display` | 28px | 700 | App title |
| `heading` | 18px | 600 | Column headers |
| `body` | 14px | 400 | Card text |
| `label` | 12px | 500 | Badges, chips |
| `micro` | 10px | 400 | Dates, meta |

### Spacing Scale

Use an 8px base grid: `4 / 8 / 12 / 16 / 24 / 32 / 48px`

### Border Radius

| Component | Radius |
|---|---|
| Cards | `12px` |
| Buttons | `8px` |
| Chips / Badges | `999px` (pill) |
| Modal | `16px` |
| Input fields | `8px` |

---

## 🏗️ Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                   TOP NAV / HEADER                  │
├─────────────────────────────────────────────────────┤
│                   FILTER BAR                        │
├──────────┬──────────┬──────────┬────────────────────┤
│ APPLIED  │ FOLLOW-UP│   DONE   │      YES / NO      │
│  [3]  ↕  │  [2]  ↕  │  [1]  ↕  │       [1]  ↕      │
│──────────│──────────│──────────│────────────────────│
│ [Card]   │ [Card]   │ [Card]   │ [Card ✅]          │
│ [Card]   │ [Card]   │          │ [Card ❌]          │
│ [Card]   │          │          │                    │
│  + Add   │  + Add   │  + Add   │  + Add             │
└──────────┴──────────┴──────────┴────────────────────┘
```

---

## 🔝 Header / Top Nav

```
[ ⚡ JobTrackerAI ]                    [ + Add Job ]
```

- **Left:** App logo with a lightning bolt icon + name in `Space Grotesk Bold`
- **Right:** `+ Add Job` CTA button — glowing blue border with hover fill effect
- Background: `--bg-surface` with a `1px` bottom border in `--border-subtle`
- Subtle scanline or noise texture on the header background

### CSS Effect — Header Glow Line
```css
header {
  border-bottom: 1px solid #1E2D45;
  box-shadow: 0 1px 0 0 rgba(30, 144, 255, 0.15);
}
```

---

## 🔍 Filter Bar

Sits below the header. Single horizontal row:

```
[ 🔎 Search company or title... ]  [ Portal ▾ ]  [ Resume ▾ ]  [ Clear Filters ]
```

- Background: `--bg-elevated` with `1px` border
- Search input: left icon, monospace placeholder text
- Dropdowns: minimal ghost-style with `▾` chevron
- `Clear Filters` appears only when a filter is active — fades in with opacity transition

---

## 📦 Kanban Columns

### Column Header

```
┌──────────────────────────────┐
│  ◈ APPLIED        [3]    ↕↑  │
└──────────────────────────────┘
```

- Column title in **uppercase**, `Space Grotesk`, `13px`, letter-spacing `0.1em`
- **Count badge:** pill-shaped, monospace font, e.g. `[3]`
- **Sort toggle button:** `↕` icon — clicking cycles between Latest → Oldest → Default
- Each column has a unique **left border accent color:**

| Column | Accent Color |
|---|---|
| Applied | `--accent-primary` (#1E90FF) |
| Follow-Up | `--accent-yellow` (#FFD740) |
| Done | `--accent-purple` (#A259FF) |
| Yes | `--accent-green` (#00E676) |
| No | `--accent-red` (#FF4C6A) |

- Column background: `--bg-surface` with very subtle inner glow from the accent color at top

### Column Width
- Fixed width: `300px` each on desktop
- Horizontally scrollable on smaller screens

---

## 🃏 Job Card

```
┌─────────────────────────────────┐
│  [favicon]  Google          ⋮  │  ← Company row
│  Frontend Engineer              │  ← Job title
│                                 │
│  [FSV2]          📅 12 Mar 2025 │  ← Resume chip + date
└─────────────────────────────────┘
```

### Card Anatomy

| Element | Details |
|---|---|
| **Company name** | `14px`, `600` weight, `--text-primary` |
| **Portal favicon** | `16x16` Google favicon API image, rounded `4px` |
| **⋮ Menu** | Top-right kebab icon — reveals Edit / Delete on hover |
| **Job title** | `13px`, `400` weight, `--text-muted` |
| **Resume chip** | Pill badge, monospace initials (e.g. `FSV2`), shown only in Applied column |
| **Date** | `10px`, `--text-faint`, right-aligned |

### Card States

```css
/* Default */
background: #0D1117;
border: 1px solid #1E2D45;
border-radius: 12px;

/* Hover */
border-color: rgba(30, 144, 255, 0.4);
box-shadow: 0 0 12px rgba(30, 144, 255, 0.08);
transform: translateY(-1px);

/* Dragging */
opacity: 0.85;
box-shadow: 0 8px 32px rgba(0, 245, 255, 0.15);
border-color: --accent-cyan;
rotate: 2deg;
```

### Resume Initials Chip Logic

```
"Full Stack V2"    →  FSV2
"React Specialist" →  RS
"Backend Node"     →  BN
```

Extract first letter of each word, uppercase, max 4 chars. Render as:
```css
.resume-chip {
  font-family: 'JetBrains Mono';
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(30, 144, 255, 0.12);
  border: 1px solid rgba(30, 144, 255, 0.3);
  color: #1E90FF;
}
```

---

## ➕ Add Job Modal

Triggered by `+ Add Job` button in the header or `+ Add` at the bottom of a column.

```
┌────────────────────────────────────────┐
│  ✦ Add New Job                    [×]  │
├────────────────────────────────────────┤
│  Company Name                          │
│  [ __________________________ ]        │
│                                        │
│  Job Title                             │
│  [ __________________________ ]        │
│                                        │
│  Job Portal                            │
│  [ 🔵 LinkedIn ] [ 🟢 Naukri ]         │
│  [ 🔵 Indeed  ] [ 🌐 Other  ]          │
│                                        │
│  Job URL                               │
│  [ __________________________ ]        │
│                                        │
│  Resume Used                           │
│  [ __________________________ ]        │
│                                        │
│  Notes (optional)                      │
│  [ __________________________ ]        │
│                                        │
│  Status                                │
│  [ Applied ▾ ]                         │
│                                        │
│           [ Cancel ]  [ + Add Job ]    │
└────────────────────────────────────────┘
```

### Modal Design

- Backdrop: `rgba(0,0,0,0.7)` blur overlay (`backdrop-filter: blur(4px)`)
- Modal card: `--bg-elevated`, `border: 1px solid --border-subtle`, `border-radius: 16px`
- Top border: `2px` gradient line in `--accent-primary` → `--accent-cyan`
- Input fields: dark background `#0D1117`, `1px` border, glowing focus ring in `--accent-primary`
- Portal selector: icon grid buttons, selected state has `--border-glow` ring + subtle background tint
- `+ Add Job` button: solid `--accent-primary` fill, white text, hover brightens

---

## 🧪 Sample / Seed Data

Seed into IndexedDB only when the database is empty on first load:

```json
[
  { "company": "Google",    "jobTitle": "Frontend Engineer",  "portal": "LinkedIn", "resume": "Full Stack V2",    "status": "applied",    "dateAdded": "2025-03-10", "url": "https://linkedin.com" },
  { "company": "Swiggy",    "jobTitle": "React Developer",    "portal": "Naukri",   "resume": "React Specialist", "status": "applied",    "dateAdded": "2025-03-12", "url": "https://naukri.com" },
  { "company": "Razorpay",  "jobTitle": "UI Engineer",        "portal": "Indeed",   "resume": "Full Stack V1",    "status": "applied",    "dateAdded": "2025-03-14", "url": "https://indeed.in" },
  { "company": "Flipkart",  "jobTitle": "Software Engineer",  "portal": "LinkedIn", "resume": "Full Stack V2",    "status": "followup",   "dateAdded": "2025-03-08", "url": "https://linkedin.com" },
  { "company": "Zepto",     "jobTitle": "Frontend Dev",       "portal": "Naukri",   "resume": "React Specialist", "status": "followup",   "dateAdded": "2025-03-11", "url": "https://naukri.com" },
  { "company": "Atlassian", "jobTitle": "React Engineer",     "portal": "Indeed",   "resume": "Full Stack V1",    "status": "done",       "dateAdded": "2025-03-05", "url": "https://indeed.in" },
  { "company": "Groww",     "jobTitle": "SDE II Frontend",    "portal": "LinkedIn", "resume": "Full Stack V2",    "status": "yes",        "dateAdded": "2025-03-01", "url": "https://linkedin.com" }
]
```

---

## 🔃 Sort Behaviour

- Each column has an independent sort toggle in the column header
- Sort cycles: `Default (insertion order)` → `Latest First` → `Oldest First` → back to Default
- Sort icon changes state:
  - `↕` = default
  - `↑` = oldest first
  - `↓` = latest first
- Sort state is kept in component state (not persisted to IndexedDB)

---

## ✨ Micro-Interactions & Motion

| Interaction | Effect |
|---|---|
| Card hover | `translateY(-1px)` + subtle glow border |
| Card drag start | slight rotate + lift shadow |
| Card drop | spring snap into place |
| Column drop zone | background pulses with `--accent-cyan` at 10% opacity |
| Modal open | fade in + scale from `0.95` to `1.0` |
| Modal close | fade out + scale down |
| Button hover | brightness increase + border glow |
| `+ Add` at column bottom | fade in on column hover |
| Filter active | subtle shimmer on filter bar |

Use `@dnd-kit` for drag-and-drop. Use CSS transitions (`150–300ms ease`) for all hover/focus states. Use `framer-motion` for modal open/close.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| **React 18 + Vite** | Framework & fast dev server |
| **IndexedDB** via `idb` | Persistent local storage, no backend |
| **@dnd-kit/core** | Drag-and-drop Kanban interactions |
| **Framer Motion** | Modal animations & transitions |
| **Tailwind CSS** | Utility-first styling |
| **Google Favicon API** | Portal icons via `s2/favicons?domain=` |
| **JetBrains Mono** | Monospace font for chips & meta |
| **Space Grotesk** | Display/heading font |

---

## 📁 Suggested File Structure

```
src/
├── components/
│   ├── Board/
│   │   ├── KanbanBoard.jsx       # Main board layout
│   │   ├── KanbanColumn.jsx      # Single column with header + cards
│   │   └── ColumnHeader.jsx      # Title, count badge, sort toggle
│   ├── Card/
│   │   ├── JobCard.jsx           # Individual job card
│   │   ├── ResumeChip.jsx        # Initials chip (Applied column only)
│   │   └── PortalIcon.jsx        # Favicon badge component
│   ├── Modal/
│   │   ├── AddJobModal.jsx       # Add/Edit form modal
│   │   └── PortalSelector.jsx    # Portal icon grid selector
│   ├── FilterBar.jsx             # Search + filter dropdowns
│   └── Header.jsx                # Top nav bar
├── db/
│   ├── indexedDB.js              # idb setup, CRUD helpers
│   └── seedData.js               # Sample data seeding logic
├── hooks/
│   ├── useJobs.js                # Job state + IndexedDB sync
│   └── useSort.js                # Per-column sort logic
├── utils/
│   └── initials.js               # Resume name → initials converter
├── styles/
│   └── tokens.css                # CSS custom properties / design tokens
├── App.jsx
└── main.jsx
```

---

> **Design Goal:** Every time the user opens this app, it should feel like launching a mission. The dark interface, glowing accents, and smooth interactions make job hunting feel less daunting — and more like a system you're in control of.
