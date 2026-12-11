import { BaseClient } from './base.client'

export class ConfigBrowserClient extends BaseClient {
  async get(url, statusCode, options = undefined) {
    return await super.get(url, statusCode, options)
  }
}
