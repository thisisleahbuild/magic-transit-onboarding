/**
 * Dynamic Layout Configuration
 * 
 * Adjust these values to change the spacing and layout of the flowchart:
 * - nodeWidth: Must match the width in StepNode.jsx (currently 280px)
 * - horizontalGap: Space between nodes horizontally (increase for more spacing)
 * - verticalGap: Vertical distance for branching paths (above/below center)
 * - startX: Starting X coordinate for the first node
 * - centerY: Y coordinate for the main horizontal flow
 * 
 * The positions are calculated automatically based on these values.
 */
const LAYOUT_CONFIG = {
  nodeWidth: 380,        // Width of each node (should match StepNode.jsx)
  horizontalGap: 100,    // Gap between nodes horizontally
  verticalGap: 150,      // Gap for vertical branching
  startX: 50,            // Starting X position
  centerY: 200,          // Center Y position for main flow
};

// Helper function to calculate X position for a step in sequence
const getXPosition = (stepIndex) => {
  return LAYOUT_CONFIG.startX + (stepIndex * (LAYOUT_CONFIG.nodeWidth + LAYOUT_CONFIG.horizontalGap));
};

// Helper function to get Y position (center, above, or below)
const getYPosition = (position = 'center') => {
  if (position === 'above') return LAYOUT_CONFIG.centerY - LAYOUT_CONFIG.verticalGap;
  if (position === 'below') return LAYOUT_CONFIG.centerY + LAYOUT_CONFIG.verticalGap;
  return LAYOUT_CONFIG.centerY;
};

// Step groups for organizing the onboarding process
export const stepGroups = [
  {
    id: 'configuration',
    title: 'Create Tunnel',
    description: 'Set up tunnels and health checks',
    steps: ['gre-ipsec-tunnel-setup', 'network-interconnect-setup', 'configure-health-check']
  },
  {
    id: 'routing',
    title: 'Configure Routes',
    description: 'Set up static routes or BGP for traffic routing',
    steps: ['static-routes-setup', 'bgp-setup']
  },
  {
    id: 'advertise-prefixes-group',
    title: 'Advertise BGP prefixes',
    description: 'Choose advertisement method',
    steps: ['advertise-prefixes-always-on', 'advertise-prefixes-on-demand']
  },

];

