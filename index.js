import fs from 'fs'
import path from 'path'
import { AbbrevIso } from 'abbreviso'

const packageRoot = path.dirname(import.meta.resolve('abbreviso').replace(/^file:/, ''))

const ltwa = fs.readFileSync(path.join(packageRoot, 'LTWA_2024-modified.csv'), 'utf8')
const shortWords = fs.readFileSync(path.join(packageRoot, 'shortwords.txt'), 'utf8')

export default new AbbrevIso(ltwa, shortWords)
