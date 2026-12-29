import { reactive, ref } from 'vue'
import { site } from '@/config/site'
import { emailTeam } from '@/services/email'
import { whatsappTo } from '@/services/whatsapp'

/** Contact form state and sending: by email, or as a ready-made WhatsApp message. */
export function useInquiry(topic) {
  const form = reactive({ name: '', phone: '', email: '', topic, message: '' })
  const status = ref('idle') // idle | sending | sent | failed

  async function sendEmail() {
    status.value = 'sending'
    try {
      await emailTeam({
        ...form,
        message: `Interested in: ${form.topic}\n\n${form.message}`,
        source: 'Website contact page',
      })
      status.value = 'sent'
      Object.assign(form, { name: '', phone: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS could not send the message:', error)
      status.value = 'failed'
    }
  }

  const whatsappLink = () =>
    whatsappTo([
      `Hello ${site.name},`,
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      `Interested in: ${form.topic}`,
      form.message && `\n${form.message}`,
    ])

  return { form, status, sendEmail, whatsappLink }
}
