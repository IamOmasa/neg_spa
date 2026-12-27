import { reactive, ref } from 'vue'
import { site } from '@/config/site'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/** Contact form state and sending: email through EmailJS, or a ready-made WhatsApp message. */
export function useInquiry(topic) {
  const form = reactive({ name: '', phone: '', email: '', topic, message: '' })
  const status = ref('idle') // idle | sending | sent | failed

  async function sendEmail() {
    status.value = 'sending'
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: form.name,
          user_email: form.email,
          user_phone: form.phone,
          product_name: form.topic,
          message: `Interested in: ${form.topic}\n\n${form.message}`,
          source: 'Website contact page',
        },
        { publicKey },
      )
      status.value = 'sent'
      Object.assign(form, { name: '', phone: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS could not send the message:', error)
      status.value = 'failed'
    }
  }

  function whatsappLink() {
    const lines = [
      `Hello ${site.name},`,
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      `Interested in: ${form.topic}`,
      form.message && `\n${form.message}`,
    ]
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`
  }

  return { form, status, sendEmail, whatsappLink }
}
