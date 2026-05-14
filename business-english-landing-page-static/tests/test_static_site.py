from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    "index.html",
    "services.html",
    "questionnaire.html",
    "book.html",
    "contact.html",
    "about.html",
]
SITE_FILES = PAGES + ["assets/styles.css", "assets/site.js"]


def read(path):
    return ROOT.joinpath(path).read_text(encoding="utf-8")


def combined_site_text():
    return "\n".join(read(path) for path in SITE_FILES)


def test_no_location_limited_references_remain():
    text = combined_site_text().lower()
    forbidden = ["sic" + "ily", "cat" + "ania"]
    for term in forbidden:
        assert term not in text


def test_correct_contact_details_exist():
    text = combined_site_text()
    assert "d.giusti25@gmail.com" in text
    assert "+39 328 873 9435" in text
    assert "tel:+393288739435" in text
    assert "https://wa.me/393288739435" in text


def test_main_pages_exist_and_are_linked_from_navigation():
    for page in PAGES:
        assert ROOT.joinpath(page).exists(), page
    nav = read("index.html")
    for page in PAGES:
        assert f'href="{page}"' in nav


def test_seo_metadata_updated():
    html = read("index.html")
    assert "Business English Training & Communication Coaching Worldwide | Deborah Giusti" in html
    assert "Business English and communication coaching for companies, teams, managers, and professionals worldwide" in html
    assert "Business English Training Worldwide | Deborah Giusti" in html


def test_questionnaire_starts_with_required_question():
    html = read("questionnaire.html")
    assert "Are you enquiring as a company?" in html
    assert "Yes, I'm enquiring for a company/team" in html
    assert "No, I'm enquiring as an individual" in html
    assert "No, but I'm enquiring for a small private group" in html


def test_company_path_renders_company_specific_questions():
    html = read("questionnaire.html")
    assert 'data-path="company"' in html
    for label in ["Company name", "Who needs training?", "Number of participants", "Training urgency"]:
        assert label in html


def test_individual_path_renders_individual_specific_questions():
    html = read("questionnaire.html")
    assert 'data-path="individual"' in html
    for label in ["Full name", "Professional role", "Main reason for training", "Main skill priority"]:
        assert label in html


def test_message_preview_and_encoded_links_exist():
    html = read("questionnaire.html")
    js = read("assets/site.js")
    assert 'id="messagePreview"' in html
    assert "Recommended training type:" in js
    assert "encodeURIComponent" in js
    assert "?text=" in js
    assert "subject=Business%20English%20Training%20Enquiry&body=" in js
    assert "Main needs: " in js


def test_vcard_exists_and_contains_required_details():
    vcf = read("assets/deborah-giusti.vcf")
    assert "BEGIN:VCARD" in vcf
    assert "FN:Deborah Giusti" in vcf
    assert "TEL;TYPE=CELL,VOICE:+393288739435" in vcf
    assert "EMAIL:d.giusti25@gmail.com" in vcf
    assert "TITLE:Business English Trainer" in vcf


def test_booking_page_has_real_calendar_integration_placeholder():
    html = read("book.html")
    assert "CALENDAR_EMBED_URL" in html
    assert "Cal.com" in html
    assert "Calendly" in html
    assert "Google Calendar Appointment Schedule" in html
    assert "Do not display live availability until the real booking service is connected." in html


def test_photo_asset_reference_alt_text_and_file_exist():
    text = combined_site_text()
    assert "assets/deborah-giusti-business-english-trainer.jpg" in text
    assert "Deborah Giusti, Business English Trainer and Business Communication Coach" in text
    assert ROOT.joinpath("assets/deborah-giusti-business-english-trainer.jpg").exists()
