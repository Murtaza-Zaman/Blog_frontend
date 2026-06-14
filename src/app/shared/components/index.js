// ─────────────────────────────────────────────────────────────────────────────
// Shared Components — Barrel Export
//
// Import all components from this single file anywhere in the project:
//   import { Button, FeatureCard, TabbedPostFeed } from "@/app/shared/components";
//
// ⚠️  NOTE: Components that import OTHER components (e.g. FeatureCard imports
//     Button) must keep their relative imports to avoid circular dependencies.
//     Only PAGE-LEVEL consumers should import from this barrel.
// ─────────────────────────────────────────────────────────────────────────────

export { default as Button }         from "./buttons";
export { default as CtaSection }     from "./CtaSection";
export { default as FeatureCard }    from "./FeatureCard";
export { default as GeneralCard }    from "./generalCard";
export { default as TabbedPostFeed } from "./TabbedPostFeed";
export { default as Testimonial }    from "./testimonial";