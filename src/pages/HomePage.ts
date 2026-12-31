import { siteConfig, homeData, sponsorsData } from '../data/siteData';

export function renderHomePage(): string {
  const allSponsors = [
    ...sponsorsData.platinum,
    ...sponsorsData.gold,
    ...sponsorsData.silver,
    ...sponsorsData.bronze
  ];

  return `
    <section class="hero" style="--hero-image: url('${siteConfig.heroImage}')">
      <div class="container">
        <p class="eyebrow">${homeData.hero.badge}</p>
        <h1>Okanagan<br>Marine Robotics</h1>
        <p class="hero-lead">${homeData.hero.lead}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn">Explore our projects <span aria-hidden="true">↓</span></a>
          <a href="/our-team" data-nav>Meet the team <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="stats-section" aria-label="Team highlights">
      <div class="container">
        <div class="stats-grid">
          ${homeData.stats.map(stat => `
            <div class="stat-card">
              <span class="stat-value">${stat.value}</span>
              <span class="stat-label">${stat.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="projects">
      <div class="container">
        <h2 class="section-title">Our projects</h2>
        <div class="project-grid">
          ${homeData.projects.map(project => `
            <a class="project-card" href="${project.link}" data-nav>
              <div class="project-img-wrap">
                <img src="${project.image}" alt="" loading="lazy" />
              </div>
              <div class="project-body">
                <h3 class="project-title">${project.title} <span aria-hidden="true">↗</span></h3>
                <p class="project-subtitle">${project.subtitle}</p>
                <p class="project-desc">${project.desc}</p>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container why-us">
        <div>
          <h2 class="section-title">Why join OKMR?</h2>
          <a href="/our-journey" class="btn btn-secondary-dark" data-nav>Our journey ↗</a>
        </div>
        <div class="benefits">
          ${homeData.whyUs.map(item => `
            <div>
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Sponsors Section -->
    <section class="section section-white">
      <div class="container">
        <div class="section-header">
          <span class="badge">Industry Partners</span>
          <h2 class="section-title">Our Generous Sponsors</h2>
          <p class="section-subtitle">Our team's success is made possible by the incredible support of industry leaders and institutional grants.</p>
        </div>
        <div class="sponsors-grid">
          ${allSponsors.map(s => `
            <div class="sponsor-card">
              <img src="${s.logo}" alt="${s.name}" loading="lazy" />
            </div>
          `).join('')}
        </div>
        <div style="text-align: center; margin-top: 36px;">
          <a href="/sponsorships" class="btn btn-secondary" data-nav>
            Become a Sponsor & View Tier Deck
          </a>
        </div>
      </div>
    </section>

    <!-- Support Our Mission -->
    <section class="section" style="background: var(--ocean-tint); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
      <div class="container" style="text-align: center; max-width: 860px;">
        <span class="badge" style="margin-bottom: 14px;">Tax-Deductible Contributions</span>
        <h2 class="section-title">Support Our Mission</h2>
        <p style="color: var(--text-body); font-size: 1.1rem; margin-bottom: 28px; line-height: 1.7;">
          Interested in supporting our engineering students? Any and all contributions make a huge difference in purchasing sensors, batteries, thrusters, and sending our travel team to California! Alternatively, donate through UBC Giving with our team code: <strong style="color: var(--ocean-blue);">${siteConfig.donations.code}</strong>.
        </p>
        <div style="display: flex; justify-content: center; gap: 16px; flex-wrap: wrap;">
          <a href="${siteConfig.donations.individual}" target="_blank" rel="noopener" class="btn btn-primary">
            Donate as an Individual
          </a>
          <a href="${siteConfig.donations.corporate}" target="_blank" rel="noopener" class="btn btn-secondary">
            Corporate Sponsorship
          </a>
          <a href="mailto:${siteConfig.email}" class="btn btn-secondary">
            Email Team Leadership
          </a>
        </div>
      </div>
    </section>

    <!-- Newsletters -->
    <section class="section section-white">
      <div class="container">
        <div class="section-header">
          <span class="badge">Publications</span>
          <h2 class="section-title">Team Newsletters</h2>
          <p class="section-subtitle">Catch up on our latest build milestones, competition recaps, and subteam accomplishments.</p>
        </div>
        <div class="publications">
          ${homeData.newsletters.map(n => `
            <a href="${n.file}" target="_blank" rel="noopener">
              ${n.title} <span>PDF ↗</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="section" style="background: var(--bg-page);">
      <div class="container">
        <div class="section-header">
          <span class="badge">FAQ</span>
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="section-subtitle">Common questions about joining Okanagan Marine Robotics, recruitment cycles, and team expectations.</p>
        </div>
        <div class="faq-list">
          ${homeData.faqs.map(faq => `
            <div class="faq-item">
              <button class="faq-question" type="button">
                <span>${faq.q}</span>
                <span class="faq-icon">+</span>
              </button>
              <div class="faq-answer">
                <p>${faq.a}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
