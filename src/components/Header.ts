import { siteConfig, navItems } from '../data/siteData';

export function renderHeader(currentPath: string): string {
  function link(label: string, path: string) {
    const current = currentPath === path ? 'aria-current="page"' : '';
    return `<a href="${path}" ${current} data-nav>${label}</a>`;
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
            ${navItems.map(item => item.children ? `
              <details name="navigation">
                <summary>${item.label}</summary>
                <div class="nav-dropdown">
                  ${item.children.map(child => link(child.label, child.path)).join('')}
                </div>
              </details>
            ` : link(item.label, item.path)).join('')}
            <a href="/contact-us" class="btn" data-nav>Get involved <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </nav>
    </header>
  `;
}
