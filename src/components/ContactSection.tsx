import { useState, type FormEvent } from 'react'
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { portfolioConfig, uiCopy, type Lang } from '../data/portfolio'

interface ContactSectionProps {
  lang: Lang
}

export function ContactSection({ lang }: ContactSectionProps) {
  const { contact } = portfolioConfig
  const copy = uiCopy.contact

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiryType, setInquiryType] = useState<'hiring' | 'consulting' | 'other'>('hiring')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // If Web3Forms key is not yet configured, open a prefilled mailto link smoothly
    if (!contact.web3formsAccessKey) {
      const subjectLabel = copy.form.inquiryOptions[inquiryType][lang]
      const subject = encodeURIComponent(`[Portafolio] ${subjectLabel} — ${name}`)
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }

    setStatus('submitting')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: contact.web3formsAccessKey,
          name,
          email,
          subject: `[Portafolio] ${copy.form.inquiryOptions[inquiryType][lang]} — ${name}`,
          message,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setStatus('success')
        setName('')
        setEmail('')
        setMessage('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const whatsappHref = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
        contact.whatsappDefaultMessage[lang],
      )}`
    : ''

  return (
    <section id="contact" className="section-divider mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left info column */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#2dd4bf]">
            {copy.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#f5f7fa] sm:text-3xl">
            {copy.title[lang]}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#98a2b3] sm:text-base">
            {copy.subtitle[lang]}
          </p>

          <div className="mt-8 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#667085]">
              {copy.directChannels[lang]}
            </p>

            <div className="surface-card flex items-center justify-between rounded-xl px-4 py-3.5">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 text-sm text-[#eef1f5] hover:text-[#2dd4bf]"
              >
                <Mail className="h-4 w-4 text-[#2dd4bf]" />
                <span>{contact.email}</span>
              </a>
              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="rounded-md p-1.5 text-[#98a2b3] transition-colors hover:bg-white/[0.06] hover:text-[#eef1f5] cursor-pointer"
                aria-label="Copy email"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#2dd4bf]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="surface-card surface-card-interactive flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-[#eef1f5]"
            >
              <GithubIcon className="h-4 w-4 text-[#2dd4bf]" />
              <span>github.com/GiovannyS</span>
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="surface-card surface-card-interactive flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-[#eef1f5]"
            >
              <LinkedinIcon className="h-4 w-4 text-[#2dd4bf]" />
              <span>LinkedIn</span>
            </a>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="surface-card surface-card-interactive flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-[#eef1f5]"
              >
                <MessageCircle className="h-4 w-4 text-[#2dd4bf]" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="surface-card space-y-5 rounded-xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#cbd5e1]"
                >
                  {copy.form.name[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.form.namePlaceholder[lang]}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b0e13] px-3.5 py-2.5 text-sm text-[#eef1f5] placeholder-[#667085] outline-none transition-colors focus:border-[#2dd4bf]/60"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#cbd5e1]"
                >
                  {copy.form.email[lang]}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.form.emailPlaceholder[lang]}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b0e13] px-3.5 py-2.5 text-sm text-[#eef1f5] placeholder-[#667085] outline-none transition-colors focus:border-[#2dd4bf]/60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-inquiry"
                className="block text-xs font-medium text-[#cbd5e1]"
              >
                {copy.form.inquiryType[lang]}
              </label>
              <select
                id="contact-inquiry"
                value={inquiryType}
                onChange={(e) =>
                  setInquiryType(e.target.value as 'hiring' | 'consulting' | 'other')
                }
                className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b0e13] px-3.5 py-2.5 text-sm text-[#eef1f5] outline-none transition-colors focus:border-[#2dd4bf]/60"
              >
                <option value="hiring">{copy.form.inquiryOptions.hiring[lang]}</option>
                <option value="consulting">{copy.form.inquiryOptions.consulting[lang]}</option>
                <option value="other">{copy.form.inquiryOptions.other[lang]}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#cbd5e1]"
              >
                {copy.form.message[lang]}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.form.messagePlaceholder[lang]}
                className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#0b0e13] px-3.5 py-2.5 text-sm text-[#eef1f5] placeholder-[#667085] outline-none transition-colors focus:border-[#2dd4bf]/60"
              />
            </div>

            {status === 'success' && (
              <div className="rounded-lg border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-4 py-3 text-sm text-[#5eead4]">
                <p className="font-medium">{copy.form.successTitle[lang]}</p>
                <p className="mt-0.5 text-xs text-[#99f6e4]">{copy.form.successText[lang]}</p>
              </div>
            )}

            {status === 'error' && (
              <div className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {copy.form.errorText[lang]}
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                id="contact-submit-btn"
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2dd4bf] px-5 py-2.5 text-sm font-semibold text-[#061312] transition-colors hover:bg-[#5eead4] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? copy.form.sending[lang] : copy.form.submit[lang]}
              </button>

              {!contact.web3formsAccessKey && (
                <p className="font-mono text-[11px] text-[#667085]">
                  Web3Forms ready · mailto fallback
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
