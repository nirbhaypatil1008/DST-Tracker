export async function fetchJson(url: string, options?: RequestInit) {
  const response = await fetch(url, options)
  const text = await response.text()
  if (!response.ok) {
    const errorText = text || response.statusText || 'Request failed'
    throw new Error(errorText)
  }
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch (err) {
    throw new Error('Invalid JSON response from server')
  }
}
