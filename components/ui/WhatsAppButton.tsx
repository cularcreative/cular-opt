export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/6281338571823?text=Hi%20Cular%21%20I%27m%20interested%20in%20your%20digital%20marketing%20services.%20Could%20you%20tell%20me%20more%20about%20what%20you%20offer%20and%20your%20pricing%3F"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-90 h-14 w-14 md:bottom-8.75 md:right-8.75"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/whatsapp-button.png" alt="Chat on WhatsApp" className="h-full w-full" />
    </a>
  )
}
