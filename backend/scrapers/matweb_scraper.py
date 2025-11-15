import aiohttp
import asyncio
from bs4 import BeautifulSoup
from typing import List, Dict, Optional
import re
from urllib.parse import urljoin, quote

class MatWebScraper:
    """
    Scraper for MatWeb.com - A comprehensive materials database.
    Extracts material properties including Young's modulus, tensile strength, density, etc.
    """

    BASE_URL = "https://www.matweb.com"
    SEARCH_URL = f"{BASE_URL}/search/QuickText.aspx"

    def __init__(self):
        self.session = None

    async def _get_session(self):
        """Get or create aiohttp session"""
        if self.session is None:
            self.session = aiohttp.ClientSession(
                headers={
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            )
        return self.session

    async def search(self, query: str, max_results: int = 10) -> List[Dict]:
        """
        Search MatWeb for materials matching the query.

        Args:
            query: Search term (e.g., "steel subsea", "aluminum alloy")
            max_results: Maximum number of results to return

        Returns:
            List of materials with their properties
        """
        session = await self._get_session()
        materials = []

        try:
            # Perform search
            search_params = {
                'txtQuickSearch': query
            }

            async with session.get(self.SEARCH_URL, params=search_params) as response:
                if response.status != 200:
                    return []

                html = await response.text()
                soup = BeautifulSoup(html, 'html.parser')

                # Find material links in search results
                material_links = self._extract_material_links(soup)

                # Limit results
                material_links = material_links[:max_results]

                # Fetch details for each material
                tasks = [self._fetch_material_details(link) for link in material_links]
                materials = await asyncio.gather(*tasks)

                # Filter out None results
                materials = [m for m in materials if m is not None]

        except Exception as e:
            print(f"Error during search: {e}")

        return materials

    def _extract_material_links(self, soup: BeautifulSoup) -> List[Dict[str, str]]:
        """Extract material detail page links from search results"""
        links = []

        # MatWeb search results are typically in tables or divs with specific patterns
        # Look for links to material detail pages
        for link in soup.find_all('a', href=True):
            href = link.get('href', '')

            # Material detail pages typically contain 'DataSheet.aspx'
            if 'DataSheet.aspx' in href or 'MatGUID' in href:
                full_url = urljoin(self.BASE_URL, href)
                material_name = link.get_text(strip=True)

                if material_name and full_url not in [l['url'] for l in links]:
                    links.append({
                        'name': material_name,
                        'url': full_url
                    })

        return links

    async def _fetch_material_details(self, material_info: Dict[str, str]) -> Optional[Dict]:
        """Fetch detailed properties for a specific material"""
        session = await self._get_session()

        try:
            async with session.get(material_info['url']) as response:
                if response.status != 200:
                    return None

                html = await response.text()
                soup = BeautifulSoup(html, 'html.parser')

                # Extract material properties
                properties = self._extract_properties(soup)

                # Extract category if available
                category = self._extract_category(soup)

                return {
                    'name': material_info['name'],
                    'category': category,
                    'source': 'MatWeb',
                    'url': material_info['url'],
                    'properties': properties
                }

        except Exception as e:
            print(f"Error fetching material details for {material_info['name']}: {e}")
            return None

    def _extract_category(self, soup: BeautifulSoup) -> Optional[str]:
        """Extract material category/type"""
        # Look for category information in breadcrumbs or headers
        breadcrumb = soup.find('div', class_='breadcrumb')
        if breadcrumb:
            return breadcrumb.get_text(strip=True)

        # Alternative: look in meta tags or page title
        title = soup.find('title')
        if title:
            title_text = title.get_text()
            # Extract category from title pattern
            match = re.search(r'(?:Properties|Datasheet)\s*-\s*(.+)', title_text)
            if match:
                return match.group(1).strip()

        return None

    def _extract_properties(self, soup: BeautifulSoup) -> List[Dict[str, str]]:
        """
        Extract material properties from the detail page.
        Common properties: Young's Modulus, Tensile Strength, Density, etc.
        """
        properties = []

        # MatWeb typically uses tables for property data
        tables = soup.find_all('table')

        for table in tables:
            rows = table.find_all('tr')

            for row in rows:
                cells = row.find_all(['td', 'th'])

                if len(cells) >= 2:
                    # First cell is typically the property name
                    prop_name = cells[0].get_text(strip=True)

                    # Second cell is the value (may include units)
                    prop_value = cells[1].get_text(strip=True)

                    if prop_name and prop_value and prop_value != '-':
                        # Try to separate value and unit
                        value, unit = self._parse_value_unit(prop_value)

                        properties.append({
                            'name': prop_name,
                            'value': value,
                            'unit': unit
                        })

        # Filter out common non-property rows
        properties = [
            p for p in properties
            if p['name'] and not p['name'].lower() in ['', 'property', 'component']
        ]

        return properties

    def _parse_value_unit(self, text: str) -> tuple[str, Optional[str]]:
        """
        Parse a property value to separate the numeric value from units.

        Examples:
            "200 GPa" -> ("200", "GPa")
            "7.85 g/cc" -> ("7.85", "g/cc")
            "500 - 600 MPa" -> ("500 - 600", "MPa")
        """
        # Common unit patterns
        unit_pattern = r'([A-Za-z°%/]+(?:\s*[A-Za-z°%/]+)*)\s*$'

        match = re.search(unit_pattern, text)
        if match:
            unit = match.group(1).strip()
            value = text[:match.start()].strip()
            return value, unit

        return text, None

    async def close(self):
        """Close the aiohttp session"""
        if self.session:
            await self.session.close()

    def __del__(self):
        """Cleanup when object is destroyed"""
        if self.session and not self.session.closed:
            try:
                asyncio.get_event_loop().run_until_complete(self.session.close())
            except:
                pass
