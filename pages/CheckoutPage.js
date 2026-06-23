class CheckoutPage {
  constructor(page) {
    this.page = page;

    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async fillShippingInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async isProductInSummary(itemName) {
    const itemLocator = this.page.locator('[data-test="inventory-item-name"]', { hasText: itemName });
    return await itemLocator.isVisible();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async getSuccessMessage() {
    return await this.completeHeader.textContent() || '';
  }
}

export { CheckoutPage };
