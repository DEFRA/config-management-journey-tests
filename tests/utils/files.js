import fs from 'node:fs'
import path from 'node:path'

const dataDir = './tests/data'

function traverseDir(dir) {
  const files = []
  fs.readdirSync(dir).forEach((file) => {
    let fullPath = path.join(dir, file)
    if (fs.lstatSync(fullPath).isDirectory()) {
      files.push(...traverseDir(fullPath))
    } else {
      files.push(fullPath)
    }
  })
  return files
}

export async function localS3FileMapping(grant, version) {
  const localS3FileMappings = []
  const s3VersionPath = `${grant}/${version}`
  const configFiles = traverseDir(`${dataDir}/${grant}`)
  configFiles.forEach((file) => {
    const suffix = file.split(`${grant}/`).pop()
    const destinationPath = `${s3VersionPath}/${suffix}`
    localS3FileMappings.push({ local: file, s3: destinationPath })
  })
  return localS3FileMappings
}
