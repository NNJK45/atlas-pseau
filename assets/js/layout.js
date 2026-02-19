function loadLayout() {

  const sidebar = `
    <aside class="w-64 bg-blue-900 text-white fixed h-full p-6">
      <h2 class="text-2xl font-bold mb-10">Atlas PSEau</h2>

      <nav class="space-y-4">
        <a href="index.html" class="block hover:text-blue-300">Dashboard</a>
        <a href="projets.html" class="block hover:text-blue-300">Projets</a>
        <a href="organismes.html" class="block hover:text-blue-300">Organismes</a>
        <a href="financeurs.html" class="block hover:text-blue-300">Financeurs</a>
        <a href="cartographie.html" class="block hover:text-blue-300">Cartographie</a>
        <a href="documents.html" class="block hover:text-blue-300">Documents</a>
      </nav>
    </aside>
  `;

  const header = `
    <header class="bg-white shadow p-4 flex justify-between items-center">
      <h1 class="text-xl font-semibold">Atlas des projets Eau & Assainissement</h1>
      <div class="text-sm text-gray-500">Preview Client</div>
    </header>
  `;

  document.getElementById("sidebar").innerHTML = sidebar;
  document.getElementById("header").innerHTML = header;
}
