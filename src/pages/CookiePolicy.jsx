import PageHero from '../components/PageHero';
import { useLanguage } from '../data/i18n';

export default function CookiePolicy() {
  const { en, language, t } = useLanguage();
  return (
    <>
      <PageHero eyebrow={t('Informativa', 'Information')} title={t('Cookie Policy', 'Cookie Policy')} />
      <section className="section">
        <div className="container prose">
          {language === 'fr' ? <>
          <p><strong>Texte provisoire.</strong> Faites vérifier cette politique par un professionnel avant sa publication.</p>
          <h2>Que sont les cookies ?</h2>
          <p>Les cookies sont de petits fichiers texte enregistrés par les sites sur l’appareil de l’utilisateur.</p>
          <h2>Cookies utilisés par ce site</h2>
          <p>Le site n’utilise pas ses propres cookies de profilage ou d’analyse. Des contenus tiers, comme la carte Google Maps sur la page Contact et Google Fonts, peuvent déposer leurs propres cookies ou recueillir des données techniques : consultez leurs politiques respectives.</p>
          <p>Les avis de la page d’accueil sont fournis par Revys et chargés automatiquement. Ce service peut recueillir des données de navigation ou utiliser des cookies : consultez la <a href="https://revys.io/legal/confidentialite" target="_blank" rel="noopener noreferrer">politique de confidentialité de Revys</a>.</p>
          <h2>Gestion des cookies</h2>
          <p>Vous pouvez supprimer ou bloquer les cookies dans les paramètres de votre navigateur. Si des outils statistiques ou marketing sont ajoutés, un bandeau de consentement sera nécessaire.</p>
          </> : language === 'es' ? <>
          <p><strong>Texto provisional.</strong> Encarga la revisión de esta política a un profesional antes de publicarla.</p>
          <h2>Qué son las cookies</h2>
          <p>Las cookies son pequeños archivos de texto que los sitios web guardan en el dispositivo del usuario.</p>
          <h2>Cookies utilizadas por este sitio</h2>
          <p>El sitio no utiliza cookies propias de perfilado ni de análisis. El contenido de terceros, como el mapa de Google Maps de la página de contacto y Google Fonts, puede instalar sus propias cookies o recoger datos técnicos: consulta sus respectivas políticas.</p>
          <p>Las opiniones de la página de inicio son proporcionadas por Revys y se cargan automáticamente. El servicio puede recoger datos de navegación o utilizar cookies: consulta la <a href="https://revys.io/legal/confidentialite" target="_blank" rel="noopener noreferrer">política de privacidad de Revys</a>.</p>
          <h2>Gestión de cookies</h2>
          <p>Puedes eliminar o bloquear las cookies desde la configuración de tu navegador. Si se añaden herramientas de estadísticas o marketing, será necesario un aviso de consentimiento.</p>
          </> : en ? <>
          <p><strong>Draft text.</strong> Have this policy reviewed by a professional before publication.</p>
          <h2>What cookies are</h2>
          <p>Cookies are small text files that websites save on a user’s device.</p>
          <h2>Cookies used by this website</h2>
          <p>The website does not use its own profiling or analytics cookies. Third-party content, such as the Google Maps map on the Contact page and Google Fonts, may set its own cookies or collect technical data: please consult the relevant policies.</p>
          <p>The reviews on the home page are provided by Revys and loaded automatically. The service may collect browsing data or use cookies: see the <a href="https://revys.io/legal/confidentialite" target="_blank" rel="noopener noreferrer">Revys privacy policy</a>.</p>
          <h2>Managing cookies</h2>
          <p>You can delete or block cookies in your browser settings. If analytics or marketing tools are added, a consent banner will be required.</p>
          </> : <>
          <p><strong>Testo provvisorio.</strong> Fai verificare questa informativa da un professionista prima della pubblicazione.</p>
          <h2>Cosa sono i cookie</h2>
          <p>I cookie sono piccoli file di testo che i siti salvano sul dispositivo dell&rsquo;utente.</p>
          <h2>Cookie utilizzati da questo sito</h2>
          <p>Il sito non utilizza cookie di profilazione né di analisi propri. Contenuti di terze parti, come la mappa Google Maps nella pagina Contatti e i caratteri di Google Fonts, possono impostare propri cookie o raccogliere dati tecnici: consulta le rispettive informative.</p>
          <p>Le recensioni nella Home sono fornite da Revys e vengono caricate automaticamente. Il servizio può raccogliere dati di navigazione o utilizzare cookie: consulta l&rsquo;<a href="https://revys.io/legal/confidentialite" target="_blank" rel="noopener noreferrer">informativa sulla privacy di Revys</a>.</p>
          <h2>Gestione dei cookie</h2>
          <p>Puoi cancellare o bloccare i cookie dalle impostazioni del tuo browser. Se aggiungerai strumenti di statistica o marketing, dovrai inserire un banner di consenso.</p>
          </>}
        </div>
      </section>
    </>
  );
}
