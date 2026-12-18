import { BasePage } from '../base.page'
import { expect } from '@playwright/test'
import { localS3FileMapping } from '../../../../utils/files'

export class ConfigBrowserHomePage extends BasePage {
  constructor(page) {
    super(page)
    this.notificationsLink = page.getByRole('link', { name: 'Notifications' })
  }

  async navigateToHomePage() {
    await this.goto('/')
  }
  async seeNotificationForNewConfigVersion(version, grant) {
    await this.notificationsLink.click()
    await expect(
      this.page
        .locator('.govuk-summary-list__key')
        .filter({ hasText: 'grant' })
        .locator('//following-sibling::dd')
        .nth(0)
    ).toHaveText(grant)
    await expect(
      this.page
        .locator('.govuk-summary-list__key')
        .filter({ hasText: 'version' })
        .locator('//following-sibling::dd')
        .nth(0)
    ).toHaveText(version)
  }
  async browseConfigVersion(version, grant) {
    await this.navigateToHomePage()
    await this.page.getByRole('link', { name: `${grant}` }).click()
    await this.page.getByRole('link', { name: `${version}` }).click()
  }

  async seeAllConfigurationFiles(version, grant) {
    const localS3Files = await localS3FileMapping(grant, version)
    await Promise.all(
      localS3Files.map((localS3File) =>
        expect(
          this.page.getByRole('link', { name: localS3File.s3 })
        ).toBeVisible()
      )
    )
  }
}
