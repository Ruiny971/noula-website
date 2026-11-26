# Noula website · last updates before Noula Day · 2026-11-26 13:45

Built from fresh main (Ruiny971/noula-website). No images in this export: nothing new or replaced.
Do not touch team.html, netlify/functions/team-ask.js, netlify/functions/_team-knowledge.js (not included).

## Site-wide (13 pages: about, contact, deroule, directory, events, get-involved, index, noula-day, partners, privacy, programme-of-the-day, sponsor, volunteer)
- Noula Day dropdown (desktop + mobile): new 5th item "On the day" / "Le jour J" → day.html, after Stallholders.
- Footer Navigation: "On the day" added after Agenda.
- Top banner: 3 states switched by date (same local-time logic as the countdown).
  - Before Sat 28 Nov 12h00: "Last tickets online until Sat 12h00" / "Derniers billets en ligne jusqu'à samedi 12h", Eventbrite link unchanged (?aff=NoulaWebsite).
  - Sat 12h00 to Sun 00h00: "It's today! Tickets at the door · 58 Kennington Oval, SE11 5SR" + "On the day →" (day.html).
  - From Sun 29 Nov: "Thank you for coming to Noula Day 2026!" + "Tell us about your day →" (Airtable survey, same link as day.html).

## Per file
- index.html · removed "More artists and activities to be announced."
- noula-day.html · new button "On the day: lyrics, survey & more" after Agenda; removed "More performers, hosts and makers to be announced."
- deroule.html · "Programme of the day." (hero + meta description); timing notes → "Timings may still change a little on the day."; menu link → "See the menu →".
- programme-of-the-day.html · timing note + bottom note → "Timings may still change a little on the day."
- day.html · new buttons "Agenda of the day" (deroule.html) and "Food & drinks menu" (noula-day.html#ndMenuSection) under the survey; small deroule line removed from footer; still noindex.
- programme-data.js · grotto 15h00-18h00, renamed "La case du Père Nwèl · photos" + new text; konpa title with Clarence (Konpa Klub); new item renee 16h15 (Agenda only); kitchen: addon preorder removed, pay-on-the-day line; onDay flag on kompa/beguine/accras/madras/dominoes/belote → "£5 on the day at the Noula stall" under the Book button; Chocolat Renée added to the menu.
- programme-modal.js · shared menu block: pre-order note replaced with pay-on-the-day line, "Pre-order on Eventbrite" button removed.

## Preserved
EN/FR spans, Netlify function endpoints, Airtable field names, Eventbrite URL, Mailchimp embed.
