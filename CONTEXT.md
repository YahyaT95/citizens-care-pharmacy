# Citizens Care Pharmacy

This context covers the public-facing web presence of a retail pharmacy. It models how a pharmacy communicates its identity, location, availability, and service offerings to the public — not the internal operations of dispensing prescriptions or managing inventory.

## Language

### Services

**Service**: A capability the pharmacy offers to patients, such as immunizations, compounding, or prescription filling.
_Avoid_: Product, offering, feature

**Prescription Service**: A Service that requires a valid prescription from a licensed prescriber before the pharmacy can provide it.
_Avoid_: Rx service, controlled service

**OTC Service**: A Service the pharmacy provides without a prescription requirement.
_Avoid_: Non-prescription service, over-the-counter product

**Compounding**: A Service in which a pharmacist prepares a customized medication not available commercially.
_Avoid_: Custom medication, specialty mixing

**Immunization**: A Service in which the pharmacy administers a vaccine.
_Avoid_: Shot, vaccine service, vaccination appointment

**DME**: Durable Medical Equipment — a Service category covering physical health devices (walkers, blood pressure cuffs, etc.) sold or rented by the pharmacy.
_Avoid_: Medical supplies, equipment sales

**Service Catalogue**: The complete list of Services the pharmacy offers, from which a curated subset is surfaced on the home page.
_Avoid_: Services list, what we offer

### Availability

**Hours**: The days and times during which the pharmacy is open to serve patients.
_Avoid_: Schedule, business hours, operating hours

**Regular Hours**: The standard weekly Hours, expressed as a set of day-specific open and close times.
_Avoid_: Normal hours, default hours

**Holiday Note**: A freeform message displayed alongside Regular Hours to inform patients of holiday schedule changes.
_Avoid_: Holiday hours (implies a complete alternate schedule — use Holiday Note unless you have specific holiday times)

### People

**Patient**: A person who receives pharmacy services.
_Avoid_: Customer, client, user (except in technical contexts)

**Prescriber**: A licensed medical professional who issues prescriptions.
_Avoid_: Doctor (too narrow — includes NPs, PAs), physician

### Identity & Configuration

**Business Config**: The single source of truth for all business-specific content on the site — name, contact, hours, services, brand.
_Avoid_: Site settings, configuration file, constants

**Brand Tokens**: The minimal set of visual identity values (colors, logo path) that distinguish one pharmacy's site from another.
_Avoid_: Theme, styles, design system

**Patient Portal**: The pharmacy's existing management system (PMS) patient-facing interface for prescription refills and transfers. The website links to this — it does not replicate it.
_Avoid_: Refill form, transfer form, online pharmacy

## Relationships

- A **Service** belongs to exactly one **ServiceCategory** (prescription, otc, compounding, immunization, consultation, delivery, dme)
- **Regular Hours** covers up to seven days; each day is either a **DailyHours** (open + close time) or "closed"
- A **Business Config** contains exactly one **Hours**, exactly one **Service Catalogue**, and exactly one **Brand Tokens**
- A **Prescription Service** requires a **Prescriber** in the patient's care before it can be provided
- The website links to the **Patient Portal** for all PHI-bearing interactions; it never collects Protected Health Information directly

## Example Dialogue

> **Dev:** "Should the home page show all services or a subset?"
> **Domain expert:** "A subset — the full Service Catalogue belongs on its own page. The home page should show the three or four Services that set us apart."
> **Dev:** "How do we decide which ones?"
> **Domain expert:** "There's a flag on each Service — if it's highlighted, it goes on the home page. The pharmacist decides which ones."
> **Dev:** "What about hours — do we need to handle holiday hours separately?"
> **Domain expert:** "No. We just add a Holiday Note next to the regular hours. We don't maintain a separate holiday schedule on the site."
> **Dev:** "And the refill and transfer forms — can patients submit those on the site?"
> **Domain expert:** "No. All prescription-related actions go through the Patient Portal. The site links there. We can't have PHI going through a non-compliant system."

## Flagged Ambiguities

- "hours" was used in conversation to mean both the **Hours** entity in the domain model and a colloquial synonym for "opening times" — resolved: **Hours** is the canonical term; avoid "opening times" or "business hours" in code identifiers.
- "customer" is used in everyday speech but the domain term is **Patient** — flag any usage of "customer" in code comments or UI copy.
- "form" in the context of refill/transfer refers to the **Patient Portal**, not an HTML form on this site — do not build forms that collect PHI.
