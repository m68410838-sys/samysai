# Modern Timeline Component - Usage Guide

## Overview
A beautiful, animated timeline component integrated into your SamysAI site. The component maintains your existing dark theme with blue/purple gradients.

## Live Page
Visit `/timeline` to see the component in action showcasing your company's journey.

## Component Location
- **Main Component**: `/src/components/ui/modern-timeline.tsx`
- **Dependencies**: `/src/components/ui/card.tsx`, `/src/components/ui/badge.tsx`
- **Demo Page**: `/src/pages/TimelinePage.tsx`

## Basic Usage

```tsx
import { Timeline, TimelineItem } from "@/components/ui/modern-timeline"

const items: TimelineItem[] = [
  {
    title: "Milestone Title",
    description: "Description of what happened",
    date: "January 2024",
    category: "Category Name",
    image: "https://images.unsplash.com/...",
    status: "completed" // or "current" or "upcoming"
  }
]

<Timeline items={items} />
```

## Timeline Item Props

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `title` | string | Yes | Main title of the timeline item |
| `description` | string | Yes | Detailed description |
| `date` | string | No | Date or time period |
| `category` | string | No | Category label |
| `image` | string | No | Avatar/icon image URL (Unsplash recommended) |
| `status` | "completed" \| "current" \| "upcoming" | No | Status indicator |

## Status Colors
The component uses your existing theme colors:
- **Completed**: Green accent
- **Current**: Blue (matches your primary brand color)
- **Upcoming**: Yellow/warning color

## Features
- Smooth scroll animations with Framer Motion
- Responsive design (mobile-first)
- Accessible (ARIA labels, semantic HTML)
- Progress bars for each item
- Hover effects and micro-interactions
- Automatic status icons (CheckCircle, Clock, Circle)

## Customization

### Custom Styling
```tsx
<Timeline
  items={items}
  className="py-16 bg-gray-900/50"
/>
```

### Without Images
If no image is provided, status icons are displayed automatically.

## Integration Notes
- All required dependencies were already installed (framer-motion, lucide-react, class-variance-authority)
- Uses your existing Tailwind theme variables
- Maintains dark mode styling consistent with your site
- No global styles were modified

## Routes
The timeline page is available at:
- `/timeline` - Full journey/company timeline page

You can also use the `<Timeline>` component anywhere in your app by importing it directly.
