export function getFormattedDateTime(dateString: string) {
  return new Date(dateString).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getFormattedDate(dateString: string) {
  return new Date(dateString).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
  })
}

export function getFormattedTime(dateString: string) {
  return new Date(dateString).toLocaleString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getFormattedMovieLength(lengthMinutes: number) {
  return `${Math.floor(lengthMinutes / 60)}:${(lengthMinutes % 60).toString().padStart(2, '0')}`
}
