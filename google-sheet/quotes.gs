/**
 * NeG quote requests: Google Sheet, team alerts, customer replies, daily reminder.
 * Paste this whole file into the Sheet's Extensions > Apps Script. See docs/QUOTES.md.
 */
const TEAM_EMAIL = 'info@neg-agritech.com' // several addresses: 'a@x.com, b@x.com'
const COMPANY = 'NeG AgriTechnologies'
const PHONE = '+255 620 157 239'
const SHEET = 'Quotes'
const TIME_ZONE = 'Africa/Dar_es_Salaam'
const REMINDER_HOUR = 8 // Tanzanian time
const MAX_REPLIES_PER_DAY = 40 // free Gmail accounts can send about 100 emails a day

const HEADERS = [
  'Reference', 'Received', 'Status', 'Assigned to', 'Name', 'Phone', 'WhatsApp', 'Email', 'Service', 'Region',
  'District', 'Farm size', 'Water source', 'Start', 'Notes', 'Team notes', 'Language',
]
const STATUSES = ['New', 'Contacted', 'Assessment booked', 'Quoted', 'Won', 'Lost']

/** Run this once from the Apps Script editor. Running it again is safe. */
function setup() {
  const sheet = quoteSheet_()
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#0E3B2E').setFontColor('#FFFFFF')
  sheet.setFrozenRows(1)
  sheet.getRange('B2:B').setNumberFormat('d mmm yyyy, hh:mm')
  sheet.getRange('C2:C').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build(),
  )
  SpreadsheetApp.getActive().setSpreadsheetTimeZone(TIME_ZONE)

  ScriptApp.getProjectTriggers()
    .filter((trigger) => trigger.getHandlerFunction() === 'dailyReminder')
    .forEach((trigger) => ScriptApp.deleteTrigger(trigger))
  ScriptApp.newTrigger('dailyReminder').timeBased().everyDays(1).atHour(REMINDER_HOUR).inTimezone(TIME_ZONE).create()

  MailApp.sendEmail(TEAM_EMAIL, 'Quote requests are set up', 'New quote requests from the website will arrive here.')
}

/** Receives a request from the website. */
function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents)
    if (data.website) return answer_({ ok: true, reference: '' }) // filled in by a spam program

    const quote = {}
    const limits = {
      service: 80, region: 40, district: 80, size: 12, unit: 20, water: 40, start: 40, notes: 1500, name: 80,
      phone: 25, email: 120, language: 2,
    }
    Object.keys(limits).forEach((key) => {
      quote[key] = String(data[key] || '').trim().slice(0, limits[key])
    })
    if (!quote.name || !quote.service || quote.phone.replace(/\D/g, '').length < 9) {
      return answer_({ ok: false, error: 'Name, phone and service are needed' })
    }

    quote.whatsapp = whatsappLink_(quote.phone)
    quote.reference = save_(quote)

    // The request is safe in the Sheet now, so a problem with email must not lose it.
    try {
      alertTeam_(quote)
      replyToCustomer_(quote)
    } catch (error) {
      console.error('Email problem for ' + quote.reference + ': ' + error)
    }
    return answer_({ ok: true, reference: quote.reference })
  } catch (error) {
    console.error(error)
    return answer_({ ok: false, error: 'The request could not be saved' })
  }
}

/** Opening the web app address in a browser shows that it works. */
function doGet() {
  return ContentService.createTextOutput('NeG quote requests: ready')
}

/** Every morning: lists requests still marked New after 24 hours. */
function dailyReminder() {
  const rows = quoteSheet_().getDataRange().getValues().slice(1)
  const dayAgo = Date.now() - 24 * 60 * 60 * 1000
  const waiting = rows.filter((row) => row[2] === 'New' && row[1] instanceof Date && row[1].getTime() < dayAgo)
  if (!waiting.length) return

  const list = waiting.map((row) => `${row[0]}  ${row[4]}, ${row[5]}\n${row[8]}, ${row[9]}\n${row[6]}`).join('\n\n')
  MailApp.sendEmail(
    TEAM_EMAIL,
    `${waiting.length} quote request${waiting.length > 1 ? 's' : ''} waiting for an answer`,
    `Still marked "New" after 24 hours:\n\n${list}\n\nChange the status in the Sheet once you have contacted them:\n${SpreadsheetApp.getActive().getUrl()}`,
  )
}

