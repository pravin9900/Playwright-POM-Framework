import { Page } from "playwright/test";
 
export class ScreenshotUtils {

  static async takeScreenshot(page:Page, screenshotName: string, flag?:boolean): Promise<void>
   {
      const timestamp = new Date().toISOString().replace(/[:.]/g,'-');
      await page.screenshot({
        path: `screenshots/${screenshotName}_${timestamp}.png`,
        fullPage: flag ?? true,
      })
   }
}