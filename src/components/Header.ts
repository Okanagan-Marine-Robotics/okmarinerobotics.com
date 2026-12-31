import { siteConfig, navItems, type NavItem } from '../data/siteData';

export function renderHeader(currentPath: string): string {
  function link(label: string, path: string) {
    const current = currentPath === path ? 'aria-current="page"' : '';
    return `<a href="${path}" ${current} data-nav>${label}</a>`;
  }

  function renderItem(item: NavItem): string {
    if (!('children' in item)) return link(item.label, item.path);

    const children = item.children.map(renderItem).join('');
    if (item.path) {
      return `
        <div class="nav-project">
          ${link(item.label, item.path)}
          <details>
            <summary aria-label="${item.label} divisions"></summary>
            <div class="nav-submenu">${children}</div>
          </details>
        </div>
      `;
    }

    return `
      <details name="navigation">
        <summary>${item.label}</summary>
        <div class="nav-dropdown">${children}</div>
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
            ${navItems.map(renderItem).join('')}
            <a href="/contact-us" class="btn" data-nav>Get Involved <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>
    </header>
  `;
}
