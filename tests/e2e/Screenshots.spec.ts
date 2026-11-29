import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.beforeAll(async () => {
    await mkdir('screenshots', { recursive: true });
});

test('Basic screenshot', async ({page}) =>
{
    await page.goto('https://www.kapruka.com/');
    //capture screenshot
   await page.screenshot({path:'screenshots/basic.png'})
});

// 2. capture full page screenshot
test('full page screenshot', async ({page}) =>
{
    await page.goto('https://www.kapruka.com/');
    //capture screenshot
   await page.screenshot({path:'screenshots/fullpage.png', fullPage: true})
});

// 3. capture jpeg screenshot
test('jpeg screenshot', async ({page}) =>
{
    await page.goto('https://www.kapruka.com/');
    //capture screenshot
   await page.screenshot({path:'screenshots/JPEGImage.jpeg',  
    type : 'jpeg',
    quality : 80
   })
});

test('basic screenshot', async ({page}) =>
{
    await page.goto('https://playwright.dev/');
    //transparent / omit background (PNG only)
   await page.screenshot({path:'screenshots/transparent.png',
    omitBackground: true
})
});


test('clip screenshot', async ({page}) =>
{
    await page.goto('https://playwright.dev/');
    await page.screenshot({
    path: 'screenshots/clip.png',
    clip: {
        x: 100,
        y: 200,
        width: 600,
        height: 300,
    }
   });
});

test('element screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.locator('header').screenshot({
        path: 'screenshots/header.png',
    });
});

test('screenshot as an in-memory buffer', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    const screenshot = await page.screenshot();
    expect(screenshot).toBeInstanceOf(Buffer);
    expect(screenshot.length).toBeGreaterThan(0);
});

test('webp screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await page.screenshot({
        path: 'screenshots/homepage.webp',
        type: 'webp',
        quality: 80,
    });
});

test('screenshot with animation, caret, mask, scale, and stylesheet options', async ({ page }) => {
    await page.setContent(`
        <style>
            .moving { animation: move 1s infinite alternate; }
            @keyframes move { from { opacity: 0.3; } to { opacity: 1; } }
        </style>
        <h1>Screenshot options</h1>
        <input value="Caret is hidden">
        <p id="private">Sensitive content</p>
        <p class="moving">Animated content</p>
        <p class="temporary">Hidden by screenshot stylesheet</p>
    `);

    await page.screenshot({
        path: 'screenshots/options.png',
        animations: 'disabled',
        caret: 'hide',
        mask: [page.locator('#private')],
        maskColor: '#000000',
        scale: 'css',
        style: '.temporary { visibility: hidden !important; }',
    });
});
