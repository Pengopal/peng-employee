# AI guides, batch 1: research notes

Checked on 2026-11-30 against the tool makers' help pages and real-user reviews. The process and the bar for tools
are in [docs/superpowers/specs/2026-11-30-ai-guides-design.md](../superpowers/specs/2026-11-30-ai-guides-design.md)
§9.

**How links were checked:** `vpx packages/shared/scripts/check-guide-links.ts` opens every link. Sites that refuse
scripts (G2, Capterra, Trustpilot, Reddit, claude.ai, Facebook, Instagram, WhatsApp) show as "blocked". Those URLs
were confirmed from search results instead.

**General AI assistants:** ChatGPT, Claude, Gemini and Microsoft Copilot are the four most-reviewed assistants on G2
(about 4.4–4.6 out of 5, from hundreds to thousands of reviews). All four have free plans and published privacy
policies, and all are available in CA, US and GB. The most common complaint in reviews is confident but wrong
answers. Every guide therefore has a "check before you send" line and asks for `[CHECK]` markers instead of guesses.
Grok (xAI) is popular, but it has far fewer business reviews. It is named in guides as an alternative only.

## reply-to-google-reviews

- **Kept:**
  - Google Business Profile, the only place to reply to Google reviews.
  - Gemini, which can connect to a Business Profile and draft replies. Google Help 17142585 says this is not available
    to people who manage more than one verified profile.
  - ChatGPT and Claude, as copy-paste alternatives.
- **Steps:** from Google Help 3474050 (Read reviews → Reply → Reply). Google checks replies before they show, which
  usually takes minutes.
- **Reviews:** generic, repeated AI replies hurt trust (several marketing sources, 2026). That became a check line.
- **Not confirmed:** Google's in-profile "AI suggested replies" test is limited and inconsistent by country, so the
  guide leaves it out.

## draft-customer-email-replies

- **Kept:**
  - Gmail templates (free; desktop only, per Gmail Help 14864208).
  - Gmail "Help me write" (Workspace or Google AI plans; Gmail Help 13955415).
  - Outlook My Templates and Copilot (Microsoft 365 plans).
  - ChatGPT and Claude.
- **Steps:**
  - Template steps follow Gmail Help: Settings → See all settings → Advanced → Templates → Enable, then More options →
    Templates → Save draft as template.
  - The Outlook location of My Templates differs between versions, so the guide hedges: "in some versions it is
    under Apps".
- **Not confirmed:** whether "Help me write" is included in Business Starter (Google's tables conflict), so the guide
  says "needs a Google Workspace or Google AI plan".

## instant-answers-on-facebook-and-instagram

- **Kept:** Meta Business Suite automations (free), with ChatGPT and Claude to write the replies.
- **Steps:** from Meta Business Help 395965998733706 and Facebook Help 1698046970464236. The path is Inbox →
  Automations → Instant reply, Away message, Frequently asked questions or Custom keywords.
  - Custom keywords are desktop only and match exactly.
  - Not every account shows "Frequently asked questions", so the guide gives the keyword fallback.
- **Reviews:** Capterra "Meta for Business" is about 4.4, from about 2,400 reviews. Common complaints are menus that
  change without notice and heavy pages, which became a check line.

## translate-customer-messages

- **Kept:**
  - Google Translate, free. Its Conversation mode with auto language detection and face-to-face mode is described in
    Google Translate Help 6142474. Google's blog says live conversation works in more than seventy languages.
  - DeepL, whose free plan covers text and a few documents a month (DeepL FAQ).
  - ChatGPT, for tone.
- **Reviews:** Google Play store reviews, and older press reviews calling conversation mode "hit and miss" in noise.
  That became the check line to confirm important details with the customer.
- **Not confirmed:** the exact menu name for offline downloads changes between app versions, so the guide says
  "Downloaded languages (sometimes under Settings)".

## social-posts-from-a-photo

- **Kept:**
  - ChatGPT and Gemini, both free and both accept photos.
  - Meta Business Suite for scheduling. Meta Help 609176706604372 covers mobile ("Schedule for later") and
    1170295510042639 covers the Planner calendar.
  - Canva, optional.
- **Reviews:** Capterra "Meta for Business" (interface changes), G2 ChatGPT (wrong details). Both became check lines.

## make-flyers-menus-and-signs

- **Kept:** Canva. Its free plan has templates and a small monthly AI allowance (Canva Help, AI access). Its pricing
  page lists which items are paid (crown icon).
- **Reviews:** G2 Canva is highly rated. Reviews often mention the free AI allowance running out, which became a
  check line telling owners to write the words in a free assistant instead.
- **Links:** canva.com refuses scripts (403). The URLs were confirmed from search results.

## send-a-monthly-email-newsletter

- **Dropped:** Mailchimp. Its free plan was cut sharply in January 2026 (several 2026 sources), and in November 2026
  there were reports it is being sold.
- **Kept:**
  - Brevo: free plan with a daily sending limit and a "Sent with Brevo" footer on free (Brevo pricing page).
  - MailerLite: free plan for small lists. Its AI writer is on paid plans (MailerLite help "HeyLite"), so the guide
    drafts in a free assistant.
- **Legal:** consent and unsubscribe rules come from CASL (Government of Canada page cited), CAN-SPAM and UK PECR/GDPR.
- **Reviews:** Capterra MailerLite. Reviewers mention free-plan limits changing, which became a check line.

## send-invoices-and-get-paid-faster

- **Kept:**
  - Square Invoices: free plan in CA, US and GB; fees only on payments (Square CA invoices page, UK pricing page).
  - Wave: free invoicing, CA and US only.
  - QuickBooks Online and Xero: paid, but widely used by accountants.
- **Steps:** from Square Support 8387 ("Create and send invoices"): Invoices → Create invoice → customer → items → due
  date → payment methods → delivery (email, text or link) → preview → send. Recurring invoices are supported.
  Reminders are not supported for text-message delivery.
- **Reviews:**
  - Capterra Square Invoices.
  - G2 comparison: Wave about 4.3, Xero 4.4, QuickBooks Online 4.0. QuickBooks reviewers complain about price rises.
  - Capterra QuickBooks Online about 4.3 (about 8,500 reviews), Xero 4.4 (about 3,300).

## snap-receipts-for-bookkeeping

- **Kept:**
  - QuickBooks Receipt snap (QuickBooks UK tutorial: Menu → Receipt snap → Receipt camera).
  - Hubdoc, included with Xero's main plans (Xero marketing page; some 2026 sources say Xero US renamed it "Smart
    Document Capture", not confirmed on xero.com, so the guide says "Hubdoc (with Xero)" and "usually includes it").
  - Google Drive scan (Drive Help 3145835; scanning is in the Android app).
  - ChatGPT for the free route.
- **Reviews:** Capterra Hubdoc and QuickBooks Online. Misread faded receipts are a common complaint, which became a
  check line.

## understand-your-sales-numbers

- **Kept:**
  - ChatGPT data analysis (OpenAI Help 8437071) and Claude file uploads (Claude Help 8241126). Both work on free
    plans with limits.
  - Google Sheets and Excel to remove private columns first.
- **Reviews:** G2 ChatGPT. Reviewers report wrong answers on large files, so the guide asks the owner to check one
  number by hand.
