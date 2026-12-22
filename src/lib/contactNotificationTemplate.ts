import "server-only";

import { countries } from "../components/ContactSection/countries.data";
import { ro } from "../i18n/ro";
import type { ContactValidationResult } from "./validateContactForm";

type ValidatedContact = Extract<
  ContactValidationResult,
  { valid: true }
>["data"];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderContactNotificationHtml(
  contact: ValidatedContact,
): string {
  const name = escapeHtml(contact.name);
  const phone = escapeHtml(contact.phone);
  const selectedCountry = countries.find(
    (item) => item.code === contact.country,
  );
  const country = escapeHtml(
    selectedCountry ? ro.countries[selectedCountry.code] : contact.country,
  );
  // Escape first: only these template-generated breaks may become HTML.
  const message = contact.comment
    ? escapeHtml(contact.comment).replace(/\r\n|\r|\n/g, "<br>")
    : "Nu a fost inclus niciun mesaj.";

  return `<!DOCTYPE html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>EasyMath – Solicitare nouă</title>
</head>
<body style="margin:0;padding:0;background-color:#fff9f4;font-family:Arial,Helvetica,sans-serif;color:#111a32;-webkit-text-size-adjust:100%;word-wrap:break-word;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Ai primit o solicitare nouă de pe site-ul EasyMath.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#fff9f4">
<tr><td align="center" style="padding:28px 12px;">
<!--[if mso]><table role="presentation" width="576" align="center"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:576px;margin:0 auto;">
<tr><td style="padding:0 4px 18px;">
<span style="font-size:26px;font-weight:800;letter-spacing:-1.2px;color:#111a32;">Easy<span style="color:#c33540;">Math</span><span style="color:#8a71ee;">.</span></span>
</td></tr>
<tr><td bgcolor="#ffffff" style="border:1px solid #e9e5e5;border-radius:24px;overflow:hidden;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td bgcolor="#f45c62" height="6" style="font-size:0;line-height:0;height:6px;">&nbsp;</td></tr>
<tr><td bgcolor="#ffe4de" style="padding:30px 24px 28px;border-bottom:1px solid #f5d8d3;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td valign="top">
<p style="margin:0 0 10px;font-size:13px;line-height:18px;font-weight:700;color:#9a303a;">Formular de contact</p>
<h1 style="margin:0;font-size:30px;line-height:35px;letter-spacing:-0.8px;font-weight:800;color:#111a32;">Ai primit o<br>solicitare nouă!</h1>
<p style="margin:12px 0 0;font-size:15px;line-height:22px;color:#42475a;">Un vizitator a trimis o solicitare de pe site-ul EasyMath.</p>
</td><td width="66" align="right" valign="top">
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" bgcolor="#e9e3ff" width="56" height="56" style="border-radius:16px;font-size:29px;color:#6548bb;">✉</td></tr></table>
</td></tr>
</table>
</td></tr>
<tr><td style="padding:26px 24px 28px;">
<h2 style="margin:0 0 12px;font-size:17px;line-height:24px;">Datele solicitării</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
<tr><td width="44" valign="top" style="padding:14px 10px 14px 0;border-bottom:1px solid #e9e5e5;"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="36" height="36" align="center" bgcolor="#e9e3ff" style="border-radius:11px;font-size:19px;">👤</td></tr></table></td><td valign="middle" style="padding:12px 0;border-bottom:1px solid #e9e5e5;"><p style="font-size:12px;line-height:17px;color:#42475a;margin:0 0 3px;">Nume</p><p style="font-size:16px;line-height:22px;font-weight:bold;margin:0;">${name}</p></td></tr>
<tr><td width="44" valign="top" style="padding:14px 10px 14px 0;border-bottom:1px solid #e9e5e5;"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="36" height="36" align="center" bgcolor="#ffe4de" style="border-radius:11px;font-size:19px;">☎</td></tr></table></td><td valign="middle" style="padding:12px 0;border-bottom:1px solid #e9e5e5;"><p style="font-size:12px;line-height:17px;color:#42475a;margin:0 0 3px;">Telefon</p><p style="font-size:16px;line-height:22px;font-weight:bold;margin:0;color:#9a303a;"><a href="tel:${phone}" style="color:#9a303a;text-decoration:none;">${phone}</a></p></td></tr>
<tr><td width="44" valign="top" style="padding:14px 10px 14px 0;"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="36" height="36" align="center" bgcolor="#c9f3df" style="border-radius:11px;font-size:19px;">🌍</td></tr></table></td><td valign="middle" style="padding:12px 0;"><p style="font-size:12px;line-height:17px;color:#42475a;margin:0 0 3px;">Țară</p><p style="font-size:16px;line-height:22px;font-weight:bold;margin:0;">${country}</p></td></tr>
</table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:12px;">
<tr><td bgcolor="#fff9f4" style="padding:17px 18px;border:1px solid #e9e5e5;border-radius:14px;">
<p style="margin:0 0 8px;color:#42475a;font-size:12px;line-height:17px;font-weight:bold;">Mesaj</p>
<p style="margin:0;font-size:15px;line-height:23px;color:#111a32;">${message}</p>
</td></tr>
</table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:22px;">
<tr><td bgcolor="#e9e3ff" style="padding:14px 17px;border-radius:12px;font-size:14px;line-height:21px;color:#111a32;"><strong>Următorul pas:</strong> contactează persoana folosind numărul de telefon indicat.</td></tr>
</table>
</td></tr>
</table>
</td></tr>
<tr><td align="center" style="padding:22px 8px;color:#42475a;font-size:12px;line-height:19px;">
<strong style="font-size:14px;color:#111a32;">EasyMath</strong><br>
Matematica poate fi <span style="color:#6548bb;font-weight:bold;">mai simplă.</span><br>
<span style="display:inline-block;margin-top:10px;">Notificare automată de pe site-ul EasyMath.</span>
</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>
`;
}
