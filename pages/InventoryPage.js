class InventoryPage {
  constructor(page) {
    this.page = page;
    
    this.titleSpan = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    
    // Sidebar elements
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  _formatItemName(name) {
    return name.toLowerCase().replace(/\s+/g, '-');
  }

  async addItemToCart(itemName) {
    const dataTestId = `add-to-cart-${this._formatItemName(itemName)}`;
    await this.page.locator(`[data-test="${dataTestId}"]`).click();
  }

  async removeItemFromCart(itemName) {
    const dataTestId = `remove-${this._formatItemName(itemName)}`;
    await this.page.locator(`[data-test="${dataTestId}"]`).click();
  }

  async getCartBadgeCount() {
    if (await this.cartBadge.isVisible()) {
      const text = await this.cartBadge.textContent();
      return text ? parseInt(text, 10) : 0;
    }
    return 0;
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

export { InventoryPage };
