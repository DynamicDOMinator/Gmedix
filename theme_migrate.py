import os
import re

def migrate_theme(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith(".js") and file not in ["layout.js", "Navbar.js"]:
                path = os.path.join(root, file)
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()

                original = content
                
                # Replace backgrounds
                content = content.replace("bg-[#0D1B2A]", "bg-white")
                content = content.replace("bg-[#0F172A]", "bg-gray-50")
                content = content.replace("bg-[#0F2035]", "bg-gray-100")
                content = content.replace("bg-white/5", "bg-black/5")
                content = content.replace("bg-white/10", "bg-black/10")
                
                # Replace borders
                content = content.replace("border-white/10", "border-gray-200")
                content = content.replace("border-white/20", "border-gray-300")
                content = content.replace("border-white/5", "border-gray-100")
                
                # Replace texts specifically on typical dark theme elements
                content = content.replace("text-gray-300", "text-gray-600")
                content = content.replace("text-gray-400", "text-gray-500")
                
                content = content.replace("text-white", "text-[#0D1B2A]")
                
                # Fix the gold buttons back to text-white
                content = content.replace("bg-[#C9A96E] text-[#0D1B2A]", "bg-[#C9A96E] text-white")
                content = content.replace("bg-[#C9A96E] hover:bg-[#B89A60] text-[#0D1B2A]", "bg-[#C9A96E] hover:bg-[#B89A60] text-white")
                content = content.replace("text-[#0D1B2A] text-[10px]", "text-white text-[10px]") # for some small buttons
                content = content.replace("from-[#0D1B2A]", "from-white")
                content = content.replace("to-[#0D1B2A]", "to-white")
                content = content.replace("via-[#0D1B2A]", "via-white")
                
                if content != original:
                    with open(path, "w", encoding="utf-8") as f:
                        f.write(content)
                    print(f"Migrated {path}")

migrate_theme("app")
