# PHI Goes to Patient Portal; Website Never Collects Health Information

Refill requests, prescription transfers, and any other interaction involving Protected Health Information (PHI) are handled exclusively by the pharmacy's existing Patient Management System (PMS) patient portal. The website links to that portal — it does not build forms that collect PHI.

**Why**: Federal HIPAA/HITECH law and Michigan MCL 333.17754 require that PHI be transmitted through systems with appropriate safeguards: encryption at rest, audit logging, and a signed Business Associate Agreement (BAA) with every vendor that handles the data. Netlify Forms does not sign BAAs and is not HIPAA-compliant. Building a custom compliant backend is out of scope for a small business website.

**What the website does instead**:
- Refill/transfer CTAs link to `config.patientPortalUrl` (the PMS portal)
- If no portal URL is configured, the CTA falls back to the pharmacy phone number
- The general contact form (non-PHI: name, phone/email, general message) uses Netlify Forms with a mandatory disclaimer instructing patients not to include health information

## Consequences

Patients cannot complete prescription-related actions without leaving the website. This is acceptable — the pharmacy's PMS portal provides a better, more secure experience for those transactions than anything this site would build. If the pharmacy does not yet have a PMS with a patient portal, the phone-number fallback serves until one is configured.
