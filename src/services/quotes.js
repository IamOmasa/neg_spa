import { site } from '@/config/site'
import { emailTeam } from './email'

/** The request as text lines, used for the email and the WhatsApp message. */
export const quoteLines = (form) => [
  `Service: ${form.service}`,
  form.region && `Location: ${[form.district, form.region].filter(Boolean).join(', ')}`,
  form.size && `Farm size: ${form.size} ${form.unit}`,
  form.water && `Water source: ${form.water}`,
  form.start && `Start: ${form.start}`,
  form.notes && `\n${form.notes}`,
]

async function saveToSheet(form) {
  const response = await fetch(site.quoteEndpoint, {
    method: 'POST',
    // Plain text, because Google Apps Script cannot answer the check browsers make for JSON.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(form),
    signal: AbortSignal.timeout(20000),
  })
  const result = await response.json()
  if (!result.ok) throw new Error(result.error || 'The request was not saved')
  return result.reference
}

/**
 * Saves the request in the Google Sheet and returns its reference number.
 * If the Sheet is not connected or does not answer, the team is emailed instead.
 */
export async function sendQuoteRequest(form) {
  if (site.quoteEndpoint) {
    try {
      return await saveToSheet(form)
    } catch (error) {
      console.error('Could not save to the Google Sheet, sending an email instead:', error)
    }
  }
  await emailTeam({
    name: form.name,
    phone: form.phone,
    email: form.email,
    topic: form.service,
    message: ['QUOTE REQUEST', ...quoteLines(form)].filter(Boolean).join('\n'),
    source: 'Website quote page',
  })
  return ''
}
