const { chromium } = require("playwright");

const CHROME = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome";
const BASE = "http://localhost:3000";

const shots = [
  { path: "/", file: "01-landing.png", full: true },
  { path: "/classes", file: "02-classes.png", full: true },
  { path: "/dashboard", file: "03-dashboard.png", full: true },
  { path: "/admin", file: "04-admin.png", full: true },
  { path: "/login", file: "05-login.png", full: false },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();

  for (const s of shots) {
    await page.goto(BASE + s.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    await page.screenshot({ path: "/tmp/shots/" + s.file, fullPage: s.full });
    console.log("captured", s.file);
  }

  // Bonus: the booking confirmation modal open on the classes page
  await page.goto(BASE + "/classes", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const bookBtn = page.locator("button", { hasText: "Book now" }).first();
  await bookBtn.click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: "/tmp/shots/06-booking-modal.png", fullPage: false });
  console.log("captured 06-booking-modal.png");

  await browser.close();
})();
