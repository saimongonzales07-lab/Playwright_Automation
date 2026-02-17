using Microsoft.Playwright;
namespace PlaywrightTests
{
    [TestClass]
    public class SampleTest 
    {
        [TestMethod]
        public async Task Test1()
        {
            using var playwright = await Playwright.CreateAsync();
            await using var browser = await playwright.Chromium.LaunchAsync();
            var page = await browser.NewPageAsync();
            await page.GotoAsync("https://playwright.dev/dotnet");
            await page.ScreenshotAsync(new()
            {
                Path = "screenshot.png"
            });
        }
    }
}