---
title: "RedVentas"
description: "A marketplace for Cuba's private businesses: catalog, orders, payments, delivery and reputation in one place, built for three currencies, connections that drop and providers that won't serve Cuba."
tags: ["laravel", "astro", "postgresql", "redis", "typescript", "filament", "marketplace"]
liveUrl: "https://redventas.com"
image: "/projects/redventas.webp"
order: 0
---

# RedVentas

RedVentas is a marketplace for buying and selling in Cuba: verified stores, couriers, a classifieds board for individuals and a trust level attached to every account. I designed and built it end to end (API, website, admin panel and server), and it opens to the public on January 1, 2027.

I go into more detail on the blog: [What I learned building a marketplace for Cuba](/blog/building-redventas).

**What it does:**
*   **Catalog and stores:** products with variants, two-level categories, time-limited daily deals and a store directory where the owner's identity has been reviewed.
*   **Multi-currency orders:** every price is stored in US cents; each store declares which currencies it accepts and at what rate.
*   **Payments that fit the ground:** CUP bank transfer with a receipt, cash collected in person, crypto and QvaPay balance. The gateway confirms itself; anything paid outside the platform is reviewed by a person.
*   **Delivery:** couriers by coverage, delivery tenders and road routes on OpenStreetMap.
*   **Trust level:** a reputation that comes out of each account's history. Earned slowly and lost at once.
*   **Reports and bans:** a proven scam shuts the door on whoever committed it, even if they come back with another account.
*   **Live messages and notifications:** with a safety net for when the connection fails.
*   **Plans and memberships:** personal, store and courier, with limits each membership copies when it is activated.

**How it's built:**
*   **API:** Laravel 13 on PHP 8.4, PostgreSQL 16 and Redis, in eleven domain modules with a Service-Repository architecture. More than 3,600 tests.
*   **Web:** Astro 7 and TypeScript with Clean Architecture, Tailwind CSS 4 and a content security policy with no inline scripts.
*   **Admin panel:** Filament, with mandatory two-factor and separation of duties: whoever moderates cannot sell or deliver.
*   **Resilience:** every piece the site depends on has a second path, and every third-party service can be switched on and off from the panel without taking anything down.
*   **Sensitive data encrypted:** ID cards, phone numbers, addresses and messages are encrypted in the database; private files live on an encrypted disk.
*   **Self-run operations:** error tracking, alerts and verified backups, without depending on services that might stop serving Cuba.
