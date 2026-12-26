import os
import re

app_dir = "/home/gmedix/htdocs/gmedix.online/app"

def check_localization():
    pages = []
    for root, dirs, files in os.walk(app_dir):
        for file in files:
            if file == "page.js":
                pages.append(os.path.join(root, file))
    
    report = []
    for page in pages:
        with open(page, "r", encoding="utf-8") as f:
            content = f.read()
        
        rel_path = os.path.relpath(page, app_dir)
        has_use_language = "useLanguage" in content
        
        # very rudimentary check: look for JSX text that might be english
        # e.g. >Some text<
        # we'll just check if there's significant amount of english text or if it lacks useLanguage
        
        report.append(f"{rel_path}: {'Has useLanguage' if has_use_language else 'MISSING useLanguage'}")
        
    print("\\n".join(sorted(report)))

if __name__ == "__main__":
    check_localization()
