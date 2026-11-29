document.addEventListener("DOMContentLoaded", function () {
  const menuHTML = `
    <nav class="main-nav">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/en/our-story/">Our Story</a></li>
        <li><a href="/en/mres/">MRES</a></li>
        <li><a href="https://eu.org">FRC</a></li>
        <li><a href="https://eu.org">Multireligionstödet</a></li>
        <li class="lang-switch">
          <a href="/sv/">Svenska</a> | 
          <a href="/en/">English</a> | 
          <a href="/ar/">العربية</a>
        </li>
      </ul>
    </nav>
  `;

  const navContainer = document.getElementById("navbar");
  if (navContainer) {
    navContainer.innerHTML = menuHTML;
  }
});
