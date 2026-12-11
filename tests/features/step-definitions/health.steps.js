import { expect } from '@playwright/test'
import { StatusCodes } from 'http-status-codes'
import { EndPoints } from '../../utils/enums'
import { Given, When, Then } from '../../fixtures/test.fixture'
import { ConfigBrokerClient } from '../support/api/config.broker.client'
import { ConfigBrowserClient } from '../support/api/config.browser.client'

let client
let response

Given(
  'the Config Browser application is running',
  async function ({ configBrowserClient }) {
    client = configBrowserClient
  }
)

Given(
  'the Config Broker application is running',
  async function ({ configBrokerClient }) {
    client = configBrokerClient
  }
)

When('I check the health endpoint', async function () {
  response = await client.get(EndPoints.Health, StatusCodes.OK)
})

Then('I should receive a healthy response', async function () {
  if (
    client instanceof ConfigBrokerClient ||
    client instanceof ConfigBrowserClient
  ) {
    expect(response).toHaveProperty('message', 'success')
  } else {
    throw new Error('Unknown client type')
  }
})
