import PageHero from '../components/PageHero';
import { siteInfo } from '../data/siteInfo';
import { useLanguage } from '../data/i18n';

export default function Privacy() {
  const { en, language, t } = useLanguage();
  return (
    <>
      <PageHero eyebrow={t('Informativa', 'Information')} title={t('Privacy Policy', 'Privacy Policy')} />
      <section className="section">
        <div className="container prose">
          {language === 'fr' ? <>
          <p><strong>Texte provisoire.</strong> Faites rédiger ou vérifier cette politique par un professionnel avant sa publication.</p>
          <h2>Responsable du traitement</h2>
          <p>{siteInfo.name} — {siteInfo.address.street}, {siteInfo.address.city} — {siteInfo.email}</p>
          <h2>Données collectées</h2>
          <p>Le formulaire prépare un e-mail dans le logiciel de messagerie du visiteur avec son nom, son adresse e-mail, son numéro de téléphone facultatif et son message. Le site n’envoie ni ne conserve ces données : la demande n’est reçue que si le visiteur envoie l’e-mail depuis son logiciel.</p>
          <h2>Base juridique et conservation</h2>
          <p>Le traitement repose sur votre consentement et sur l’exécution de demandes précontractuelles. Les données sont conservées le temps nécessaire au traitement de la demande.</p>
          <h2>Vos droits</h2>
          <p>Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement en écrivant à {siteInfo.email}, et introduire une réclamation auprès de l’autorité italienne de protection des données.</p>
          </> : language === 'es' ? <>
          <p><strong>Texto provisional.</strong> Encarga la redacción o revisión de esta política a un profesional antes de publicarla.</p>
          <h2>Responsable del tratamiento</h2>
          <p>{siteInfo.name} — {siteInfo.address.street}, {siteInfo.address.city} — {siteInfo.email}</p>
          <h2>Datos recogidos</h2>
          <p>El formulario prepara un correo en la aplicación del visitante con su nombre, dirección de correo, teléfono opcional y mensaje. El sitio no envía ni guarda estos datos: la solicitud solo se recibe si el visitante envía el correo desde su aplicación.</p>
          <h2>Base jurídica y conservación</h2>
          <p>El tratamiento se basa en tu consentimiento y en la ejecución de solicitudes precontractuales. Los datos se conservan durante el tiempo necesario para gestionar la solicitud.</p>
          <h2>Tus derechos</h2>
          <p>Puedes solicitar el acceso, la rectificación, la supresión o la limitación del tratamiento de tus datos escribiendo a {siteInfo.email}, y presentar una reclamación ante la autoridad italiana de protección de datos.</p>
          </> : en ? <>
          <p><strong>Draft text.</strong> Have this policy drafted or reviewed by a professional before publication.</p>
          <h2>Data controller</h2>
          <p>{siteInfo.name} — {siteInfo.address.street}, {siteInfo.address.city} — {siteInfo.email || 'email address not yet provided'}</p>
          <h2>Data collected</h2>
          <p>The form prepares an email in the visitor’s email application with their name, email address, optional telephone number and message. The website neither sends nor stores this information: the request is received only if the visitor sends the email from their own email application.</p>
          <h2>Legal basis and retention</h2>
          <p>Processing is based on your consent and on carrying out pre-contractual requests. Data is retained for as long as needed to handle the request.</p>
          <h2>Your rights</h2>
          <p>You may request access to, rectification, erasure or restriction of your data by writing to {siteInfo.email || 'the email address to be provided'}, and lodge a complaint with the Italian Data Protection Authority.</p>
          </> : <>
          <p><strong>Testo provvisorio.</strong> Fai redigere o verificare questa informativa da un professionista prima della pubblicazione.</p>
          <h2>Titolare del trattamento</h2>
          <p>{siteInfo.name} — {siteInfo.address.street}, {siteInfo.address.city} — {siteInfo.email || 'email da inserire'}</p>
          <h2>Dati raccolti</h2>
          <p>Il modulo prepara un&rsquo;email con nome, indirizzo email, telefono (facoltativo) e messaggio nel programma di posta del visitatore. Il sito non invia né salva questi dati: la richiesta viene ricevuta solo se il visitatore invia l&rsquo;email dal proprio programma di posta.</p>
          <h2>Base giuridica e conservazione</h2>
          <p>Il trattamento si basa sul tuo consenso e sull&rsquo;esecuzione di richieste precontrattuali. I dati sono conservati per il tempo necessario a gestire la richiesta.</p>
          <h2>I tuoi diritti</h2>
          <p>Puoi chiedere accesso, rettifica, cancellazione e limitazione dei dati scrivendo a {siteInfo.email || 'email da inserire'}, e proporre reclamo al Garante per la protezione dei dati personali.</p>
          </>}
        </div>
      </section>
    </>
  );
}
