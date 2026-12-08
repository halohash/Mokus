async function populateMetroHero(jsonUrl) {
  try {
    const response = await fetch(jsonUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();

    const container = document.getElementById('MetroHero');
    container.innerHTML = ''; // Clear existing content

    // Helper to build individual tiles
    const createTile = (item, tileClass) => {
      const link = document.createElement('a');
      link.href = item.href || '#';
      link.className = tileClass;

      const img = document.createElement('img');
      img.src = item.imgSrc;
      img.alt = item.imgAlt || '';

      const textModule = document.createElement('div');
      textModule.className = 'TextModule';

      const h2 = document.createElement('h2');
      h2.textContent = item.title;

      const p = document.createElement('p');
      p.textContent = item.description;

      textModule.append(h2, p);
      link.append(img, textModule);
      return link;
    };

    // Helper to build columns
    const createColumn = (columnClass, items, tileClass) => {
      const col = document.createElement('div');
      col.className = columnClass;
      
      // Normalize single item (mainColumn) or array (sideColumns)
      const itemList = Array.isArray(items) ? items : [items];
      itemList.forEach(item => {
        col.appendChild(createTile(item, tileClass));
      });
      
      return col;
    };

    // Assemble the layout
    container.append(
      createColumn('SideColumn', data.leftColumn, 'RegularHeroTile'),
      createColumn('MainColumn', data.mainColumn, 'MainHeroTile'),
      createColumn('SideColumn', data.rightColumn, 'RegularHeroTile')
    );

  } catch (error) {
    console.error('Failed to load MetroHero data:', error);
  }
}

// Run when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  populateMetroHero('hero-data.json');
});
