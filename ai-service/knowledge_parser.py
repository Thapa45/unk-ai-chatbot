def load_knowledge_base(filepath: str) -> dict:
    """
    Load and parse the TXT knowledge base file.
    Returns a dictionary with all key-value pairs.
    """

    knowledge = {}
    current_section = "general"
    
    with open(filepath, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            
            # Skip empty lines
            if not line:
                continue
            
            # Section header
            if line.startswith('# ===') and '===' in line:
                section_name = line.split('===')[1].strip().lower()
                current_section = section_name
                continue
            
            # Skip comment lines that aren't section headers
            if line.startswith('#'):
                continue
            
            # Key-value pair
            if '=' in line:
                key, value = line.split('=', 1)
                full_key = f"{current_section}.{key.strip()}"
                knowledge[full_key] = value.strip()
    
    return knowledge


def format_knowledge_for_prompt(knowledge: dict) -> str:
    """
    Format the knowledge base into a readable string for the AI prompt.
    """
    formatted = []
    
    # Group by section
    sections = {}
    for key, value in knowledge.items():
        section, key_name = key.split('.', 1)
        if section not in sections:
            sections[section] = []
        sections[section].append((key_name, value))
    
    # Format each section
    for section, items in sections.items():
        formatted.append(f"\n## {section.upper()}")
        for key_name, value in items:
            # Clean up key names
            clean_key = key_name.replace('_', ' ').title()
            formatted.append(f"- {clean_key}: {value}")
    
    return "\n".join(formatted)