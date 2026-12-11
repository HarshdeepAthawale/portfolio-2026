import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";

export default defineCloudflareConfig({
  // Serve prerendered pages from the Cloudflare data centre's Cache API instead of
  // reading R2 on every request. Each deploy has a new build ID, so new content
  // never mixes with old cache entries; the hourly GitHub fetch still revalidates.
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: "long-lived" }),
});
