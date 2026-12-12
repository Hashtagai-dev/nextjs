# Questionnaire: ask before building

**How to use it:**
- Ask in **one message**, in the person's language. The questions are written for people who
  have never programmed.
- Skip what the request already answers.
- ★ marks the default.
- Record the answers in `specs/000-foundation/spec.md`.

---

**1. What kind of site or app is it?**
- a) ★ An app people log into, plus a few public pages (landing, pricing)
- b) A mostly public site (blog, docs, store front) that must rank on Google
- c) An internal tool

**2. Where does the data live?**
- a) ★ In this app's own database
- b) In another backend/API we already have
- c) In a CMS (for content)

→ a: Drizzle + PostgreSQL in `server/`; b: `server/` calls that API.

**3. How do people log in?** (several)
- a) ★ Email and password
- b) Google / GitHub / Microsoft
- c) Magic link by email
- d) No login

**4. Which languages?** (★ one; list them if more)

**5. Where will it run?**
- a) ★ Vercel
- b) Our own server (Docker)
- c) Another cloud (AWS, Cloudflare, Netlify)

**6. Is there a brand (colours, font, logo)?**
- a) Yes — share it
- b) ★ No, use a clean neutral design we can change later
