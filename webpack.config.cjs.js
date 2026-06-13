import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default {
  mode: 'production',
  entry: './index.js',
  module: {
    rules: [
      { test: /\.(csv|txt)$/i, type: 'asset/source' }
    ]
  },
  output: {
    library: {
      name: 'abbrevIso',
      type: 'var',
      export: 'default'
    },
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },
  performance: {
    maxEntrypointSize: 2 * 1024 * 1024,
    maxAssetSize: 2 * 1024 * 1024
  }
}
