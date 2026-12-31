import { teamData } from '../data/siteData';

export function renderOurTeamPage(): string {
  return `
    <section class="section inner-page">
      <div class="container">
        <div class="section-header">
          <span class="badge">Team Roster</span>
          <h1 class="section-title">Meet The Team</h1>
          <p class="section-subtitle">The dedicated student engineers, computer scientists, managers, and innovators behind Okanagan Marine Robotics.</p>
        </div>

        ${teamData.sections.map(section => `
          <section class="team-section" id="${section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">
            <h2>${section.title}</h2>
            <div class="team-grid">
              ${section.members.map(m => `
                <div class="member-card">
                  <div class="member-img-wrap">
                    <img src="${m.img}" alt="${m.name}" loading="lazy" />
                  </div>
                  <div class="member-info">
                    <div class="member-name">${m.name}</div>
                    <div class="member-role">${m.role}</div>
                    ${m.additionalRole ? `<div class="member-role">${m.additionalRole}</div>` : ''}
                    ${m.program ? `<div class="member-program">${m.program}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        `).join('')}

        <!-- Memorial Tribute -->
        <div class="memorial-card">
          <div class="memorial-img-wrap">
            <img src="${teamData.memorial.img}" alt="${teamData.memorial.name}" loading="lazy" />
          </div>
          <div class="memorial-content">
            <h3>${teamData.memorial.title}</h3>
            <p class="memorial-role">
              ${teamData.memorial.program} — ${teamData.memorial.role}
            </p>
            <p class="memorial-description">
              ${teamData.memorial.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}
