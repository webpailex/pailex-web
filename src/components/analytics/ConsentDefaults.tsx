import Script from "next/script";

/**
 * Estado por defecto de Google Consent Mode v2. Se ejecuta antes que GTM y que
 * cualquier otro script de medición para que los tags ya encuentren definido
 * el consentimiento cuando se disparen.
 *
 * - Resto del mundo (incluido México): concedido.
 * - Espacio Económico Europeo, Reino Unido y Suiza: denegado, porque ahí Google
 *   exige consentimiento previo y el sitio todavía no tiene banner de cookies.
 *
 * Google aplica la regla más específica (la de región) sin importar el orden
 * de las dos declaraciones.
 */
const EEA_UK_CH_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU",
  "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES",
  "SE", "IS", "LI", "NO", "GB", "CH",
];

const GRANTED = {
  ad_storage: "granted",
  analytics_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
};

const DENIED_EEA = {
  ad_storage: "denied",
  analytics_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  region: EEA_UK_CH_REGIONS,
};

export default function ConsentDefaults() {
  return (
    <Script id="consent-defaults" strategy="beforeInteractive">
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', ${JSON.stringify(GRANTED)});
gtag('consent', 'default', ${JSON.stringify(DENIED_EEA)});`}
    </Script>
  );
}
