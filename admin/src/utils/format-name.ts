export const formatName = (name?: string): string => {
  if (!name) {
    return ''
  }

  const lastPart = name.split('.').pop() || ''
  return lastPart.replace(/^./, (c: string) => c.toUpperCase())
}
