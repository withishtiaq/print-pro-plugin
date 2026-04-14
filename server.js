const express = require('express');
const puppeteer = require('puppeteer');
const app = express();
app.use(express.json());

app.post('/generate-image', async (req, res) => {
    const { html } = req.body;
    let browser;
    try {
        browser = await puppeteer.launch({
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--single-process',
                '--disable-gpu'
            ],
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || null,
        });
        const page = await browser.newPage();
        await page.setViewport({ width: 800, height: 1000 });
        await page.setContent(html, { waitUntil: 'networkidle0' });
        const imageBuffer = await page.screenshot({ fullPage: true });
        await browser.close();
        
        res.set('Content-Type', 'image/png');
        res.send(imageBuffer);
    } catch (e) {
        if (browser) await browser.close();
        res.status(500).send("Error generating image: " + e.message);
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Server is running...');
});
