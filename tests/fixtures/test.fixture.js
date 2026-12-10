import { request } from '@playwright/test'
import { test as base, createBdd } from 'playwright-bdd'
import { ConfigBrowserClient } from '../features/support/api/config.browser.client'
import { ConfigBrokerClient } from '../features/support/api/config.broker.client'
import { ConfigBrowserHomePage } from '../features/support/page-objects/config-browser/home.page'

export const test = base.extend({
  configBrowserPage: async ({ browser }, use) => {
    const context = await browser.newContext({})
    try {
      await use(await context.newPage())
    } finally {
      await context.close()
    }
  },
  // eslint-disable-next-line no-empty-pattern
  configBrokerClient: async ({}, use) => {
    const apiContext = await request.newContext({
      baseURL: process.env.configBrokerUrl
    })
    const configBrokerClient = new ConfigBrokerClient(
      apiContext,
      'grants-config-broker'
    )
    try {
      await use(configBrokerClient)
    } finally {
      await apiContext.dispose()
    }
  },
  // eslint-disable-next-line no-empty-pattern
  configBrowserClient: async ({}, use) => {
    const apiContext = await request.newContext({
      baseURL: process.env.configBrowserUrl
    })
    const configBrowserClient = new ConfigBrowserClient(
      apiContext,
      'grants-config-browser'
    )
    try {
      await use(configBrowserClient)
    } finally {
      await apiContext.dispose()
    }
  },

  configBrowserHomePage: async ({ configBrowserPage }, use) => {
    const configBrowserHomePage = new ConfigBrowserHomePage(configBrowserPage)
    await use(configBrowserHomePage)
  }
})

export const { Given, When, Then } = createBdd(test)
