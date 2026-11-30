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

## take-bookings-online

- **Kept:**
  - Google Calendar appointment schedules: one booking page free on a personal account or Workspace Business Starter
    (Calendar Help 11608416). It can only be created on a computer, and the default minimum notice is four hours
    (Calendar Help 10729749).
  - Calendly: free plan; Capterra about 4.7 (about 4,100 reviews).
  - Square Appointments: free plan for one staff member.
  - Microsoft Bookings, for businesses already on Microsoft 365.
- **Reviews:** Calendly reviewers say advanced features are paid, which became a check line.

## make-the-staff-rota-on-your-phone

- **Kept:**
  - Connecteam: free Small Business plan up to ten users, CA, US and GB; one schedule on free (Connecteam page, and
    third-party reviews).
  - Homebase: free Basic plan, one location, CA and US; messaging is paid (Homebase pages, Capterra Canada).
- **Dropped:** Deputy and When I Work (no free plan for this use).
- **Not confirmed:** exact menu names inside each app (they differ by version), so the guide names the section
  ("Job scheduling", "Schedule") and not the button.

## turn-calls-and-meetings-into-notes

- **Kept:**
  - Otter: free plan with a monthly limit and a per-conversation limit (2026 reviews); in-person recording in the
    phone app.
  - Google Meet "Take notes for me": eligible Workspace or Google AI plan, eight languages, button at the top right
    (Meet Help 14754931).
  - ChatGPT for the summary and follow-up email.
- **Links:** Otter's help centre refuses scripts. The guide links otter.ai and the Google Play listing for reviews.
- **Legal:** consent before recording became step 1 and a check line.

## plan-your-week-with-an-assistant

- **Kept:** ChatGPT (Projects, OpenAI Help 10169521), Claude, Gemini and Copilot, all with free plans.
- **Reviews:** G2 ChatGPT and Claude, both about 4.6. Overconfidence is a common complaint, which became a check
  line.

## write-a-job-ad-and-interview-questions

- **Kept:** ChatGPT and Claude, with free plans, for drafting the ad and the interview questions.
- **Rules:** each country's official guidance on fair hiring is linked: Acas recruitment (UK), EEOC prohibited
  practices (US), and the Canadian Human Rights Commission.
- **Check lines:** no questions about protected traits, and the owner checks the ad against the real job and pay.

## set-safe-ai-rules-for-your-team

- **Sources:** Canadian Centre for Cyber Security ITSAP.00.041, the ISED SME AI toolkit, and the NCSC small
  business guide.
- **The rules:** no customer, staff or payment data in free chat tools, check facts, and the owner signs off
  anything sent out. These follow the shared points of the three government sources.

## keep-your-google-listing-fresh

- **Kept:** Google Business Profile (free) for posts, photos and hours, with Gemini or ChatGPT drafting the posts.
- **Sources:** Business Profile Help 7342169 and 17142585 (checked live). Reviews come from G2 for ChatGPT, the
  drafting tool; the Business Profile itself is a free Google service with no paid tier to review.

## keep-a-simple-customer-list

- **Kept:** HubSpot free CRM (G2 hubspot-crm reviews) and a Google Sheets fallback.
- **Privacy:** a consent and privacy check line (CASL, CAN-SPAM, UK GDPR named in plain words, no legal claims).

## write-your-website-text

- **Kept:** Claude Projects (Help 9517075) and ChatGPT for drafting; Squarespace as one website builder among
  Wix and GoDaddy.
- **Rule:** Google Search Central's "helpful, reliable, people-first content" page backs the check line against
  copied or unchecked AI text.

## understand-official-letters-and-forms

- **Kept:** Claude, ChatGPT and Gemini, all of which take PDFs and photos on free plans (Claude Help 8241126).
- **Safety first:** step 1 sends owners to the CRA, IRS and HMRC scam pages, all checked live today.
- **Boundaries:** it explains documents and lists questions for an adviser. It never gives tax or legal advice.

## draft-letters-and-agreements-to-check

- **Kept:** Claude, ChatGPT and Copilot (free; inside Word only on Microsoft 365 plans that include it).
- **Boundaries:** [CHECK] markers, plus a step on when a professional must review. Made-up legal references are a
  check line.

## write-a-staff-handbook

