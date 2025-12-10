// Reusable components for threat display

// ThreatCard component - displays individual threat information
function createThreatCard(threat, isMitigated = false) {
  const statusClass = isMitigated ? 'badge-mitigated' : 'badge-active';
  const statusText = isMitigated ? 'Mitigated' : 'Active';
  const timeDisplay = isMitigated 
    ? `Occurred: ${formatTimestamp(threat.timestamp)} | Mitigated: ${formatTimestamp(threat.mitigatedAt)}`
    : `${formatTimestamp(threat.timestamp)} (${getRelativeTime(threat.timestamp)})`;

  return `
    <div class="threat-card">
      <div class="d-flex justify-content-between align-items-start">
        <div class="flex-grow-1">
          <div class="threat-name">
            ${threat.name}
            <span class="badge-status ${statusClass}">${statusText}</span>
          </div>
          <div class="threat-meta">
            <strong>ID:</strong> ${threat.id} | <strong>Time:</strong> ${timeDisplay}
          </div>
          <div class="threat-description">
            ${threat.description}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ThreatList component - displays a list of threats
function createThreatList(threats, isMitigated = false) {
  if (!threats || threats.length === 0) {
    return `
      <div class="alert alert-info" role="alert">
        No ${isMitigated ? 'mitigated' : 'active'} threats at this time.
      </div>
    `;
  }

  return threats.map(threat => createThreatCard(threat, isMitigated)).join('');
}

// ThreatPage component - full page layout for threat levels
function createThreatPage(level, levelName) {
  const data = threatData[level];
  const levelColor = level === 'red' ? 'danger' : level === 'yellow' ? 'warning' : 'success';

  return `
    <div class="page-content">
      <h1 class="page-title">${levelName} Level Threats</h1>
      
      <div class="threat-section">
        <h2 class="section-title">Active Threats</h2>
        <div id="active-threats">
          ${createThreatList(data.active, false)}
        </div>
      </div>

      <div class="threat-section">
        <h2 class="section-title">Mitigated Threats</h2>
        <div id="mitigated-threats">
          ${createThreatList(data.mitigated, true)}
        </div>
      </div>
    </div>
  `;
}

// HomePage component
function createHomePage() {
  return `
    <div class="page-content">
      <div class="home-hero">
        <h2>BIO-ISAC Threat Intelligence Dashboard</h2>
        <p>Real-time monitoring and analysis of cybersecurity threats affecting the biological research and healthcare sectors</p>
      </div>

      <div class="row">
        <div class="col-md-4">
          <div class="info-card">
            <h3>Red Level Threats</h3>
            <p class="text-danger"><strong>Critical</strong> - Immediate action required</p>
            <p>Active threats requiring immediate response and containment measures.</p>
            <button class="btn btn-danger" onclick="window.router.navigate('/red')">View Red Threats</button>
          </div>
        </div>
        <div class="col-md-4">
          <div class="info-card">
            <h3>Yellow Level Threats</h3>
            <p class="text-warning"><strong>Moderate</strong> - Enhanced monitoring</p>
            <p>Potential threats requiring increased vigilance and investigation.</p>
            <button class="btn btn-warning" onclick="window.router.navigate('/yellow')">View Yellow Threats</button>
          </div>
        </div>
        <div class="col-md-4">
          <div class="info-card">
            <h3>Green Level Threats</h3>
            <p class="text-success"><strong>Low</strong> - Informational</p>
            <p>Low-risk advisories and general security information.</p>
            <button class="btn btn-success" onclick="window.router.navigate('/green')">View Green Threats</button>
          </div>
        </div>
      </div>

      <div class="info-card mt-4">
        <h3>About This Dashboard</h3>
        <p>The BIO-ISAC Threat Intelligence Dashboard provides real-time visibility into cybersecurity threats affecting biological research institutions, healthcare organizations, and related sectors.</p>
        <p>Use the traffic light indicator in the top-left corner to quickly navigate between threat levels. Each level represents a different severity classification based on potential impact and urgency.</p>
      </div>
    </div>
  `;
}

// Header component
function createHeader() {
  return `
    <header class="bio-header">
      <div class="container">
        <h1>BIO-ISAC</h1>
      </div>
    </header>
  `;
}

// Footer component
function createFooter() {
  return `
    <footer class="bio-footer">
      <div class="container">
        <p>&copy; 2024 BIO-ISAC. All rights reserved.</p>
        <p class="mb-0">Biological Information Sharing and Analysis Center</p>
      </div>
    </footer>
  `;
}

