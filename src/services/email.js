const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/** Emails the NeG team through EmailJS. Rejects if it could not be sent. */
export async function emailTeam({ name, phone, email, topic, message, source }) {
  const { default: emailjs } = await import('@emailjs/browser')
  return emailjs.send(
    serviceId,
    templateId,
    {
      user_name: name,
      user_email: email,
      user_phone: phone,
      product_name: topic,
      message,
      source,
    },
    { publicKey },
  )
}