export const onboardingSteps = [
  {
    id: 'start',
    title: 'Start',
    type: 'start',
    shortDescription: 'Begin your Magic Transit onboarding journey',
    dependencies: [],
    timeEstimate: null,
    position: { x: getXPosition(0), y: getYPosition('center') }
  },
  {
    id: 'prerequisites',
    title: 'Prerequisites',
    type: 'step',
    shortDescription: 'Verify and prepare all requirements before starting the Magic Transit onboarding process.',
    dependencies: [
      {
        type: 'group',
        groupTitle: 'IP Address Requirement',
        items: [
          {
            id: 'ip-prefix',
            label: 'Own /24 IP prefix or larger',
            type: 'alternative'
          },
          {
            id: 'cloudflare-leased-ips',
            label: 'Use Cloudflare-leased IPs',
            type: 'alternative'
          }
        ]
      },
      
      {
        id: 'router-compatibility-check',
        label: 'Verify router compatibility',
        type: 'prerequisite'
      },
      {
        id: 'irr-asn-verification',
        label: 'Verify IRR entries match ASNs',
        type: 'prerequisite'
      },
      {
        id: 'mss-setup',
        label: 'Set up Maximum Segment Size (MSS)',
        type: 'prerequisite'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(1), y: getYPosition('center') }
  },
  {
    id: 'onboarding-ip-prefixes',
    title: 'Onboarding IP Prefixes',
    type: 'step',
    shortDescription: 'Bring your own IP addresses (BYOIP) to Cloudflare for Magic Transit.',
    docLink: 'https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/#onboard-prefixes',
    dependencies: [
      {
        id: 'onboarding-ip-prefixes',
        label: 'Define IP prefixes',
        type: 'configuration'
      },
      {
        id: 'validate-prefix-ownership',
        label: 'Validate IP prefixes',
        type: 'configuration'
      },
      {
        id: 'view-bgp-prefixes',
        label: 'View auto-created BGP prefixes',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(2), y: getYPosition('center') }
  },
  {
    id: 'gre-ipsec-tunnel-setup',
    title: 'GRE and IPsec Tunnels',
    type: 'step',
    shortDescription: 'Set up secure GRE or IPsec tunnel connections between your network and Cloudflare.',
    docLink: 'https://developers.cloudflare.com/magic-transit/how-to/configure-tunnel-endpoints/#gre-and-ipsec-tunnels',
    dependencies: [
      {
        groupTitle: 'Choose a Type or both',
        type: 'group',
        items: [
          {
            id: 'gre-tunnels',
            label: 'GRE Tunnels',
            type: 'alternative'
          },
          {
            id: 'ipsec-tunnels',
            label: 'IPsec Tunnels',
            type: 'alternative'
          }
        ]
      },
      {
        id: 'tunnel-endpoints',
        label: 'Set up tunnels via dashboard or API',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(3), y: getYPosition('above') }
  },
  {
    id: 'network-interconnect-setup',
    title: 'Network Interconnect (CNI)',
    type: 'step',
    shortDescription: 'Connect your network infrastructure directly to Cloudflare using physical or virtual interconnects.',
    docLink: 'https://developers.cloudflare.com/network-interconnect/',
    dependencies: [
      {
        type: 'group',
        groupTitle: 'Connection Type',
        items: [
          {
            id: 'direct-interconnect',
            label: 'Direct Interconnect',
            type: 'alternative'
          },
          {
            id: 'partner-interconnect',
            label: 'Partner Interconnect',
            type: 'alternative'
          },
          {
            id: 'cloud-interconnect',
            label: 'Cloud Interconnect',
            type: 'alternative'
          }
        ]
      },
      
    ],
    timeEstimate: '',
    position: { x: getXPosition(3), y: getYPosition('below') }
  },
  {
    id: 'static-routes-setup',
    title: 'Static Routes',
    type: 'step',
    shortDescription: 'Configure static routes to direct traffic through Cloudflare tunnels.',
    docLink: 'https://developers.cloudflare.com/magic-transit/how-to/configure-static-routes/',
    dependencies: [
      {
        id: 'static-routes',
        label: 'Configure static routes',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(4), y: getYPosition('above') }
  },
  {
    id: 'bgp-setup',
    title: 'BGP Peering Setup',
    type: 'step',
    shortDescription: 'Set up BGP peering for dynamic routing with Cloudflare.',
    docLink: 'https://developers.cloudflare.com/magic-transit/how-to/configure-routes/#configure-bgp-routes',
    dependencies: [
      {
        groupTitle: 'BGP connection type',
        type: 'group',
        items: [
          {
            id: 'cni-bgp-peering',
            label: 'Configure BGP for an interconnect',
            type: 'alternative'
          },
          {
            id: 'ipsec-gre-bgp-session',
            label: 'Configure BGP for IPsec/GRE tunnels',
            type: 'alternative'
          }
        ]
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(4), y: getYPosition('below') }
  },
  {
    id: 'preflight',
    title: 'Pre-flight Checks',
    type: 'step',
    shortDescription: 'Run validation tests to ensure all configurations are correct before going live.',
    dependencies: [
      {
        id: 'validation-list',
        label: 'Validation list',
        type: 'configuration'
      }
    ],
    timeEstimate: '1-2 hours',
    position: { x: getXPosition(5), y: getYPosition('center') }
  },
  {
    id: 'advertise-prefixes-always-on',
    title: 'On-demand or Always-on',
    type: 'step',
    shortDescription: 'Enable prefix advertisement using methods that support both on-demand and always-on modes.',
    dependencies: [
      {
        id: 'addressing-api-control',
        label: 'Advertise manually via dashboard or API',
        type: 'configuration'
      },
      {
        id: 'bgp-route-reflectors',
        label: 'Route Reflectors (BGP)',
        type: 'configuration'
      },
      {
        id: 'bgp-routing-table-control',
        label: 'Automatic BGP routing table control',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(6), y: getYPosition('above') }
  },
  {
    id: 'advertise-prefixes-on-demand',
    title: 'On-demand only',
    type: 'step',
    shortDescription: 'Enable prefix advertisement using Magic Network Monitoring for on-demand DDoS protection.',
    dependencies: [
      {
        id: 'magic-network-monitoring',
        label: 'Magic Network Monitoring',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(6), y: getYPosition('below') }
  },
  {
    id: 'as-prepends-step',
    title: 'Set AS Prepends (Optional)',
    type: 'step',
    shortDescription: 'Optionally configure AS prepending to control traffic distribution between providers.',
    dependencies: [
      {
        id: 'as-prepends',
        label: 'Set AS prepends on a BGP prefix',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(7), y: getYPosition('center') }
  },
  {
    id: 'check-network-health',
    title: 'Check Network Health',
    type: 'step',
    shortDescription: 'Monitor tunnel and endpoint health to ensure your Magic Transit connection is working properly.',
    dependencies: [
      {
        id: 'endpoint-health',
        label: 'Endpoint health checks',
        type: 'configuration'
      },
      {
        id: 'tunnel-health',
        label: 'Tunnel health checks',
        type: 'configuration'
      },
      {
        id: 'health-check-frequency',
        label: 'Update health check frequency',
        type: 'configuration'
      },
      {
        id: 'tunnel-health-alerts',
        label: 'Configure Magic tunnel health alerts',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(8), y: getYPosition('center') }
  },
  {
    id: 'ddos-protection',
    title: 'Configure DDoS Protection',
    type: 'step',
    shortDescription: 'Configure advanced DDoS protection systems to defend against sophisticated attacks.',
    dependencies: [
      {
        id: 'ddos-general-settings',
        label: 'General settings',
        type: 'configuration'
      },
      {
        id: 'advanced-tcp-protection',
        label: 'Advanced TCP Protection',
        type: 'configuration'
      },
      {
        id: 'advanced-dns-protection',
        label: 'Advanced DNS Protection',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(9), y: getYPosition('center') }
  },
  {
    id: 'view-analytics',
    title: 'View Analytics',
    type: 'step',
    shortDescription: 'Monitor network performance and troubleshoot issues using analytics tools.',
    dependencies: [
      {
        id: 'network-analytics',
        label: 'Network Analytics',
        type: 'configuration'
      },
      {
        id: 'traceroutes',
        label: 'Traceroutes',
        type: 'configuration'
      },
      {
        id: 'packet-captures',
        label: 'Packet captures',
        type: 'configuration'
      }
    ],
    timeEstimate: '',
    position: { x: getXPosition(10), y: getYPosition('center') }
  },
  {
    id: 'complete',
    title: 'Complete',
    type: 'end',
    shortDescription: 'Magic Transit is now live! Your traffic is protected by Cloudflare.',
    dependencies: [],
    timeEstimate: null,
    position: { x: getXPosition(11), y: getYPosition('center') }
  }
];

// Define connections between steps
export const stepConnections = [
  { source: 'start', target: 'prerequisites', animated: false },
  { source: 'prerequisites', target: 'onboarding-ip-prefixes', animated: false },
  { source: 'onboarding-ip-prefixes', target: 'gre-ipsec-tunnel-setup', animated: false },
  { source: 'onboarding-ip-prefixes', target: 'network-interconnect-setup', animated: false },
  { source: 'gre-ipsec-tunnel-setup', target: 'static-routes-setup', animated: false },
  { source: 'gre-ipsec-tunnel-setup', target: 'bgp-setup', animated: false, sourceHandle: 'bottom', targetHandle: 'top' },
  { source: 'network-interconnect-setup', target: 'bgp-setup', animated: false, sourceHandle: 'right' },
  { source: 'network-interconnect-setup', target: 'static-routes-setup', animated: false, sourceHandle: 'top', targetHandle: 'bottom' },
  { source: 'static-routes-setup', target: 'preflight', animated: false, sourceHandle: 'right' },
  { source: 'bgp-setup', target: 'preflight', animated: false },
  { source: 'preflight', target: 'advertise-prefixes-always-on', animated: false },
  { source: 'preflight', target: 'advertise-prefixes-on-demand', animated: false },
  { source: 'advertise-prefixes-always-on', target: 'as-prepends-step', animated: false },
  { source: 'advertise-prefixes-on-demand', target: 'as-prepends-step', animated: false },
  { source: 'as-prepends-step', target: 'check-network-health', animated: false },
  { source: 'check-network-health', target: 'ddos-protection', animated: false },
  { source: 'ddos-protection', target: 'view-analytics', animated: false },
  { source: 'view-analytics', target: 'complete', animated: false }
];
