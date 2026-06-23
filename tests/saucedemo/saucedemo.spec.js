// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';

test.describe('SauceDemo E2E Suite', () => {

  test('Scenario 1: Successful Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify redirection to inventory/products list page
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(inventoryPage.titleSpan).toBeVisible();
    await expect(inventoryPage.titleSpan).toHaveText('Products');

    // Confirm that the products list loads and has items
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
    const itemCount = await inventoryPage.inventoryItems.count();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('Scenario 2: Add Products To Cart and Remove One', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add backpack and shirt to cart
    const product1 = 'Sauce Labs Backpack';
    const product2 = 'Sauce Labs Bolt T-Shirt';
    await inventoryPage.addItemToCart(product1);
    await inventoryPage.addItemToCart(product2);

    // Verify badge displays count of 2
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Go to cart page
    await inventoryPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);

    // Assert both products exist in cart list
    expect(await cartPage.isProductInCart(product1)).toBe(true);
    expect(await cartPage.isProductInCart(product2)).toBe(true);

    // Remove first product (backpack)
    await cartPage.removeProduct(product1);

    // Verify backpack is gone, but shirt is still present
    expect(await cartPage.isProductInCart(product1)).toBe(false);
    expect(await cartPage.isProductInCart(product2)).toBe(true);

    // Verify cart count updates to 1
    const badgeCount = await inventoryPage.getCartBadgeCount();
    expect(badgeCount).toBe(1);
  });

  test('Scenario 3: Complete Checkout Flow', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    const product = 'Sauce Labs Backpack';
    await inventoryPage.addItemToCart(product);

    // Proceed to checkout information page
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    // Fill shipping form and continue to overview
    await checkoutPage.fillShippingInformation('John', 'Doe', '12345');
    await checkoutPage.clickContinue();

    // Verify summary matches selected item
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    expect(await checkoutPage.isProductInSummary(product)).toBe(true);

    // Complete purchase
    await checkoutPage.clickFinish();

    // Verify final order complete page
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(checkoutPage.completeHeader).toBeVisible();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('Optional Scenario 4: Successful Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Log out using the sidebar menu
    await inventoryPage.logout();

    // Verify user is redirected back to the login page
    expect(page.url()).toBe('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });

});
