# Deborah Giusti Business English Website

Static multi-page website for Deborah Giusti, positioned internationally as a Business English Trainer and Business Communication Coach.

## Structure

- `index.html` - homepage with hero, positioning, mission and vision, service overview, and main calls to action.
- `services.html` - detailed service page.
- `questionnaire.html` - branching training questionnaire with recommendation logic and prefilled WhatsApp/email messages.
- `book.html` - booking page with a real calendar integration placeholder.
- `about.html` - trainer profile, business-context positioning, mission and vision.
- `contact.html` - email, phone, WhatsApp, vCard download, and message composer.
- `assets/styles.css` - responsive visual system.
- `assets/site.js` - navigation, questionnaire, recommendation, and message-link logic.
- `assets/deborah-giusti-business-english-trainer.jpg` - Deborah's professional profile image used across the site.
- `assets/deborah-giusti.vcf` - downloadable contact card.
- `tests/test_static_site.py` - validation checks.

## Required before publishing

1. Connect the booking page to a real scheduling service.

   Replace `CALENDAR_EMBED_URL` in `book.html` with Deborah's Cal.com, Calendly, or Google Calendar Appointment Schedule embed URL. Do not claim live availability is connected until the real booking service is configured.

2. Optional form upgrade.

   The contact page and questionnaire currently use prefilled email and WhatsApp links. If a backend form is required, use a real service such as Formspree, Netlify Forms, Tally, Typeform, or Google Forms.

## Contact details included

- Email: `d.giusti25@gmail.com`
- Phone / WhatsApp: `+39 328 873 9435`
- WhatsApp URL: `https://wa.me/393288739435`
- vCard: `assets/deborah-giusti.vcf`

## Run validation checks

From the project folder:

```bash
python -m pytest
```

## Deployment

### Netlify Drop

1. Zip this folder or use the supplied ZIP package.
2. Open Netlify Drop.
3. Drag the folder or ZIP into the upload area.
4. Replace the calendar URL before public launch.

### Any static host

Upload all files in this directory to the web root. No build step is required.
