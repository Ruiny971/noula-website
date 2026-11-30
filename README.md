# Noula website · post-event update (30 Nov 2026)

Built from a fresh copy of main (30 Nov 2026). No new or replaced images. team.html and the team-ask functions are not included or touched.

Noula Day 2026 has happened (sold out). Eventbrite booking links are retired site-wide.

## Files
- index.html · thank-you top banner; countdown + Book button removed; "28 Nov 2026 · Sold out" label, thank-you text, 3 buttons (feedback survey, Dropbox photos, #newsletter); line-up heading "The Noula Day 2026 line-up", "See what's on" removed; 2026 Programme card: grey "Sold out · thank you!" tag, past-tense text; og:description updated; nav "Photos & feedback"
- events.html · thank-you banner; Noula Day 2026 moved from Upcoming to Past events with "Sold out · thank you!" tag; Eventbrite widget script removed; Upcoming shows "New events coming soon"; JSON-LD availability SoldOut; nav renamed
- noula-day.html · thank-you banner + "This event took place on 28 Nov 2026" banner; countdown, both Book tickets buttons, tickets/QR section and QR script removed; JSON-LD availability SoldOut; nav renamed
- programme-of-the-day.html · thank-you banner + "took place" banner; booking badges hidden (NOULA_EVENT_OVER); nav renamed
- deroule.html · thank-you banner + "took place" banner; "Book your workshops" block removed; nav renamed
- day.html · "Tell us about your day" + new "Share your photos" (Dropbox) as first 2 buttons; "Agenda of the day" and "Food & drinks menu" removed
- programme-data.js · new flag window.NOULA_EVENT_OVER = true; noulaBookHTML returns nothing when set
- programme-modal.js · booking / pre-order buttons in the detail pop-up hidden when NOULA_EVENT_OVER is set
- about.html, contact.html, directory.html, get-involved.html, partners.html, privacy.html, sponsor.html, volunteer.html · thank-you top banner (date-based variants and their script removed); nav "On the day" renamed "Photos & feedback" / "Photos & avis"

## Links used
- Photos: https://www.dropbox.com/request/3ziu1linobsh6fiki1kb
- Feedback: https://airtable.com/appkxvLJb4SA6pEt3/shrjPF641yYps1W6N

Netlify functions, Airtable field names and the Mailchimp form are unchanged.
