# AI Use + Reflection

## AI Usage in this Assignment
I used AI during the development of this project, mainly as a support tool. Here is how I applied it:

1.  **Boilerplate Creation**:
    - I utilized AI to generate the basic structure of the view page.
    - It also helped produce a visually appealing card background style inspired by common UI layouts.

2.  **Styling Assistance**:
    - TailwindCSS classes were applied with the help of AI suggestions to achieve the red/white theme similar to LiveHindustan.
    - The responsive grid setup (single column on mobile, 12-column layout on desktop) was also guided by AI’s understanding of modern UI practices.

3.  **Data Logic**:
    - AI was used to create realistic dummy content such as titles and summaries to make the prototype look more genuine.

## Corrections & Optimizations
Even though AI generated the initial code, I made several adjustments where needed:

1.  **Next.js Router Selection**:
    - The suggestion involved using `getStaticProps` from the Pages Router. I replaced it with the App Router structure (`app`/ folder).
    - Instead of `getStaticProps`, I used `generateStaticParams` to keep the project aligned with the current Next.js approach.

2.  **Tailwind v4 Setup**:
    - Since the new `create-next-app` includes Tailwind v4, I ensured that `globals.css` matched the updated format (removing older `@tailwind` directives).
    - I also removed the dark mode setting to maintain a consistent light-themed news portal look.

3.  **Image configuration**:
    - AI-generated code didn’t account for external image domains, so I added the necessary `remotePatterns` for `placehold.co` inside `next.config.ts` to prevent loading issues.

## Custom Modifications
- **Mock Data Enhancement**: I manually crafted the mock data to include edge cases like "No Image" (Article ID 5) to test the `NewsCard` fallback logic.
- **Navbar Interaction**: I implemented a client-side state for the mobile hamburger menu, ensuring the site is truly responsive.
