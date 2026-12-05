// @ts-check

const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const {Inventory} = require('../pages/Inventory');
const constant  = require('../data/constants');

/** @type {LoginPage} */
let loginPage;
/** @type {Inventory} */
let inventory;

 
test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      inventory = new Inventory(page);
  await loginPage.open();
});

test('cart badge updates when adding products', async ({ page }) => {
    inventory.addProductToCart(constant.text.sauceLabsBackPackText);
    inventory.addProductToCart(constant.text.sauceLabsBikeLightText);
    const cardCount = await inventory.getCardCount();
    expect(cardCount).toBe(2);
});

test('products can be sorted by price low to high', async ({ page }) => {
    inventory.sortBy(constant.sortOptions.priceAsc); // it will click on sort
    const prices = await inventory.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
});