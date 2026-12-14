import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Instagram, Truck } from "lucide-react";
import PageHero from "../components/PageHero";
import WhatsAppButton from "../components/WhatsAppButton";
import { siteInfo, mapsUrl } from "../data/siteInfo";
import { useLanguage } from "../data/i18n";

const initial = {
  nome: "",
  email: "",
  telefono: "",
  messaggio: "",
  privacy: false,
};

function validate(v, t) {
  const e = {};
  if (v.nome.trim().length < 2) e.nome = t("Inserisci il tuo nome.", "Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = t("Inserisci un indirizzo email valido.", "Please enter a valid email address.");
  if (v.telefono && !/^[+\d][\d\s().-]{5,}$/.test(v.telefono.trim()))
    e.telefono = t("Inserisci un numero di telefono valido.", "Please enter a valid phone number.");
  if (v.messaggio.trim().length < 10)
    e.messaggio = t("Scrivi un messaggio di almeno 10 caratteri.", "Please enter a message of at least 10 characters.");
  if (!v.privacy)
    e.privacy = t("Devi accettare l\u2019informativa sulla privacy.", "You must accept the privacy policy.");
  return e;
}

export default function Contatti() {
  const { en, language, path, t } = useLanguage();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  useEffect(() => {
    setErrors({});
    setStatus({ type: "idle", text: "" });
  }, [language]);

  const onChange = (ev) => {
    const { name, value, type, checked } = ev.target;
    setValues((v) => ({ ...v, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const found = validate(values, t);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: "error", text: t("Controlla i campi evidenziati.", "Please check the highlighted fields.") });
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    if (!siteInfo.email) {
      setStatus({
        type: "error",
        text: t("L'indirizzo email della pasticceria non è ancora configurato.", "The pastry shop’s email address has not yet been configured."),
      });
      return;
    }
    const body = [
      `${t('Nome', 'Name')}: ${values.nome.trim()}`,
      `Email: ${values.email.trim()}`,
      ...(values.telefono.trim()
        ? [`${t('Telefono', 'Phone')}: ${values.telefono.trim()}`]
        : []),
      "",
      values.messaggio.trim(),
    ].join("\r\n");
    const subject = encodeURIComponent(t("Richiesta di informazioni", "Information request"));
    setStatus({
      type: "info",
      text: `${t("Completa l'invio nel tuo programma email. Se non si apre, scrivici direttamente a", 'Send the email from your email application. If it does not open, write to us directly at')} ${siteInfo.email}.`,
    });
    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `${name}-err` : undefined,
  });
  const err = (name) =>
    errors[name] && (
      <span className="field__error" id={`${name}-err`} role="alert">
        {errors[name]}
      </span>
    );

  return (
    <>
      <PageHero
        eyebrow={t('Contatti', 'Contact')}
        title={t('Vieni a trovarci', 'Come and visit us')}
        text={
          language === 'fr' ? <>
            Pour toute information, commande ou demande de devis pour un gâteau personnalisé, contactez-nous <strong><a href={`mailto:${siteInfo.email}`}>par e-mail</a></strong>, <strong>via le formulaire ci-dessous</strong> ou par <strong>message sur notre page <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></strong>.
          </> : language === 'es' ? <>
            Para información, pedidos o presupuestos de tartas personalizadas, contáctanos <strong><a href={`mailto:${siteInfo.email}`}>por correo electrónico</a></strong>, <strong>mediante el formulario siguiente</strong> o con un <strong>mensaje en nuestra página de <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></strong>.
          </> : en ? <>
            For information, orders or quotes for custom cakes, contact us{" "}
            <strong>{siteInfo.email ? <a href={`mailto:${siteInfo.email}`}>by email</a> : "by email"}</strong>,{" "}
            <strong>using the form below</strong> or by{" "}
            <strong>sending a message to our <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer">Instagram</a> page</strong>.
          </> : <>
            Per informazioni, ordini o preventivi su torte personalizzate puoi
            contattarci <strong>{siteInfo.email ? <a href={`mailto:${siteInfo.email}`}>via email</a> : "via email"}</strong>,{" "}
            <strong>tramite il modulo qui sotto</strong> o con un{" "}
            <strong>
              messaggio sulla nostra pagina{" "}
              <a
                href={siteInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </strong>
            .
          </>
        }
      />
      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <ul className="contact__list">
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <h3>{t('Indirizzo', 'Address')}</h3>
                  <p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${siteInfo.address.street}, ${siteInfo.address.city} ${t('su Google Maps (si apre in una nuova scheda)', 'on Google Maps (opens in a new tab)')}`}
                    >
                      {siteInfo.address.street}
                      <br />
                      {siteInfo.address.city}
                    </a>
                  </p>
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <div>
                  <h3>{t('Telefono', 'Phone')}</h3>
                  <p>
                    <a href={`tel:${siteInfo.phoneLink}`}>{siteInfo.phone}</a>
                  </p>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <h3>Email</h3>
                  <p>
                    {siteInfo.email ? (
                      <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                    ) : (
                      t("Email da inserire", "Email address not yet provided")
                    )}
                  </p>
                </div>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <div>
                  <h3>{t('Orari di apertura', 'Opening hours')}</h3>
                  <dl className="hours">
                    {siteInfo.hours.map((h) => (
                      <div key={h.day}>
                        <dt>{t(h.day, h.dayEn)}</dt>
                        <dd>{h.time === 'Chiuso' ? t('Chiuso', 'Closed') : h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>
            <div className="contact__actions">
              <WhatsAppButton />
              <a
                className="btn btn--dark"
                href={siteInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={18} aria-hidden="true" /> {t('Seguici su Instagram', 'Follow us on Instagram')}
              </a>
            </div>
            <section className="delivery-info" aria-labelledby="delivery-info-title">
              <h2 id="delivery-info-title">
                <Truck size={22} aria-hidden="true" /> {t('Informazioni sulle consegne', 'Delivery information')}
              </h2>
              <dl className="delivery-info__list">
                <div>
                  <dt>{t('Consegna a domicilio', 'Home delivery')}</dt>
                  <dd>{siteInfo.delivery.home}</dd>
                </div>
                <div>
                  <dt>{t('Consegna fuori Milano', 'Delivery outside Milan')}</dt>
                  <dd>{siteInfo.delivery.outsideMilan === 'Prezzo su richiesta' ? t(siteInfo.delivery.outsideMilan, 'Price on request') : siteInfo.delivery.outsideMilan}</dd>
                </div>
              </dl>
            </section>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <h2>{t('Richiedi informazioni', 'Request information')}</h2>
            <p>{t('Compila il modulo e inviaci uan richiesta via email', 'Fill in the form to send us an enquiry by email.')}</p>
            <div className="field">
              <label htmlFor="nome">{t('Nome e cognome *', 'Full name *')}</label>
              <input type="text" autoComplete="name" {...field("nome")} />
              {err("nome")}
            </div>
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input type="email" autoComplete="email" {...field("email")} />
              {err("email")}
            </div>
            <div className="field">
              <label htmlFor="telefono">{t('Telefono (facoltativo)', 'Phone (optional)')}</label>
              <input type="tel" autoComplete="tel" {...field("telefono")} />
              {err("telefono")}
            </div>
            <div className="field">
              <label htmlFor="messaggio">{t('Messaggio *', 'Message *')}</label>
              <textarea rows="5" {...field("messaggio")} />
              {err("messaggio")}
            </div>
            <div className="field field--check">
              <input
                type="checkbox"
                id="privacy"
                name="privacy"
                checked={values.privacy}
                onChange={onChange}
                aria-invalid={errors.privacy ? "true" : undefined}
                aria-describedby={errors.privacy ? "privacy-err" : undefined}
              />
              <label htmlFor="privacy">
                {language === 'fr' ? <>J’ai lu la <Link to={path('/privacy/')}>politique de confidentialité</Link> et j’accepte le traitement de mes données. *</> : language === 'es' ? <>He leído la <Link to={path('/privacy/')}>política de privacidad</Link> y consiento el tratamiento de mis datos. *</> : en ? <>I have read the <Link to={path('/privacy/')}>Privacy Policy</Link> and consent to the processing of my data. *</> : <>Ho letto la <Link to="/privacy/">Privacy Policy</Link> e acconsento al trattamento dei dati. *</>}
              </label>
            </div>
            {err("privacy")}
            <button type="submit" className="btn btn--dark">
              {t('Apri email', 'Open email')}
            </button>
            <p
              className={`form__status form__status--${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.text}
            </p>
          </form>
        </div>
      </section>

      <section className="map" aria-label={t('Mappa', 'Map')}>
        <iframe
          title={t('Mappa Google Maps della pasticceria', 'Google Maps location of the pastry shop')}
          src={`https://www.google.com/maps?q=${encodeURIComponent(siteInfo.mapsQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
