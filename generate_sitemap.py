
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlparse

# Live sitemap
SITEMAP_URL = "https://www.okekechinedu.xyz/sitemap.xml"

# Output file
OUTPUT_FILE = Path("public/test-sitemap-full.xml")

# Sitemap namespace
NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9"

ET.register_namespace("", NAMESPACE)


def generate_sitemap():
    try:
        print("Fetching live sitemap...")

        request = urllib.request.Request(
            SITEMAP_URL,
            headers={"User-Agent": "PortfolioSitemapGenerator/1.0"}
        )

        with urllib.request.urlopen(request, timeout=30) as response:
            if response.status != 200:
                raise Exception(
                    f"Failed to fetch sitemap: HTTP {response.status}"
                )

            content = response.read()

        # Parse original sitemap
        root = ET.fromstring(content)

        # Extract URLs
        urls = []

        for element in root.findall(f".//{{{NAMESPACE}}}loc"):
            if not element.text:
                continue

            url = element.text.strip()
            parsed = urlparse(url)

            # Keep only URLs belonging to the portfolio
            if parsed.scheme == "https" and parsed.netloc == "www.okekechinedu.xyz":
                urls.append(url)

        # Remove duplicates while preserving order
        urls = list(dict.fromkeys(urls))

        if not urls:
            raise Exception("No valid URLs found in the sitemap.")

        # Create a clean sitemap
        new_root = ET.Element(f"{{{NAMESPACE}}}urlset")

        for url in urls:
            url_element = ET.SubElement(
                new_root,
                f"{{{NAMESPACE}}}url"
            )

            ET.SubElement(
                url_element,
                f"{{{NAMESPACE}}}loc"
            ).text = url

        # Ensure output directory exists
        OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

        # Write XML
        ET.ElementTree(new_root).write(
            OUTPUT_FILE,
            encoding="UTF-8",
            xml_declaration=True
        )

        print("\nSitemap generated successfully!")
        print(f"Total URLs: {len(urls)}")
        print(f"Output: {OUTPUT_FILE}")

        for url in urls:
            print(f" - {url}")

    except Exception as error:
        print(f"\nSitemap generation failed: {error}")


if __name__ == "__main__":
    generate_sitemap()
