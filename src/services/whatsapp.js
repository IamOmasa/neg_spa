import { site } from '@/config/site'

/** Link that opens a WhatsApp chat with NeG and these lines already typed. */
export const whatsappTo = (lines) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
