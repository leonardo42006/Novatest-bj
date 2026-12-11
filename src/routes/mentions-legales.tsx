import { createFileRoute, Link } from '@tanstack/react-router';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, LOCATION } from '@/lib/contact';
import { PageHeading } from '@/components/site';
import { pageHead } from '@/lib/site-data';

export const Route = createFileRoute('/mentions-legales')({
  head: () => pageHead('Mentions légales et confidentialité', 'Éditeur, conditions d’utilisation et protection des données des demandes de devis de NOVASTACK-BJ.'),
  component: Legal,
});

function Legal() {
  return <><PageHeading kicker="Informations légales" title="Mentions légales & confidentialité." description="Les informations utiles sur le site, son utilisation et vos données personnelles." />
    <section className="section"><div className="site-container"><div className="legal-content">
      <h2>Éditeur du site</h2><p>NOVASTACK-BJ<br />{LOCATION}<br /><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp : {WHATSAPP_DISPLAY}</a></p>
      <h2>Responsable de publication</h2><p>Léonardo AGBOTON</p>
      <h2>Hébergement</h2><p>Le site est hébergé sur l’infrastructure Cloudflare utilisée par Lovable. Les demandes de devis sont conservées dans Lovable Cloud.</p>
      <h2>Conditions d’utilisation</h2><p>Ce site présente NOVASTACK-BJ, ses services et des projets issus du parcours de ses membres ou réalisés en interne. Les informations sont fournies à titre indicatif et ne constituent pas un engagement contractuel. Toute prestation fait l’objet d’un devis ou d’un accord distinct.</p><p>L’origine des projets est précisée sur chaque fiche. Les projets personnels et internes ne sont pas présentés comme des commandes clients. Les contenus, textes, visuels et éléments graphiques ne peuvent être reproduits ou réutilisés sans autorisation, sous réserve des exceptions prévues par la loi.</p><p>L’utilisateur s’engage à ne pas utiliser le site à des fins illicites ni à transmettre de contenus portant atteinte aux droits d’autrui.</p>
      <h2>Données personnelles</h2><p>Le formulaire de devis recueille votre nom, votre adresse e-mail, votre numéro de téléphone, le type de projet souhaité, un budget à définir ensemble, votre message et votre consentement. Ces informations servent à examiner votre demande, à vous répondre et à assurer son suivi. Elles sont enregistrées dans Lovable Cloud et ne sont pas publiées sur le site. Seules les personnes autorisées à traiter votre demande y ont accès.</p>
      <h2>Durée de conservation</h2><p>Les demandes qui ne donnent pas lieu à une prestation sont supprimées automatiquement après douze mois sans échange. Une vérification quotidienne traite les demandes expirées. Les informations liées à une prestation sont exclues de cette purge et conservées selon les besoins de suivi et les obligations légales applicables.</p>
      <h2>Exercer vos droits</h2><p>Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression dans les conditions prévues par la loi, ou vous opposer à certains traitements. En attendant l’ouverture de notre adresse e-mail professionnelle, transmettez votre demande via <Link to="/contact">le formulaire de contact</Link> ou <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>, en précisant le droit concerné et les informations permettant de retrouver votre demande. Un justificatif d’identité peut être demandé si nécessaire.</p><p>Vous pouvez saisir l’Autorité de protection des données personnelles (APDP) du Bénin si vous estimez que vos droits ne sont pas respectés.</p>
      <h2>Services externes</h2><p>Le formulaire n’utilise pas de cookies publicitaires. Les images sont incluses dans les fichiers du site. Les polices sont chargées depuis un service externe. Les liens vers WhatsApp, les réseaux sociaux et Google Agenda ouvrent ces services, auxquels leurs propres règles de confidentialité s’appliquent.</p>
    </div></div></section></>;
}