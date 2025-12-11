# Design Guidelines: Privacy-Focused Search Engine

## Design Approach
**System-Based Approach** inspired by privacy-focused search engines (DuckDuckGo, Brave Search, Startpage) with emphasis on utility, speed, and trust signals.

**Key Design Principles:**
- Minimalist, distraction-free interface prioritizing search functionality
- Clear visual hierarchy emphasizing search input and results
- Dark theme aesthetic conveying privacy and security
- Subtle trust indicators (VPN badge, privacy messaging)
- Fast-loading, performance-optimized layouts

## Typography

**Font Stack:**
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for URLs/technical content)

**Hierarchy:**
- Page Title/Logo: text-2xl, font-bold
- Search Results Title: text-lg, font-semibold
- Result URLs: text-sm, font-mono
- Body/Snippets: text-base, font-normal
- Privacy Messaging: text-sm, font-medium

## Layout System

**Tailwind Spacing Primitives:**
Primary units: 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2
- Standard spacing: p-4, gap-4, m-6
- Section spacing: py-8, py-12, py-16

**Grid Structure:**
- Container: max-w-6xl mx-auto
- Search area: max-w-3xl centered
- Results layout: Single column with ad sidebar on desktop (grid-cols-1 lg:grid-cols-[1fr_300px])

## Core Components

### A. Header/Navigation
- Compact header (h-16) with logo left, VPN status indicator right
- Trust badge: "Private Search • No Tracking • Encrypted"
- Sticky positioning for persistent access

### B. Search Interface
**Hero Search Area:**
- Centered search box on initial page load
- Large input field: h-14 with rounded-xl
- Search icon (Heroicons) left, "Deep Search" toggle right
- Prominent search button or Enter to search
- Quick privacy tip beneath search box

**In-Results Search:**
- Compact header-mounted search (h-12)
- Persistent with smooth transition from hero
- Filter options (Web, Images, Videos, News) as tabs

### C. Search Results
**Result Card Structure:**
- Title: Clickable, truncated with text-lg
- URL: Subdued, text-sm font-mono with favicon
- Snippet: 2-3 lines with matched terms highlighted
- Metadata: Date, source type icons
- Spacing: gap-6 between results

**Loading States:**
- Skeleton cards with shimmer effect
- "Searching..." with animated icon

### D. Ad Placements
**Banner Locations:**
1. **Top Banner:** Below search input, above results (728x90 or responsive)
   - Clearly labeled "Sponsored" with subtle border
   - Distinct visual separation from results

2. **Sidebar Ads:** Right column on desktop (300x250, 300x600)
   - Stacked with gap-4
   - Labeled "Sponsored Links"
   - Scrolls with content

**Ad Styling:**
- Subtle border to differentiate from content
- Labeled clearly for transparency
- Non-intrusive, respects dark theme

### E. Privacy Features Panel
- VPN connection status widget (sidebar or header dropdown)
- Connection toggle, server location, status indicator
- Privacy stats: "0 trackers blocked today"

### F. Footer
- Minimal: About, Privacy Policy, Settings links
- Open source attribution for SearXNG
- No social media, newsletter (privacy-focused)

## Component Library

**Icons:** Heroicons (via CDN)
- Search, shield, lock, server icons for privacy features
- Filter icons for search types
- External link icons for results

**Interactive Elements:**
- Search input: Large tap target, clear visual focus state
- Filter tabs: Underline indicator for active state
- Results: Subtle hover state with slight background shift
- Buttons: Solid with medium border radius (rounded-lg)

**Cards:**
- Result cards: No heavy shadows, subtle border
- Ad cards: Distinct border, labeled clearly

## Accessibility
- High contrast ratios maintained throughout
- Keyboard navigation for all search functions
- ARIA labels for search controls and status indicators
- Focus indicators clearly visible
- Screen reader announcements for search results count

## Mobile Optimization
- Single column layout (stack ads below results)
- Full-width search input with touch-friendly sizing (min h-12)
- Collapsible filters
- Bottom-sheet style VPN controls
- Generous tap targets (min 44x44px)

## Performance Considerations
- Minimal animations (subtle transitions only)
- Lazy load ad content
- Virtual scrolling for extensive results
- Optimized asset loading (CDN fonts/icons)