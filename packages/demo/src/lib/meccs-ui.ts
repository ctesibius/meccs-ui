/**
 * ============================================================================
 * ⚠️ DEPLOYMENT CHECKPOINT ⚠️
 * ============================================================================
 *
 * Before deploying to Vercel, ensure USE_LOCAL is set to false!
 *
 * - USE_LOCAL = true  → Uses local source (packages/ui/src) for development
 * - USE_LOCAL = false → Uses published package (@ctesibius/meccs-ui) for Vercel
 *
 * ============================================================================
 */

// 🔄 TOGGLE THIS BEFORE DEPLOYING TO VERCEL
// Note: This flag is read by vite.config.ts to configure aliases
export const USE_LOCAL = true; // ← Change to false before deploying!

// Re-export everything from meccs-ui
// Note: Vite config handles the alias resolution for @ctesibius/meccs-ui
// When USE_LOCAL=true, it points to ../ui/src/index.ts
// When USE_LOCAL=false (or package installed), it uses node_modules
export * from '@ctesibius/meccs-ui';

