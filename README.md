# Next.js Pages Router Transitions

This project demonstrates how to build and orchestrate smooth, professional-grade page transitions in the **Next.js Pages Router** without external animation libraries like Framer Motion. It features a robust architecture that intercepts page navigation to allow exit animations to play before the new page mounts.

## 🚀 Step-by-Step Usage Guide

Follow these steps to add and use page transitions in your Next.js Pages Router application:

### Step 1: Wrap Your Pages Globally

In the Pages Router, the recommended way to apply a transition to all page changes is by wrapping the `<Component />` in `pages/_app.tsx`.

For example, if you want to use the `VerticalSplitBoxTransition` globally:

```tsx
// pages/_app.tsx
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { VerticalSplitBoxTransition } from "@/components/VerticalSplitBoxTransition";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <VerticalSplitBoxTransition>
      <Component {...pageProps} />
    </VerticalSplitBoxTransition>
  );
}
```

*Available Transition Components:*
- `CurveTransition`
- `SlideTransition`
- `HorizontalSplitBoxTransition`
- `HorizontalSplitStairsTransition`
- `VerticalSplitBoxTransition`
- `VerticalSplitStairsTransition`
- `SplitStairsTransition`
- `SplitTransition`
- `StairsTransition`

### Step 2: Use the Custom `<TransitionLink />`

Because Next.js would normally unmount pages instantly on navigation, standard `<Link>` components from `next/link` will skip the exit animation. 

Instead, you **must** use the custom `<TransitionLink>` component whenever you want to trigger a route transition.

```tsx
// components/Navigation.tsx
import { TransitionLink } from "@/components/TransitionLink";

export default function Navigation() {
  return (
    <nav>
      {/* ❌ DON'T use next/link */}
      {/* <Link href="/about">About</Link> */}

      {/* ✅ DO use TransitionLink */}
      <TransitionLink href="/about" className="text-blue-500">
        Go to About Page
      </TransitionLink>
    </nav>
  )
}
```

### Step 3: Configure Route Names (Optional)

Many of the transition animations (like the split and stairs variants) display the name of the destination route in the center of the screen while the transition is happening. 

To ensure the correct text is displayed, define your routes in `config/routes.ts`:

```typescript
// config/routes.ts
export type AppRoute = {
  href: string;
  label: string;
  transitionTitle: string;
  backgroundColor: string;
};

export const routes = [
  { href: "/", label: "Home", transitionTitle: "Home", backgroundColor: "#0e1e38" },
  { href: "/about", label: "About", transitionTitle: "About", backgroundColor: "#2e1065" },
  { href: "/contact", label: "Contact", transitionTitle: "Contact", backgroundColor: "#064e3b" },
] as const satisfies readonly AppRoute[];

export const getRouteByHref = (href: string) => {
  return routes.find((route) => route.href === href) ?? routes[0];
};
```

---

## 🏗️ How it Works (Under the Hood)

1. **User Clicks a Link**: The user clicks a `<TransitionLink>`.
2. **Click Intercepted**: `TransitionLink` intercepts the click using `e.preventDefault()`.
3. **Trigger Exit Animation**: It dispatches a `page-transition-start` event and sets an `.is-transitioning` class on the `body` to lock user interaction.
4. **Delay Routing**: `TransitionLink` triggers a timeout delay of exactly `1000ms` (the duration of the exit animation).
5. **Navigate**: Once the exit animation completes, it calls `router.push(href)` to change the route.
6. **Enter Animation**: The new page mounts, triggering the `enter` phase of the wrapper component which plays the transition open animation.

## 💻 Getting Started

First, install dependencies:
```bash
pnpm install
```

Run the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the smooth transitions in action!
