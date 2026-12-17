import { Given } from '../../fixtures/test.fixture'
import { localS3FileMapping } from '../../utils/files'

Given(
  /^create a new config version "([^"]*)" for the "([^"]*)" grant via the config broker$/,
  async function ({ configBrokerClient }, version, grant) {
    const localS3Files = await localS3FileMapping(grant, version)
    const uploadedFiles = await Promise.all(
      localS3Files.map(async ({ local, s3 }) => {
        await configBrokerClient.uploadFile(local, s3)
        return s3
      })
    )
    await configBrokerClient.notifyNewConfigVersion(
      grant,
      version,
      uploadedFiles
    )
  }
)
