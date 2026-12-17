import { expect } from '@playwright/test'
import { StatusCodes } from 'http-status-codes'

export class BaseClient {
  constructor(apiContext, serviceName = '') {
    this.apiContext = apiContext
    this.serviceName = serviceName
  }

  prepareRemoteRequest(url, options) {
    if (process.env.apiKey !== undefined) {
      if (options !== undefined && options !== null) {
        if (!options.headers) {
          options.headers = {}
        }
        options.headers['Content-Type'] = 'application/json'
      } else {
        options = {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      }
      const absoluteUrl =
        this.serviceName &&
        this.serviceName === 'grants-config-broker' &&
        process.env.ENVIRONMENT === 'dev' &&
        process.env.CDP === undefined
          ? `/${this.serviceName}` + url
          : url
      const apiKeyOptions = options
      return { apiKeyOptions, absoluteUrl }
    } else {
      return { apiKeyOptions: options, absoluteUrl: url }
    }
  }

  async get(url, statusCode, options = undefined) {
    const { apiKeyOptions, absoluteUrl } = this.prepareRemoteRequest(
      url,
      options
    )
    options = apiKeyOptions
    url = absoluteUrl
    const response = await this.apiContext.get(url, options)
    expect(response.status()).toEqual(statusCode)
    return await response.json()
  }

  async post(url, statusCode, options = undefined) {
    const { apiKeyOptions, absoluteUrl } = this.prepareRemoteRequest(
      url,
      options
    )
    options = apiKeyOptions
    url = absoluteUrl
    const response = await this.apiContext.post(url, options)
    expect(response.status()).toEqual(statusCode)
    if (
      statusCode === StatusCodes.NO_CONTENT ||
      statusCode === StatusCodes.ACCEPTED
    ) {
      return {}
    } else {
      return await response.json()
    }
  }

  async postWithResponseReturn(url, options = undefined) {
    const { apiKeyOptions, absoluteUrl } = this.prepareRemoteRequest(
      url,
      options
    )
    options = apiKeyOptions
    url = absoluteUrl
    return await this.apiContext.post(url, options)
  }

  async put(url, statusCode, options = undefined) {
    const { apiKeyOptions, absoluteUrl } = this.prepareRemoteRequest(
      url,
      options
    )
    options = apiKeyOptions
    url = absoluteUrl
    const response = await this.apiContext.put(url, options)
    expect(response.status()).toEqual(statusCode)
    return await response.json()
  }
}
