import os
import re

def clean_html_logo(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Pattern to find the logo link with the nested div.logo-box and extract the img
    # <a ... class="nav-logo" ...> <div class="logo-box"> <img ...> </div> </a>
    pattern = r'(<a\s+href="index\.html"\s+class="nav-logo"[^>]*>)\s*<div\s+class="logo-box">\s*(<img[^>]+>)\s*</div>\s*(</a>)'
    replacement = r'\1\n          \2\n        \3'
    
    new_content = re.sub(pattern, replacement, content, flags=re.MULTILINE)

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Cleaned {filepath}")

files = [f for f in os.listdir('.') if f.endswith('.html')]
for f in files:
    clean_html_logo(f)
