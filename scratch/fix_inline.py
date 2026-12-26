import os
import re
import json

app_dir = "/home/gmedix/htdocs/gmedix.online/app"

# Translation dictionary for common strings to provide better translations than just defaulting to English
dict_translations = {
    "Back to Medical Tourism": {"ar": '"العودة للسياحة العلاجية"', "de": '"Zurück zum Medizintourismus"'},
    "Back to Home": {"ar": '"العودة للرئيسية"', "de": '"Zurück zur Startseite"'},
    "Learn More": {"ar": '"اعرف المزيد"', "de": '"Mehr erfahren"'},
    "Upload Successful": {"ar": '"تم الرفع بنجاح"', "de": '"Erfolgreich hochgeladen"'},
    "Upload More": {"ar": '"رفع المزيد"', "de": '"Mehr hochladen"'},
    "Please select at least one file.": {"ar": '"يرجى تحديد ملف واحد على الأقل."', "de": '"Bitte wählen Sie mindestens eine Datei aus."'},
    "Selected Files": {"ar": '"الملفات المحددة"', "de": '"Ausgewählte Dateien"'},
    "An error occurred. Please try again or contact us via WhatsApp.": {"ar": '"حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا عبر الواتساب."', "de": '"Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp."'},
    "Book assessment": {"ar": '"احجز تقييم"', "de": '"Bewertung buchen"'},
    "Call": {"ar": "'اتصل'", "de": "'Anrufen'"},
    "Book": {"ar": "'احجز'", "de": "'Buchen'"},
    "Upload": {"ar": "'رفع'", "de": "'Hochladen'"},
    "Results": {"ar": "'النتائج'", "de": "'Ergebnisse'"},
    "Request Received": {"ar": '"تم استلام الطلب"', "de": '"Anfrage erhalten"'},
    "Back to Form": {"ar": '"العودة للنموذج"', "de": '"Zurück zum Formular"'},
    "Clinical Assessment": {"ar": '"تقييم سريري"', "de": '"Klinische Bewertung"'},
    "Book Your": {"ar": '"احجز"', "de": '"Buchen Sie Ihre"'},
    "Assessment": {"ar": '"تقييمك"', "de": '"Bewertung"'},
    "Why Book Now?": {"ar": '"لماذا تحجز الآن؟"', "de": '"Warum jetzt buchen?"'},
    "No-Obligation Review": {"ar": '"مراجعة بدون التزام"', "de": '"Unverbindliche Überprüfung"'},
    "Fast Response": {"ar": '"استجابة سريعة"', "de": '"Schnelle Antwort"'},
    "Direct Assistance": {"ar": '"مساعدة مباشرة"', "de": '"Direkte Hilfe"'},
    "Most Popular": {"ar": '"الأكثر شعبية"', "de": '"Am beliebtesten"'},
    "Get Package Pricing": {"ar": '"احصل على أسعار الباقة"', "de": '"Paketpreise abrufen"'},
    "Premium Hotels": {"ar": '"فنادق فاخرة"', "de": '"Premium-Hotels"'},
    "Private Transfers": {"ar": '"تنقلات خاصة"', "de": '"Private Transfers"'},
    "24/7 Concierge": {"ar": '"دعم على مدار الساعة"', "de": '"24/7 Concierge"'},
}

def translate_or_fallback(eng_str, lang):
    # try to strip quotes to lookup
    clean_str = eng_str.strip("'\"`")
    if clean_str in dict_translations and lang in dict_translations[clean_str]:
        return dict_translations[clean_str][lang]
    return eng_str # fallback to english

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Regex to match: lang === 'en' ? "..." : lang === 'ru' ? "..." : "..."
    # Pattern explanation:
    # (lang|t\.lang) matches the variable checking the language
    # \s*===\s*['"]en['"]\s*\?\s*
    # (.*?) matches the english text (group 2)
    # \s*:\s*\1\s*===\s*['"]ru['"]\s*\?\s*
    # (.*?) matches the russian text (group 3)
    # \s*:\s*
    # (.*?) matches the fallback/spanish text (group 4)
    # Note: this simple regex handles single line and multi-line if we use DOTALL, but let's be careful.
    
    # We will use a more robust approach for multi-line ternaries, or just find them.
    # Actually, a manual string replace approach for the exact matches found via grep is safer.
    
    pattern = r"(lang|t\.lang)\s*===\s*['\"]en['\"]\s*\?\s*(.+?)\s*:\s*\1\s*===\s*['\"]ru['\"]\s*\?\s*(.+?)\s*:\s*(.+?)(?=[,}><\]\)\n]|\s*$)"
    
    def replacer(match):
        var = match.group(1)
        en_val = match.group(2).strip()
        ru_val = match.group(3).strip()
        es_val = match.group(4).strip()
        
        # Determine ar and de values
        ar_val = translate_or_fallback(en_val, "ar")
        de_val = translate_or_fallback(en_val, "de")
        
        replacement = f"({{ en: {en_val}, ru: {ru_val}, de: {de_val}, ar: {ar_val}, es: {es_val} }}[{var}] || {en_val})"
        return replacement

    # We need to run the replacer carefully. Sometimes ternaries are wrapped in {} in JSX.
    # We can do a line by line or a global replace.
    # Let's try global replace with a slightly stricter pattern.
    
    # Custom regex to avoid swallowing too much:
    pattern2 = r"(lang|t\.lang)\s*===\s*['\"]en['\"]\s*\?\s*([^:]+?)\s*:\s*(?:lang|t\.lang)\s*===\s*['\"]ru['\"]\s*\?\s*([^:]+?)\s*:\s*([^:,\}\)\n]+)"
    
    new_content = re.sub(pattern2, replacer, content)
    
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

for root, dirs, files in os.walk(app_dir):
    for file in files:
        if file.endswith(".js"):
            process_file(os.path.join(root, file))

print("Done")
