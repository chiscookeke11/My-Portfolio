
import xml.etree.ElementTree as ET

# Read the live sitemap downloaded earlier
tree = ET.parse("sitemap-check.xml")
root = tree.getroot()

namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}

# Extract all URLs
urls = [
    element.text
    for element in root.findall("sm:url/sm:loc", namespace)
    if element.text
]

# Create a clean sitemap with only URL locations
ET.register_namespace(
    "",
    "http://www.sitemaps.org/schemas/sitemap/0.9"
)

new_root = ET.Element(
    "{http://www.sitemaps.org/schemas/sitemap/0.9}urlset"
)

for url in urls:
    url_element = ET.SubElement(
        new_root,
        "{http://www.sitemaps.org/schemas/sitemap/0.9}url"
    )
    ET.SubElement(
        url_element,
        "{http://www.sitemaps.org/schemas/sitemap/0.9}loc"
    ).text = url

ET.ElementTree(new_root).write(
    "public/test-sitemap-full.xml",
    encoding="UTF-8",
    xml_declaration=True
)

print(f"Created sitemap with {len(urls)} URLs")
