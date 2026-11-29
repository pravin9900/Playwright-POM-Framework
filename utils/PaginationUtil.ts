import { expect, Locator } from '@playwright/test'; // Imports locator typing and assertion polling.

// Provides reusable behavior for lists that load additional items on demand.
export class PaginationUtil {
  // Clicks the load-more control until it disappears, waiting for each batch to arrive.
  static async clickUntilAllProductsLoaded(
    loadMoreButton: Locator,
    products: Locator,
  ): Promise<void> {
    while (await loadMoreButton.isVisible()) { // Continues while the page offers another batch.
      await loadMoreButton.scrollIntoViewIfNeeded();
      await expect(loadMoreButton).toBeEnabled(); // Waits if the control is temporarily disabled during a load.

      const previousProductCount = await products.count(); // Records the current batch size before requesting more results.
      console.log('previousProductCount : '+previousProductCount);
      await loadMoreButton.scrollIntoViewIfNeeded(); // Ensures the control is in view before clicking.
      await loadMoreButton.click(); // Requests the next batch of products.
      await expect
        .poll(() => products.count(), { timeout: 15_000 })
        .toBeGreaterThan(previousProductCount); // Waits up to 15 seconds for the DOM to contain additional products.
    }
  }
}