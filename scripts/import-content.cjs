// Runs the TypeScript import. Patches an @next/env interop issue that Payload hits under tsx.
const Module = require('module')
const origLoad = Module._load
Module._load = function (id, parent, isMain) {
  const result = origLoad.apply(this, arguments)
  if (id === '@next/env' && result && result.__esModule && !result.default) result.default = result
  return result
}

require('@next/env').loadEnvConfig(process.cwd(), true)
process.env.NODE_ENV ||= 'development' // lets Payload create or update the tables
require('tsx/cjs')
require('./import-content.ts')
