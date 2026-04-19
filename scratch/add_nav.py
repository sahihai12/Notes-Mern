import os

base_path = "/Users/sahilprajapati/Desktop/learn/Notes-Mern/docs/7.databases/3.MongoDB/"
files = sorted([f for f in os.listdir(base_path) if f.endswith(".md") and f[:2].isdigit()])

# Skip 01 and 02 as they are already done (or I can just overwrite them to ensure consistency)
# Actually 01-getting-started.md is the index, it doesn't have a "Previous" link to another module.

for i, filename in enumerate(files):
    filepath = os.path.join(base_path, filename)
    with open(filepath, 'r') as f:
        content = f.read()

    # Skip if Navigation already exists (to avoid double appending)
    if "← Previous" in content or "Next Step" in content:
        if filename not in ["01-getting-started.md", "02-installation-config.md"]:
             continue

    nav = "\n---\n\n"
    
    prev_link = ""
    next_link = ""
    
    if i > 0:
        prev_link = f"[← Previous Step](./{files[i-1]})"
    
    if i < len(files) - 1:
        next_name = files[i+1].replace(".md", "").replace("-", " ").replace("0", "").replace("1", "").replace("2", "").replace("3", "").replace("4", "").replace("5", "").replace("6", "").replace("7", "").replace("8", "").replace("9", "").strip().title()
        # Better way to get title:
        # We could read the first few lines of the next file for the title.
        next_link = f"[Next Step: (Continues)](./{files[i+1]}) →"

    # Custom text for some
    if i == 0:
        # Handled manually already, but let's standardize
        nav += f"**Next Step:** [Installation & Configuration](./{files[1]}) →"
    elif i == len(files) - 1:
        nav += f"**{prev_link}** | **[Back to Roadmap](./01-getting-started.md)**"
    else:
        nav += f"**{prev_link}** | **{next_link}**"

    # Append to content if not already there
    # Removing existing nav if any (for idempotency)
    import re
    content = re.split(r'\n---\n\n\*\*\[?← Previous', content)[0]
    content = re.split(r'\n---\n\n\*\*Next Step:', content)[0]
    
    new_content = content.rstrip() + nav + "\n"
    
    with open(filepath, 'w') as f:
        f.write(new_content)

print("Navigation links added to all files.")
