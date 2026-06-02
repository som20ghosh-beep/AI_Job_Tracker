# JobTrackerAI — Build Prompt

**Build a local Job Tracker application** using **React + Vite** with **IndexedDB** for persistent client-side storage (no backend required).

---

## 🗂️ Core Features

**Kanban Board** with the following columns (in order):

- **Applied** – jobs you've applied to
- **Follow-Up** – jobs needing a follow-up
- **Done** – process completed
- **Yes / No** – final outcome (offer received or rejected)

---

## 📋 Job Card Data Model

Each job entry should store:

| Field       | Type              | Notes                              |
|-------------|-------------------|------------------------------------|
| `company`   | string            | Company name                       |
| `jobTitle`  | string            | Role/position title                |
| `jobPortal` | enum              | `LinkedIn`, `Naukri`, `Indeed`, `Other` |
| `jobURL`    | string            | Link to the job posting (any portal) |
| `resumeUsed`| string            | Name/version of resume used        |
| `status`    | enum              | Maps to Kanban column              |
| `dateAdded` | date              | Auto-filled on creation            |
| `notes`     | string (optional) | Free-text notes                    |

---

## ⚙️ Functional Requirements

- **Add Job** via a modal/form with all fields above
- **Job Portal selector** with real website favicons/icons fetched via:
  - `https://www.google.com/s2/favicons?domain=linkedin.com&sz=32` → **LinkedIn**
  - `https://www.google.com/s2/favicons?domain=naukri.com&sz=32` → **Naukri**
  - `https://www.google.com/s2/favicons?domain=indeed.in&sz=32` → **Indeed**
  - A generic 🌐 globe icon → **Other**
- **Drag and drop** cards between Kanban columns to update status
- **Edit / Delete** a job card
- **Persist all data in IndexedDB** — data survives page refresh
- **Filter or search** jobs by company name, title, or portal

---

## 🎨 UI Requirements

- Clean, minimal UI using **Tailwind CSS** or **shadcn/ui**
- Each card shows:
  - Company name & job title
  - **Portal icon badge** — use the actual website favicon (via Google's favicon API) instead of colors:
    - `linkedin.com` favicon → LinkedIn jobs
    - `naukri.com` favicon → Naukri jobs
    - `indeed.in` favicon → Indeed jobs
    - Generic 🌐 globe icon → Other
  - **Resume initials chip** (only on the Applied column) — show a small avatar/chip with the initials of the resume used (e.g., resume named `"Full Stack V2"` → shows **FSV2** or **FS**)
  - Clickable job URL that opens the posting in a new tab
- Column headers show a **count** of cards in that column
- Responsive layout (desktop-first is fine)

### 🔃 Sort Option
- Every Kanban column has a **Sort by Date** toggle (Latest → Oldest / Oldest → Latest)
- Sort is per-column and persists while the session is active

### 🧪 Sample Data (Preloaded for UI Preview)
Preload the following sample jobs across all columns so the board looks populated and presentable on first load. These should be seeded into IndexedDB only if the DB is empty:

| Company | Job Title | Portal | Resume | Column |
|---|---|---|---|---|
| Google | Frontend Engineer | LinkedIn | Full Stack V2 | Applied |
| Swiggy | React Developer | Naukri | React Specialist | Applied |
| Razorpay | UI Engineer | Indeed | Full Stack V1 | Applied |
| Flipkart | Software Engineer | LinkedIn | Full Stack V2 | Follow-Up |
| Zepto | Frontend Dev | Naukri | React Specialist | Follow-Up |
| Atlassian | React Engineer | Indeed | Full Stack V1 | Done |
| Groww | SDE II Frontend | LinkedIn | Full Stack V2 | Yes / No |

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **React 18+ with Vite** | Frontend framework & build tool |
| **IndexedDB** via `idb` | Local persistent storage (no backend) |
| **@dnd-kit** | Drag-and-drop between Kanban columns |
| **Tailwind CSS** | Utility-first styling |

---

## 🔍 Filter Bar (Top of Board)

Allow filtering by:

- **Portal** — LinkedIn / Naukri / Indeed / Other / All
- **Search** — by company or job title
- **Resume** — filter by which resume version was used
