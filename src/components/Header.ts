import { siteConfig, navItems, type NavItem } from '../data/siteData';

export function renderHeader(currentPath: string): string {
  function renderItem(item: NavItem, topLevel = false): string {
    if ('path' in item) {
      const current = currentPath === item.path ? 'aria-current="page"' : '';
      return `<a href="${item.path}" ${current} data-nav>${item.label}</a>`;
    }

    return `
      <details${topLevel ? ' name="navigation"' : ''}>
        <summary>${item.label}</summary>
        <div class="${topLevel ? 'nav-dropdown' : 'nav-submenu'}">
          ${item.children.map(child => renderItem(child)).join('')}
        </div>
      </details>
    `;
  }

  return `
    <header class="site-header ${currentPath === '/' ? 'home-header' : ''}">
      <nav class="container" aria-label="Main">
        <div class="header-inner">
          <a href="/" class="brand-logo" aria-label="${siteConfig.name} home" data-nav>
            <img src="${siteConfig.logo}" alt="" width="53" height="53" />
            OKMR
          </a>
          <button class="mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="navMenu">
            Menu
          </button>
          <div class="nav-menu" id="navMenu">
            ${navItems.map(item => renderItem(item, true)).join('')}
            <a href="/contact-us" class="btn" data-nav>Get Involved <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>
    </header>
  `;
}
