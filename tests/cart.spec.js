// @ts-check

const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const {Inventory} = require('../pages/Inventory');
const constant  = require('../data/constants');
const { Cart } = require('../pages/CartPages');

/** @type {LoginPage} */
let loginPage;
/** @type {Inventory} */
let inventory;
/** @type {Cart} */
let cart;
test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventory = new Inventory(page);
        cart = new Cart(page);
          await loginPage.open();
        await loginPage.login('users.standardUser.username', 'users.standardUser.password');
})



test("added products appear correctly in cart", async ({ page }) => {
    inventory.addProductToCart(constant.text.sauceLabsBackPackText);
     inventory.addProductToCart(constant.text.sauceLabsBikeLightText);

  await cart.goToCart();
  await expect(page).toHaveURL(constant.urls.cart);
  const itemNames = await cart.getAllCartNames();
  expect(itemNames).toEqual([constant.text.sauceLabsBackPackText, constant.text.sauceLabsBikeLightText]);

})

test('product can be removed from cart', async ({ page }) => {
  inventory.addProductToCart(constant.text.sauceLabsBackPackText);
     inventory.addProductToCart(constant.text.sauceLabsBikeLightText);
    await cart.goToCart();
    await cart.removeProduct(constant.text.sauceLabsBackPackText);
    const count=await cart.getCartItemCount();
    expect(count).toBe(1);
    const remainingNames = await cart.getAllCartNames();
    expect(remainingNames).toEqual([constant.text.sauceLabsBikeLightText]);
})

test('Add a product to cart and head to checkout  and user can proceed with right information ', async ({ page }) => {
  inventory.addProductToCart(constant.text.sauceLabsBackPackText);
     inventory.addProductToCart(constant.text.sauceLabsBikeLightText);
    await cart.goToCart();
    await cart.clickOnCheckout();
    await cart.fillInformation(
      constant.checkoutData.firstName, 
      constant.checkoutData.lastName, 
      constant.checkoutData.postalCode
    );
    cart.continueToOverview();
    await expect(page).toHaveURL(constant.urls.checkout2url);

    const subtotal = await cart.getSubtotal();
    const tax = await cart.getTax();
    const total=await cart.getTotalPrice();

    expect(total).toBeCloseTo(subtotal + tax, 2);
    cart.clickFinishButton();
    await expect(page).toHaveURL(constant.urls.thankYouPageUrl);
    await expect(cart.getCompleteHeaderButton).toHaveText('THANK YOU FOR YOUR ORDER');
})

