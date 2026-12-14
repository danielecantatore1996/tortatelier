import { MessageCircle } from 'lucide-react';
import { siteInfo } from '../data/siteInfo';
import { useLanguage } from '../data/i18n';

// Se "floating" è true il pulsante resta fisso in basso a destra
export default function WhatsAppButton({ floating = false, label }) {
  const { t } = useLanguage();
  const buttonLabel = label || t('Scrivici su WhatsApp', 'Message us on WhatsApp');
  if (!siteInfo.whatsappNumber) return null;

  const href = `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(t(siteInfo.whatsappMessage, 'Hello, I would like information about your products.'))}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={floating ? 'whatsapp-float' : 'btn btn--whatsapp'}
      aria-label={floating ? `${buttonLabel} ${t('(si apre in una nuova scheda)', '(opens in a new tab)')}` : undefined}
    >
      <MessageCircle size={floating ? 26 : 18} aria-hidden="true" />
      {!floating && <span>{buttonLabel}</span>}
    </a>
  );
}
