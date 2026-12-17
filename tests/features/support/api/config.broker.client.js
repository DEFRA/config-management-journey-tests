import { BaseClient } from './base.client'
import {
  S3Client,
  S3ServiceException,
  PutObjectCommand
} from '@aws-sdk/client-s3'
import { readFile } from 'node:fs/promises'
import { EndPoints } from '../../../utils/enums'
import { StatusCodes } from 'http-status-codes'

export class ConfigBrokerClient extends BaseClient {
  async get(url, statusCode, options = undefined) {
    return await super.get(url, statusCode, options)
  }

  async post(url, statusCode, options = undefined) {
    return await super.post(url, statusCode, options)
  }

  async uploadFile(file, destinationPath) {
    const client = new S3Client({ forcePathStyle: true })
    const bucketName = process.env.CONFIG_BUCKET_NAME
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: destinationPath,
      Body: await readFile(file)
    })

    try {
      await client.send(command)
    } catch (error_) {
      if (
        error_ instanceof S3ServiceException &&
        error_.name === 'EntityTooLarge'
      ) {
        console.error(
          `Error from S3 while uploading object to ${bucketName}. \
The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) \
or the multipart upload API (5TB max).`
        )
      } else if (error_ instanceof S3ServiceException) {
        console.error(
          `Error from S3 while uploading object to ${bucketName}.  ${error_.name}: ${error_.message}`
        )
      } else {
        throw error_
      }
    }
    return destinationPath
  }
  async notifyNewConfigVersion(
    grant,
    version,
    uploadedFiles,
    status = 'active',
    user = '12345'
  ) {
    return await super.post(EndPoints.Api.ReleaseConfig, StatusCodes.ACCEPTED, {
      data: {
        grant,
        version,
        files: uploadedFiles,
        status: status,
        user: user
      }
    })
  }
}
