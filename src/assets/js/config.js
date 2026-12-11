/* Site configuration — edit without rebuilding.
 *
 * formEndpoint: where booking requests are POSTed (JSON).
 *   - 'send.php'  → bundled PHP handler (works on any PHP hosting; emails office@ and, optionally, Telegram).
 *   - any https URL (Formspree, Make/Zapier webhook, Google Apps Script, CRM) that accepts JSON.
 *   If the request fails, the visitor sees the phone number and a pre-filled email link,
 *   so no lead is lost silently.
 * fallbackEmail: used for the mailto fallback.
 * gtmId / metaPixelId: optional analytics (leave empty to disable).
 */
window.SITE_CONFIG = {
  formEndpoint: 'send.php',
  fallbackEmail: 'office@dr.vlyalko-clinic.com',
  phone: '+380679504545',
  phoneDisplay: '+38 (067) 950-45-45',
  gtmId: '',
  metaPixelId: '',
};
