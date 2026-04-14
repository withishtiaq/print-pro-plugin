const express = require('express');
const puppeteer = require('puppeteer');
const app = express();
app.use(express.json());

app.post('/generate-image', async (req, res) => {
    const { html } = req.body;
    try {
        const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
        const page = await browser.newPage();
        await page.setViewport({ width: 800, height: 1000 });
        await page.setContent(html);
        const imageBuffer = await page.screenshot({ fullPage: true });
        await browser.close();
        
        res.set('Content-Type', 'image/png');
        res.send(imageBuffer);
    } catch (e) {
        res.status(500).send("Error generating image");
    }
});

app.listen(process.env.PORT || 3000);