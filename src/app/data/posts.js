/**
 * posts.js — Data Layer
 *
 * Responsibility: Combine raw JSON data with static image assets
 * and export ready-to-use data for components.
 *
 * HOW TO SWAP TO A REAL API LATER:
 *  1. Delete the JSON import and AVATAR_MAP
 *  2. Replace `posts` export with an async fetch function:
 *       export async function fetchPosts() { return await api.get('/posts'); }
 *  3. In components, call fetchPosts() instead of importing posts directly
 *  4. Zero changes needed in TabbedPostFeed or any UI component
 */

import rawPosts from "./posts.json";
import person1 from "../../assets/Profile.png";
import person2 from "../../assets/Profile1.png";
import person3 from "../../assets/Profile2.png";

// Maps avatarKey strings (in JSON) → actual Next.js image imports
const AVATAR_MAP = {
  person1,
  person2,
  person3,
};

// Hydrate raw JSON with image assets → ready for components
export const posts = rawPosts.map((post) => ({
  ...post,
  author: {
    ...post.author,
    avatar: AVATAR_MAP[post.author.avatarKey] ?? null,
  },
}));

// Tab labels — "All" must always be first
export const POST_TABS = [
  "All",
  "Technology",
  "Politics",
  "Health",
  "Environment",
  "Sports",
];
