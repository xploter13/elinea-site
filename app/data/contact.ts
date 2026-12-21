const commercialWhatsApp = '5524992532511'
export const whatsappContactUrl = (message: string) => `https://wa.me/${commercialWhatsApp}?text=${encodeURIComponent(message)}`
