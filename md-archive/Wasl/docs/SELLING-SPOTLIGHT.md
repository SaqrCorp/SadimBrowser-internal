# Selling Spotlight

How the owner can sell Spotlight cards (docs/ARCHITECTURE.md, "Spotlight") to local brands by hand, with no ad
platform and no spend.

## What a sponsor buys

A campaign: one card (sponsor name, a 60-character headline, a 140-character line, a button and an https link), shown
in Egypt or the countries they choose, in Arabic, English or both, next to chats on the topics they pick (travel,
cooking, CVs, studying, fitness, programming, ...), for a set of days, with a daily cap. Health, religion, news,
money worries and children cannot be targeted. Sell it by the week or by blocks of impressions; the admin page
shows impressions, clicks and click rate per day.

What to tell them plainly: Wasl does not share chats or users with sponsors and does not track anyone off Wasl.
They get daily totals, not audiences. A card shows on the device that matched it, not to a list of people.

## Steps

1. Agree the card text, link, countries, topics, dates and price in writing (WhatsApp or email is enough). Check the
   link opens over https, the offer is lawful and fits the Acceptable Use Policy, and its claims are true (the
   Consumer Protection Law makes the publisher share a misleading claim; see docs/legal/RISK_REGISTER.md, R27).
   Turn down medicines, finance, gambling, alcohol and tobacco until a lawyer has said which need a licence.
2. Invoice them from Saqr Tech (a PDF with the campaign, dates and price; add VAT once registered).
3. Take payment with a Paymob payment link (Paymob dashboard, Payment Links: amount, description, the sponsor's
   email or phone) or a bank transfer or InstaPay. Paymob's fee comes out of each payment; there is no setup cost.
   This does not need the in-app payments switch (`/admin`, Payments), which is only for people buying plans.
4. Once paid, add the campaign in `/admin`, Spotlight, as Draft, check the preview, then set it Active.
5. At the end, send the sponsor the totals from the admin section (a screenshot of the by-day table is enough).

Keep a house card (sharing, a Saqr product) Active for each language so the space is never empty. A card for Wasl
Plus only while payments are on in `/admin`, Payments: with them off the app shows no plans, so the card would lead
nowhere. Pause any campaign a sponsor asks to stop; the next list read drops it within a few minutes.

Accounts on a paid plan and admins never see cards (`Account.adFree`), so check a campaign's look with the
preview in its form, not from your own account.
