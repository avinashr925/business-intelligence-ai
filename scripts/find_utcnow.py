import os
import re

pattern = re.compile(r'datetime\.utcnow\(\)')
for root, dirs, files in os.walk('backend'):
    for file in files:
        if file.endswith('.py'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                for line_no, line in enumerate(f, 1):
                    if pattern.search(line):
                        print(f"{path}:{line_no} -> {line.strip()}")
