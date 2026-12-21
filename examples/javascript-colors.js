// Collect the successful runs
import { readFile } from 'node:fs/promises'

export async function summary(path) {
  const data = await readFile(path, 'utf8')
  const { runs } = JSON.parse(data)
  const count = runs.filter(run => run.verified).length
  return `Verified: ${count}`
}
