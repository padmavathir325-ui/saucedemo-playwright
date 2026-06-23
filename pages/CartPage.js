class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
  }

  _formatItemName(name) {
    return name.toLowerCase().replace(/\s+/g, '-');
  }

  async isProductInCart(itemName) {
    const itemLocator = this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName });
    return await itemLocator.isVisible();
  }

  async removeProduct(itemName) {
    const dataTestId = `remove-${this._formatItemName(itemName)}`;
    await this.page.locator(`[data-test="${dataTestId}"]`).click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}

export { CartPage };
