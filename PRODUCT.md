# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** parents looking for help for a child, often without knowing which professional or service they need.

**Secondary:**
- Adolescents, and adults seeking psychological or psychiatric care for themselves.
- Companies (HR, managers and teams), through PRAGMA Empresa.
- People and families with limited means, through Associació Pragma.

They are mainly in Molins de Rei and Baix Llobregat.

## Product Purpose

The site of Grup Pragma presents its centres and services, and guides people who don't know which professional they need towards the right service and a first contact.

Success is a first contact. A form message, a phone call and a WhatsApp count equally.

## Positioning

Two centres share criteria and refer cases internally, so a person moves between them without starting again:
- **Pragma Institut:** development, learning and support for children, adolescents and families.
- **Pragma Clínic:** clinical psychology, psychiatry and mental health.

A multidisciplinary assessment and diagnosis process (Avaluació i diagnòstic) connects with both.

## Operating Context

- First contact happens by form, phone, WhatsApp or email, or in person at either centre in Molins de Rei.
- The team coordinates with families, schools and local services (EAP, CSMIJ).
- PRAGMA Empresa offers three lines: Assist (workers), Managers and Teams. Prices go in a specific commercial proposal, not on the site.
- Associació Pragma is a non-profit with its own identity and social purpose, linked to both centres.

## Capabilities and Constraints

- Static HTML, CSS and JavaScript with no build step, hosted on Hostinger at pragmagrup.com. `enviar.php` sends the contact form by email.
- Frequently edited content lives in `lib/manifest.js` and is repeated in the HTML so that pages work without JavaScript.
- The service finder orients people; it does not diagnose or make clinical assessments.
- The finder first asks who the help is for. Pragma Clínic takes everything for adults and all psychiatry; everything else for children and adolescents goes to Pragma Institut (emotions and anxiety to its child and youth psychology, assessment to the Avaluació i diagnòstic unit). Decided by the owner on 2026-12-22.
- The contact form is not an emergency channel; immediate risk is directed to 112. It asks people not to send clinical detail.
- With PRAGMA Assist, the company never receives users' identities, reasons for consultation, diagnoses or session content.
- PRAGMA Empresa does not replace emergency services or the occupational risk prevention service.

**Undecided or missing:**
- Enya Panadero's title: "Psicòloga clínica" in `lib/manifest.js`, "Psicòloga" in `nosaltres.html`.
- Licence numbers and individual descriptions for the team.
- Facts about reply times, the first visit and fees.

## Brand Commitments

- Preserve the names Grup Pragma, Pragma Institut, Pragma Clínic, PRAGMA Empresa and Associació Pragma, and the existing logo.
- Preserve the calm, non-clinical voice.
- The site stays in Catalan.

## Evidence on Hand

- Published figures: +20 years, 11 professionals, +7000 patients (`lib/manifest.js`).
- Real team portraits and photographs of the centres (`assets/img/`).
- PRAGMA Empresa commercial dossier 2026 (`PRAGMA_Empresa_Dossier.md`).
- No testimonials are available. Do not invent testimonials, licence numbers, fees or results.

## Product Principles

1. People don't need to know which professional they need before getting in touch.
2. Every contact route is a valid outcome; none is treated as second best.
3. Orient without diagnosing.
4. Publish only facts that can be supported; leave the rest marked as pending.

## Accessibility & Inclusion

Target: WCAG 2.2 AA.
