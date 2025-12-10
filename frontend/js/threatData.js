// Sample threat data for all threat levels
const threatData = {
  green: {
    active: [
      {
        id: 'G-001',
        name: 'Low-Risk Phishing Campaign',
        timestamp: '2024-01-15T10:30:00Z',
        description: 'Phishing emails targeting healthcare workers with generic templates. Low sophistication, easily identifiable by trained staff.'
      },
      {
        id: 'G-002',
        name: 'Minor Software Update Available',
        timestamp: '2024-01-14T14:20:00Z',
        description: 'Routine security patch available for commonly used laboratory management software. No active exploitation detected.'
      },
      {
        id: 'G-003',
        name: 'Public Wi-Fi Security Reminder',
        timestamp: '2024-01-13T09:15:00Z',
        description: 'General advisory about using secure networks when accessing sensitive systems remotely. Informational only.'
      }
    ],
    mitigated: [
      {
        id: 'G-M-001',
        name: 'Outdated Browser Warning',
        timestamp: '2024-01-10T08:00:00Z',
        mitigatedAt: '2024-01-12T16:45:00Z',
        description: 'Alert regarding outdated browser versions in use. All systems updated to latest secure versions.'
      },
      {
        id: 'G-M-002',
        name: 'Weak Password Policy Reminder',
        timestamp: '2024-01-08T11:30:00Z',
        mitigatedAt: '2024-01-09T14:20:00Z',
        description: 'Notification about password policy compliance. All affected accounts have been updated to meet security standards.'
      }
    ]
  },
  yellow: {
    active: [
      {
        id: 'Y-001',
        name: 'Suspicious Network Activity Detected',
        timestamp: '2024-01-15T08:45:00Z',
        description: 'Unusual network traffic patterns observed from external IP addresses. Investigation ongoing. No data exfiltration detected yet.'
      },
      {
        id: 'Y-002',
        name: 'Unauthorized Access Attempt',
        timestamp: '2024-01-14T16:20:00Z',
        description: 'Multiple failed login attempts detected on administrative accounts. IP addresses have been blocked. Monitoring continues.'
      },
      {
        id: 'Y-003',
        name: 'Malware Signature Update Required',
        timestamp: '2024-01-13T12:10:00Z',
        description: 'New malware variant identified in the wild. Antivirus definitions need immediate update. Patch available but not yet deployed system-wide.'
      },
      {
        id: 'Y-004',
        name: 'Data Backup Verification Issue',
        timestamp: '2024-01-12T09:30:00Z',
        description: 'Automated backup verification failed for secondary storage system. Primary backups intact. Technical team investigating.'
      }
    ],
    mitigated: [
      {
        id: 'Y-M-001',
        name: 'Ransomware Prevention Alert',
        timestamp: '2024-01-11T10:15:00Z',
        mitigatedAt: '2024-01-11T18:30:00Z',
        description: 'Potential ransomware indicators detected in email attachments. All suspicious emails quarantined and systems scanned. No infection found.'
      },
      {
        id: 'Y-M-002',
        name: 'Third-Party Vendor Security Breach',
        timestamp: '2024-01-09T13:45:00Z',
        mitigatedAt: '2024-01-10T10:00:00Z',
        description: 'Security incident reported by third-party vendor. All vendor access credentials rotated and systems audited. No compromise detected.'
      },
      {
        id: 'Y-M-003',
        name: 'SQL Injection Attempt Blocked',
        timestamp: '2024-01-07T15:20:00Z',
        mitigatedAt: '2024-01-07T15:25:00Z',
        description: 'Automated SQL injection attempts detected and blocked by web application firewall. No database access achieved.'
      }
    ]
  },
  red: {
    active: [
      {
        id: 'R-001',
        name: 'Critical System Vulnerability Exploited',
        timestamp: '2024-01-15T06:30:00Z',
        description: 'Active exploitation of zero-day vulnerability in core laboratory information system. Emergency patching in progress. System access temporarily restricted.'
      },
      {
        id: 'R-002',
        name: 'Data Breach Suspected',
        timestamp: '2024-01-14T22:15:00Z',
        description: 'Evidence of unauthorized data access detected. Forensic investigation underway. Affected systems isolated. Regulatory notification in progress.'
      },
      {
        id: 'R-003',
        name: 'Ransomware Attack in Progress',
        timestamp: '2024-01-14T19:45:00Z',
        description: 'Active ransomware encryption detected on network file shares. Immediate containment measures activated. Backup restoration procedures initiated.'
      }
    ],
    mitigated: [
      {
        id: 'R-M-001',
        name: 'Major DDoS Attack',
        timestamp: '2024-01-10T14:00:00Z',
        mitigatedAt: '2024-01-10T16:30:00Z',
        description: 'Distributed denial-of-service attack targeting public-facing services. Traffic rerouted through DDoS protection service. Full service restored after 2.5 hours.'
      },
      {
        id: 'R-M-002',
        name: 'Advanced Persistent Threat (APT)',
        timestamp: '2024-01-05T08:20:00Z',
        mitigatedAt: '2024-01-08T12:00:00Z',
        description: 'Sophisticated APT group activity detected with long-term access to internal systems. Complete network segmentation and credential rotation performed. All compromised systems rebuilt from clean images.'
      },
      {
        id: 'R-M-003',
        name: 'Critical Database Compromise',
        timestamp: '2024-01-02T11:15:00Z',
        mitigatedAt: '2024-01-03T09:45:00Z',
        description: 'Unauthorized access to production database containing sensitive research data. Immediate access revocation and database restoration from verified clean backup. Enhanced monitoring implemented.'
      }
    ]
  }
};

// Helper function to format timestamps
function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Helper function to get relative time
function getRelativeTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) {
    return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  } else {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  }
}

