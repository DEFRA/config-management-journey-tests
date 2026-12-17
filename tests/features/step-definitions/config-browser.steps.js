import { Given } from '../../fixtures/test.fixture'

Given(
  /^I see a notification for the new config version "([^"]*)" for the "([^"]*)" grant$/,
  async function ({ configBrowserHomePage }, version, grant) {
    await configBrowserHomePage.navigateToHomePage()
    await configBrowserHomePage.seeNotificationForNewConfigVersion(
      version,
      grant
    )
  }
)

Given(
  /^I should be able to browse the new config version "([^"]*)" for the "([^"]*)" grant$/,
  async function ({ configBrowserHomePage }, version, grant) {
    await configBrowserHomePage.browseConfigVersion(version, grant)
  }
)

Given(
  /^I should see all configuration files for the new config version "([^"]*)" for the "([^"]*)" grant$/,
  async function ({ configBrowserHomePage }, version, grant) {
    await configBrowserHomePage.seeAllConfigurationFiles(version, grant)
  }
)