function save_(quote) {
  const lock = LockService.getScriptLock() // two requests at once must not get the same number
  lock.waitLock(15000)
  try {
    const sheet = quoteSheet_()
    const now = new Date()
    const year = Utilities.formatDate(now, TIME_ZONE, 'yyyy')
    const store = PropertiesService.getScriptProperties()
    const number = Number(store.getProperty('count-' + year) || 0) + 1
    store.setProperty('count-' + year, String(number))
    const reference = `NEG-${year}-${String(number).padStart(3, '0')}`

    sheet.appendRow([
      reference, now, 'New', '', quote.name, quote.phone, quote.whatsapp, quote.email, quote.service, quote.region,
      quote.district, quote.size ? `${quote.size} ${quote.unit}` : '', quote.water, quote.start, quote.notes, '',
      quote.language === 'sw' ? 'Swahili' : 'English',
    ].map(plain_))
    SpreadsheetApp.flush()
    return reference
  } finally {
    lock.releaseLock()
  }
}

function alertTeam_(quote) {
  const lines = [
    `Reference: ${quote.reference}`,
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    quote.email && `Email: ${quote.email}`,
    `Service: ${quote.service}`,
    `Location: ${[quote.district, quote.region].filter(Boolean).join(', ')}`,
    quote.size && `Farm size: ${quote.size} ${quote.unit}`,
    quote.water && `Water source: ${quote.water}`,
    quote.start && `Start: ${quote.start}`,
    quote.language === 'sw' && 'Language: Swahili',
    quote.notes && `\nNotes: ${quote.notes}`,
    `\nReply on WhatsApp: ${quote.whatsapp}`,
    `Open the Sheet: ${SpreadsheetApp.getActive().getUrl()}`,
  ]
  const options = isEmail_(quote.email) ? { replyTo: quote.email } : {}
  MailApp.sendEmail(
    TEAM_EMAIL,
    `New quote request ${quote.reference}: ${quote.service}, ${quote.region}`,
    lines.filter(Boolean).join('\n'),
    options,
  )
}

/** One reply per address per 6 hours, with a daily limit, so the form cannot be used to send spam. */
function replyToCustomer_(quote) {
  if (!isEmail_(quote.email)) return
  const cache = CacheService.getScriptCache()
  const seen = 'reply-' + Utilities.base64Encode(quote.email.toLowerCase()).slice(0, 200)
  if (cache.get(seen)) return

  const store = PropertiesService.getScriptProperties()
  const today = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd')
  const [day, sent] = (store.getProperty('replies') || '').split('|')
  const count = day === today ? Number(sent) : 0
  if (count >= MAX_REPLIES_PER_DAY) return

  const reply = quote.language === 'sw' ? swahiliReply_(quote.reference) : englishReply_(quote.reference)
  MailApp.sendEmail(quote.email, reply.subject, reply.lines.join('\n'), {
    name: COMPANY,
    replyTo: TEAM_EMAIL.split(',')[0].trim(),
  })
  cache.put(seen, '1', 21600)
  store.setProperty('replies', `${today}|${count + 1}`)
}

function englishReply_(reference) {
  return {
    subject: `We have your request (${reference})`,
    lines: [
      'Hello,',
      '',
      `Thank you for asking ${COMPANY} for a quote. Your reference is ${reference}.`,
      '',
      'Our team will contact you to talk about your land, water and crops. If your project needs one, the next step is a farm assessment on site. After that you receive a clear quote.',
      '',
      `For anything urgent, call or WhatsApp us on ${PHONE}.`,
      '',
      'Asante sana,',
      COMPANY,
      'https://neg-agritech.com',
    ],
  }
}

function swahiliReply_(reference) {
  return {
    subject: `Tumepokea ombi lako (${reference})`,
    lines: [
      'Habari,',
      '',
      `Asante kwa kuomba makadirio ya bei kutoka ${COMPANY}. Namba ya ombi lako ni ${reference}.`,
      '',
      'Timu yetu itawasiliana nawe kuzungumza kuhusu shamba, maji na mazao yako. Ikiwa mradi wako unahitaji, hatua inayofuata ni tathmini ya shamba. Baada ya hapo utapokea bei iliyo wazi.',
      '',
      `Kwa jambo la haraka, tupigie simu au tuandikie WhatsApp: ${PHONE}.`,
      '',
      'Asante sana,',
      COMPANY,
      'https://neg-agritech.com',
    ],
  }
}

function quoteSheet_() {
  const file = SpreadsheetApp.getActive()
  return file.getSheetByName(SHEET) || file.insertSheet(SHEET, 0)
}

/** Stores text exactly as typed: no formulas, and 0620… keeps its zero. */
function plain_(value) {
  return typeof value === 'string' && value ? "'" + value : value
}

/** 0620 157 239, 620157239 and +255 620 157 239 all open the same chat. */
function whatsappLink_(phone) {
  let digits = phone.replace(/\D/g, '').replace(/^00/, '')
  if (digits.length === 10 && digits[0] === '0') digits = '255' + digits.slice(1)
  else if (digits.length === 9 && !phone.startsWith('+')) digits = '255' + digits
  return 'https://wa.me/' + digits
}

function isEmail_(text) {
  return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(text)
}

function answer_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}
