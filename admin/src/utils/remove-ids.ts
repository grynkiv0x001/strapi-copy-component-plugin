export const removeIds = (data: any): any => {
  if (Array.isArray(data)) {
    return data.map(removeIds)
  }

  if (typeof data === 'object' && data !== null) {
    const isMedia =
      typeof data.mime === 'string' &&
      typeof data.url === 'string' &&
      (data.provider === 'local' || data.provider === 'cloudinary')

    if (isMedia) {
      return { ...data }
    }

    const { id, ...rest } = data

    const cleaned = Object.entries(rest).reduce(
      (acc, [key, value]) => {
        acc[key] = removeIds(value)
        return acc
      },
      {} as Record<string, any>
    )

    return cleaned
  }

  return data
}
