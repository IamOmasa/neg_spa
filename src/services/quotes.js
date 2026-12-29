import { site } from '@/config/site'
import { quoteText } from '@/data/quoteText'
import { emailTeam } from './email'

const english = quoteText.en.message

/** The request as text lines. `labels` and `translate` put them in the customer's language. */
export const quoteLines = (form, labels = english, translate = (choice) => choice) => [
  `${labels.service}: ${translate(form.service)}`,
  form.region &&
    `${labels.location}: ${[form.district, translate(form.region)].filter(Boolean).join(', ')}`,
  form.size && `${labels.size}: ${form.size} ${translate(form.unit)}`,
  form.water && `${labels.water}: ${translate(form.water)}`,
  form.start && `${labels.start}: ${translate(form.start)}`,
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
    message: [
      'QUOTE REQUEST',
      ...quoteLines(form),
      form.language === 'sw' && 'Customer language: Swahili',
    ]
      .filter(Boolean)
      .join('\n'),
    source: 'Website quote page',
  })
  return ''
}
