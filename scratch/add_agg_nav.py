import os

agg_path = "/Users/sahilprajapati/Desktop/learn/Notes-Mern/docs/7.databases/3.MongoDB/aggregation/"
files = sorted([f for f in os.listdir(agg_path) if f.endswith(".md")])

for i, filename in enumerate(files):
    filepath = os.path.join(agg_path, filename)
    with open(filepath, 'r') as f:
        content = f.read()

    nav = "\n---\n\n"
    
    prev_link = ""
    next_link = ""
    
    if i > 0:
        prev_link = f"[← Previous Step](./{files[i-1]})"
    else:
        # First aggregation file links back to Getting Started
        prev_link = "[← Back to Mongo Overview](../01-getting-started.md)"
    
    if i < len(files) - 1:
        next_link = f"[Next Step: (Continues)](./{files[i+1]}) →"
    else:
        # Last aggregation file links back to Getting Started
        next_link = "[Back to Roadmap](../01-getting-started.md) →"

    nav += f"**{prev_link}** | **{next_link}**"

    import re
    # Clean up existing nav if any
    content = re.split(r'\n---\n\n\*\*\[?←', content)[0]
    
    new_content = content.rstrip() + nav + "\n"
    
    with open(filepath, 'w') as f:
        f.write(new_content)

print("Aggregation navigation links added.")
