// Describe a single run
interface Run {
  id: number
  verified: boolean
}

export async function label(run: Promise<Run>): Promise<string> {
  const { id, verified } = await run
  return verified ? `Run ${id}` : 'Pending'
}
