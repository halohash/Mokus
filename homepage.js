async function populateMetroHero(jsonUrl) {
  try {
    const response = await fetch(jsonUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();

    const container = document.getElementById('MetroHero');
    container.innerHTML = ''; 

    
const createTile = (item = {}, tileClass = '') => {
  const link = document.createElement('a');
  link.href = item.href || '#';

  if (tileClass) link.classList.add(...tileClass.split(' '));
  if (item.nxe) link.classList.add('nxe');
  if (item.hideDesc || !item.description) link.classList.add('nodesc');
  if (item.noText || (!item.description && !item.title)) link.classList.add('noText');
  if ((item.nxeLight && item.nxe) || (!item.description && !item.title)) link.classList.add('noText');
  

  if (item.imgSrc) {
    const img = document.createElement('img');
    img.src = item.imgSrc;
    img.alt = item.imgAlt || '';
    link.append(img);
  }

  const textModule = document.createElement('div');
  textModule.className = 'TextModule';

  const h2 = document.createElement('h2');
  h2.textContent = item.title || '';

  const p = document.createElement('p');
  p.textContent = item.description || '';

  textModule.append(h2, p);
  link.append(textModule);
  
  return link;
};


    
    const createColumn = (columnClass, items, tileClass) => {
      const col = document.createElement('div');
      col.className = columnClass;
      
      
      const itemList = Array.isArray(items) ? items : [items];
      itemList.forEach(item => {
        col.appendChild(createTile(item, tileClass));
      });
      
      return col;
    };

    
    container.append(
      createColumn('SideColumn', data.leftColumn, 'RegularHeroTile'),
      createColumn('MainColumn', data.mainColumn, 'MainHeroTile'),
      createColumn('SideColumn', data.rightColumn, 'RegularHeroTile')
    );

  } catch (error) {
    console.error('Failed to load MetroHero data:', error);
  }
}


window.addEventListener('load', () => {
  setTimeout(populateMetroHero, 1502, 'hero-data.json');
});