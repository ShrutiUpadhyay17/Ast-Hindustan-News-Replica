# Design Document - News Site ACT

## 1. Wireframe & Layout Decisions

### Layout Structure
The application follows a classic news portal layout, optimized for content density and readability.

- **Header (Navbar)**: A fixed navigation bar at the top, with a hamburger icon for mobile users. The red background (#b91c1c) reflects a LiveHindustan-style look.
- **Hero Area**: A visually dominant featured story section at the top to immediately capture attention.
- **Main Content Area (Grid)**: A two-column grid (desktop) for regular news listings, making it easier for users to browse multiple articles quickly.
- **Sidebar Panel**: Contains a “Trending Now” section on the right side for desktop screens, boosting engagement with top stories.
- **Footer**: Basic footer with links and copyright text.

### Responsiveness
- **Mobile**: The layout shifts to a single column. The Hero section appears first, followed by news cards, then the sidebar (stacked at the bottom).
- **Desktop**: A 12-column layout is used—8 columns dedicated to the main articles and 4 columns reserved for the sidebar.

## 2. Data-Fetching Strategy

### Next.js App Router (Server Components)
I chose the **Next.js App Router** over the older Pages Router (`getStaticProps`) because it is the current standard for Next.js applications.

- **Home Page (`/`)**: Fetches articles directly inside the Server Component—similar to `getServerSideProps` (if dynamic) or `getStaticProps `(if cached).
    - *How*: Data is loaded using `await getArticles()`.
    - *Note*: Simple data flow, but requires careful caching configuration for performance. I simulated network delay to demonstrate async handling.

- **Individual Article Page (`/news/[id]`)**: Uses **Static Site Generation (SSG)** via `generateStaticParams`.
    - *Why*: News articles are static content. Pre-rendering them ensures instant page loads and better SEO.
    - *Implementation*: `generateStaticParams` fetches all article IDs at build time.

### Mock Data
To avoid relying on unstable public APIs, I built a custom mock data setup in (`lib/api.ts`), featuring:
- **Artificial Latency**: `delay()` function to simulate real-world network conditions.
- **Rich Data**: Articles have HTML content, summaries, authors, and categories to test the UI thoroughly.

## 3. Code Structure

### Components
- **`Navbar`**: A Client Component that uses `useState` to manage the mobile navigation menu.
- **`Hero`**: Displays the highlighted story with a large featured image and overlay effect.
- **`NewsCard`**: A reusable card for regular articles, with proper handling for missing images.
- **`Sidebar`**: Contains trending article links in a ranked list.

### Data Model
The `Article` type is defined as:
```typescript
interface Article {
  id: string;
  title: string;
  summary: string;
  content: string; // HTML enabled
  imageUrl?: string; // Optional field
  category: string;
  publishedAt: string;
  author: string;
}
```

## 4. Challenges & Solutions
- **Image Optimization**: Needed to update `remotePatterns` inside `next.config.ts` for images coming from `placehold.co`.
- **Hydration Mismatch**: Made sure the Client Component `navbar` renders correctly on initial load to prevent mismatched UI states.
- **Tailwind v4**: Updated `globals.css` to work with Tailwind v4’s variable-based system and kept everything consistent in light mode.
