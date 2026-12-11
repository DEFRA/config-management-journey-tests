import { BasePage } from '../base.page'

export class ConfigBrowserHomePage extends BasePage {
  constructor(page) {
    super(page)
  }

  async navigateToHomePage() {
    await this.goto('/')
  }
}