- **Sources:** Canada federal labour standards, US DOL Wage and Hour Division, and Acas employment contracts.
- **Not used:** the Acas written-statement pages return 404. The day-one written statement rule is stated without a
  deep link, and the Acas contracts page covers it.

## write-checklists-and-how-to-guides

- **Kept:** ChatGPT voice in the phone app (OpenAI Help 8400625), Claude, and Google Docs for storage.
- **Check lines:** safety, hygiene and cash steps are checked against local rules, and no codes or passwords go in
  a checklist.

## get-spreadsheet-help

- **Kept:** Google Sheets (function list, Help table 25273) and Excel on the web (free with a Microsoft account;
  Copilot in Excel needs an eligible plan).
- **Not used:** the support.google.com/docs/answer/25273 URL is broken, so the guide uses the table URL.

## learn-a-new-business-skill

- **Kept:** ChatGPT study mode (OpenAI Help 11780217, free), Claude, and Grow with Google free courses.
- **Check line:** tax and law differ by region, so owners check against official sources.

## Food and drink

- **write-menu-descriptions-and-allergen-notes:**
  - Allergen columns come from the official lists: FSA (UK, 14), FDA (US, 9 major) and Health Canada (priority
    allergens).
  - The assistant marks CHECK instead of guessing. The owner is legally responsible, which became a check line.
- **post-your-daily-specials:** reuses the verified Meta Business Suite pages (609176706604372, 1170295510042639),
  Canva and the Capterra Facebook reviews.
- **make-supplier-order-lists:**
  - Google Sheets and ChatGPT data analysis (OpenAI Help 8437071).
  - Prices and account numbers are kept out of the chat.
- **take-orders-on-whatsapp-business:**
  - The WhatsApp Business app is free, with a catalogue, quick replies, and greeting and away messages
    (whatsappbusiness.com features page; several 2026 guides agree).
  - The away message needs the phone online, which became a check line.
  - faq.whatsapp.com did not show in search, so the guide links the official features page and the Google Play
    reviews.
- **plan-prep-to-cut-food-waste:**
  - ChatGPT data analysis, and WRAP's food and drink guidance (checked live).
  - Food safety beats waste, which became a check line.

## Retail

- **write-product-descriptions-that-sell:**
  - Shopify Magic product descriptions are included with Shopify plans (App Store listing).
  - The Help Center (help.shopify.com) refuses scripts, so the guide links the App Store page instead.
  - At least two features are needed before generating text.
- **reorder-stock-from-your-sales-export:** ChatGPT data analysis (8437071) and Claude uploads (8241126).
- **list-items-on-ebay-with-ai:**
  - eBay's "Use AI description" and background tools (pages.ebay.com/sellingwithai, Seller Center photo tips).
  - Reviews note wrong or flowery AI text, and eBay says sellers are responsible for accuracy. Both became steps
    and check lines.
- **plan-a-year-of-promotions:**
  - ChatGPT and Google Calendar (Help 72143).
  - Holidays fall on different dates in CA, US and GB, so dates must be checked.
- **take-clean-product-photos-on-your-phone:**
  - eBay photo tips. Canva's background remover is on paid plans (Canva AI access page).
  - Phone subject-lift features differ by model, so the guide points to the phone's own help.

## Trades

- **write-quotes-from-job-notes:**
  - The free Square Invoices plan sends unlimited estimates. Multi-package estimates and auto-convert are paid (Square
    Support 7215 and 7642).
  - ChatGPT Voice for notes on site.
  - Jobber was considered, but it has no free plan (Capterra 4.6, 14-day trial), so it is not used.
- **send-job-photo-reports:**
  - The free path is Google Docs plus ChatGPT.
  - CompanyCam is named as the paid option: no free plan and a 14-day trial. Reviews are 4.7 on Capterra and G2,
    and the main complaint is cost.
- **plan-your-daily-route:**
  - Google Maps allows up to ten stops in total and keeps the order you set (Maps Help 144339).
  - The vendors that call this a limit sell optimisers, so the guide only says a paid app "may" pay off.
- **follow-up-and-ask-for-reviews:**
  - The review link and QR code come from Business Profile Help 16816815. The QR code only works on a computer.
  - No incentives for reviews (Help 7035772), which became a check line.
- **write-toolbox-talks-and-safety-checklists:**
  - Sources: HSE construction, CCOHS and NIOSH construction (all checked live).
  - osha.gov refuses scripts (403), so the guide names OSHA in the text but links NIOSH.
