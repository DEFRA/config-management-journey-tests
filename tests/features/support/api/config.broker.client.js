import { BaseClient } from './base.client'

export class ConfigBrokerClient extends BaseClient {
  async get(url, statusCode, options = undefined) {
    return await super.get(url, statusCode, options)
  }

  async post(url, statusCode, options = undefined) {
    return await super.post(url, statusCode, options)
  }
}
