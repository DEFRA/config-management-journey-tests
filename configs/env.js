export const TestEnv = 'local' | 'dev' | 'test' | 'docker'

export function getEnv() {
  const env = process.env.ENVIRONMENT

  if (!env) return 'local'

  if (env === 'docker') return 'local'

  if (!['local', 'dev', 'test'].includes(env)) {
    throw new Error(`Unsupported TEST_ENV: ${env}`)
  }

  return env
}
