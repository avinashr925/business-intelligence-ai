import os
import re

terms = ["causal", "84.6%", "2.1%", "N=14", "Gemini 3.7 Synthesis Active"]
compiled = [(t, re.compile(re.escape(t), re.IGNORECASE)) for t in terms]

matches = []
for root, dirs, files in os.walk('.'):
    if any(p in root for p in ['node_modules', '.git', '.pytest_cache', 'dist', '__pycache__', '.system_generated']):
        continue
    for file in files:
        if file.endswith(('.ts', '.tsx', '.py', '.md', '.json', '.html')):
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    for line_no, line in enumerate(f, 1):
                        for name, pattern in compiled:
                            if pattern.search(line):
                                matches.append((name, path, line_no, line.strip()))
            except Exception:
                pass

for name, path, line_no, content in matches:
    print(f"[{name}] {path}:{line_no} -> {content}")
