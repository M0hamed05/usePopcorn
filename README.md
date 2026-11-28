# 🍿 usePopcorn

A React movie discovery and personal watchlist application powered by the **OMDb API**, featuring real-time movie search, custom interactive star ratings, reusable custom hooks, and persistent storage via Local Storage.

🔗 **Live Demo:** [https://m0hamed05.github.io/usePopcorn/](https://m0hamed05.github.io/usePopcorn/)

---

## 🎥 Demo Preview

https://github.com/user-attachments/assets/7ee21d21-8437-403f-b327-d86aaf0832fd


---

## ✨ Key Features

- **Live Movie Search:** Fetch movies dynamically from the OMDb API with request cancellation (`AbortController`) to prevent race conditions.
- **Detailed Movie View:** Inspect plot summaries, release dates, runtime, cast, director, and IMDb ratings.
- **Interactive Star Rating:** Reusable, customizable star rating component with hover feedback.
- **Watched List & Stats:** Track watched movies, personal ratings, average IMDb/user ratings, and total runtime.
- **Persistent Storage & Shortcuts:** Automatically saves your watched list in **Local Storage** and supports keyboard shortcuts (`Enter` to focus search, `Escape` to close movie details).

---

## 🛠️ Tech Stack

- **Frontend:** React, JavaScript (ES6+), CSS3
- **API:** OMDb API

---

## Concepts & Custom Hooks Built

- **`useMovies`:** Encapsulates API fetching, loading/error states, and `AbortController` cleanup.
- **`useLocalStorageState`:** Syncs React state seamlessly with browser `localStorage`.
- **`useKey`:** Reusable event listener hook for keyboard navigation.
- **`useEffect` & `useRef`:** Managing side effects, DOM focus, and persistent mutable values across renders.

---

## 🚀 Run Locally

1. **Clone the repository:**
   ```bash
   git clone "https://github.com/M0hamed05/usePopcorn.git"
   cd usePopcorn
