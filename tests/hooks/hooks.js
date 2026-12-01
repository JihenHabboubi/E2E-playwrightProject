//before all, after all, before each, after each 

const { After, AfterAll, Before, BeforeAll, Status, setDefaultTimeout } = require("@cucumber/cucumber");
const { chromium } = require("@playwright/test");
const config = require("../../playwright.config");



// Configuration d'attente explicite
const globalTimeout = config.expect?.timeout || 60 * 1000;
setDefaultTimeout(globalTimeout);


// Déclaration des variables
let browser;
let page;
let browserContext;

BeforeAll(async function () {
    // Lancer le navigateur
    browser = await chromium.launch({ headless: true });
});

Before(async function () {
    // Créer un contexte et une page
    browserContext = await browser.newContext();
    page = await browserContext.newPage();
    this.page = page; // Associer la page au pageFixture
});

After(async function ({ pickle, result }) {
    // Captures d'écran en cas de succès
    console.log(result?.status);
    if (result?.status === Status.PASSED) {
        const img = await this.page.screenshot({
            path: `./test-result/screenshots/${pickle.name}.png`,
            type: "png",
        });
        await this.attach(img, "image/png"); // Joindre l'image au rapport Cucumber
    }
    // Fermer la page et le contexte
    await this.page.close();
    await browserContext.close();
});

AfterAll(async function () {
    // Fermer le navigateur
    await browser.close();
});


