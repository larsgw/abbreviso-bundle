import { AbbrevIso } from 'abbreviso'
import ltwa from 'abbreviso/LTWA_2024-modified.csv'
import shortWords from 'abbreviso/shortwords.txt'

export default new AbbrevIso(ltwa, shortWords)
