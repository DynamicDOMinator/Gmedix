import os
import re

app_dir = "/home/gmedix/htdocs/gmedix.online/app"

for root, dirs, files in os.walk(app_dir):
    for file in files:
        if file.endswith(".js"):
            file_path = os.path.join(root, file)
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            
            # Simple replacements
            new_content = content.replace("Gravity Med", "GMedix")
            new_content = new_content.replace("GravityMed", "GMedix")
            
            # Footer specific changes
            if file == "Footer.js":
                # Ensure Image is imported
                if "import Image from \"next/image\";" not in new_content:
                    new_content = new_content.replace("import Link from \"next/link\";", "import Link from \"next/link\";\nimport Image from \"next/image\";")
                
                # Replace the text logo with the image logo
                logo_html_old = """              <div className="flex flex-col leading-none">
                <span className="text-2xl font-black font-outfit text-[#C9A96E] tracking-tighter group-hover:text-[#0D1B2A] transition-colors">GRAVITY</span>
                <span className="text-2xl font-black font-outfit text-[#0D1B2A] tracking-tighter group-hover:text-[#C9A96E] transition-colors">MED</span>
              </div>"""
                logo_html_new = """              <Image src="/logo2.png" alt="GMedix" width={150} height={150} className="w-auto h-12 object-contain" />"""
                
                new_content = new_content.replace(logo_html_old, logo_html_new)

            if new_content != content:
                with open(file_path, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Updated {file_path}")

print("Done")
