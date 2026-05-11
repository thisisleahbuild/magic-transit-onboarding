export const LAYOUT_CONFIG = {
  nodeWidth: 380,
  horizontalGap: 100,
  verticalGap: 150,
  startX: 50,
  centerY: 200,
};

// Helper function to calculate X position for a step in sequence
const getXPosition = (column) => {
  return LAYOUT_CONFIG.startX + (column * (LAYOUT_CONFIG.nodeWidth + LAYOUT_CONFIG.horizontalGap));
};

// Helper function to get Y position (center, above, or below)
const getYPosition = (position = 'center') => {
  if (position === 'above') return LAYOUT_CONFIG.centerY - LAYOUT_CONFIG.verticalGap;
  if (position === 'below') return LAYOUT_CONFIG.centerY + LAYOUT_CONFIG.verticalGap;
  if (position === 'below2') return LAYOUT_CONFIG.centerY + (LAYOUT_CONFIG.verticalGap * 3.5);
  if (position === 'below3') return LAYOUT_CONFIG.centerY + (LAYOUT_CONFIG.verticalGap * 4.5);
  if (position === 'below4') return LAYOUT_CONFIG.centerY + (LAYOUT_CONFIG.verticalGap * 5.5);
  if (position === 'below5') return LAYOUT_CONFIG.centerY + (LAYOUT_CONFIG.verticalGap * 6.5);
  if (position === 'below6') return LAYOUT_CONFIG.centerY + (LAYOUT_CONFIG.verticalGap * 7.6);
  return LAYOUT_CONFIG.centerY;
};

export const stepGroups = [
  {
    id: 'setup-method-decision',
    title: 'Setup Methods',
    description: 'Choose between automatic or manual',
    steps: ['automatic-setup-choice', 'manual-setup-choice']
  },
  {
    id: 'automatic-setup',
    title: 'Automatic Setup',
    description: 'Automatic configuration options',
    steps: ['connector-hardware-setup', 'connector-virtual-setup', 'magic-cloud-networking']
  },
  {
    id: 'manual-setup',
    title: 'Manual Setup',
    description: 'Manual configuration options',
    steps: ['manual-gre-ipsec-setup', 'network-interconnect-setup', 'cloudflare-tunnel-setup', 'warp-setup', 'network-partnerships']
  },
  {
    id: 'routing-configuration',
    title: 'Configure Routing',
    description: 'Set up traffic routing',
    steps: ['static-routes-setup', 'bgp-setup']
  }
];

export const onboardingSteps = [
  {
    id: 'start',
    title: 'Start',
    type: 'start',
    shortDescription: 'Begin your Magic WAN onboarding journey',
    position: { x: getXPosition(0), y: getYPosition('center') },
    dependencies: []
  },
  {
    id: 'automatic-setup-choice',
    title: 'Automatic Setup (Connector)',
    type: 'step',
    shortDescription: 'Use Magic WAN Connector for automatic setup - the easiest way to onboard.',
    position: { x: getXPosition(1), y: getYPosition('above') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/connector/',
    dependencies: [
      { id: 'purchase-connector-prereq', label: 'Purchase Magic WAN Connector', type: 'prerequisite' }
    ]
  },
  {
    id: 'manual-setup-choice',
    title: 'Manual Setup',
    type: 'step',
    shortDescription: 'Use third-party devices for manual configuration.',
    position: { x: getXPosition(1), y: getYPosition('below2') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/manually/',
    dependencies: [
      { id: 'router-compatibility', label: 'Use compatible tunnel endpoint routers', type: 'prerequisite' },
      { id: 'mss-setup', label: 'Set maximum segment size (MSS)', type: 'prerequisite' }
    ]
  },
  {
    id: 'connector-hardware-setup',
    title: 'Configure Hardware Connector',
    type: 'step',
    shortDescription: 'Set up Magic WAN Connector on Cloudflare-certified hardware device.',
    position: { x: getXPosition(2), y: getYPosition('above') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/connector/configure-hardware-connector/',
    dependencies: [
      { id: 'purchase-connector', label: 'Purchase Magic WAN Connector hardware', type: 'prerequisite' },
      { id: 'create-site-hardware', label: 'Create site in dashboard', type: 'configuration' },
      { id: 'activate-connector', label: 'Activate Connector device', type: 'configuration' },
      { id: 'connector-network-options', label: 'Configure network options', type: 'configuration' }
    ]
  },
  {
    id: 'connector-virtual-setup',
    title: 'Configure Virtual Connector',
    type: 'step',
    shortDescription: 'Deploy Virtual Magic WAN Connector on your own infrastructure.',
    position: { x: getXPosition(2), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/connector/configure-virtual-connector/',
    dependencies: [
      { id: 'create-site-virtual', label: 'Create site in dashboard', type: 'configuration' },
      { id: 'download-virtual-connector', label: 'Download Virtual Connector image', type: 'configuration' },
      { id: 'deploy-virtual-connector', label: 'Deploy on your infrastructure', type: 'configuration' },
      { id: 'virtual-connector-network-options', label: 'Configure network options', type: 'configuration' }
    ]
  },
  {
    id: 'magic-cloud-networking',
    title: 'Magic Cloud Networking',
    type: 'step',
    shortDescription: 'Automatically create VPN tunnels from your cloud networks to Magic WAN.',
    position: { x: getXPosition(2), y: getYPosition('below') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/magic-cloud-networking/',
    dependencies: [
      {
        type: 'group',
        title: 'Cloud Provider',
        items: [
          { id: 'aws-cloud-onramp', label: 'AWS', type: 'alternative' },
          { id: 'azure-cloud-onramp', label: 'Azure', type: 'alternative' },
          { id: 'gcp-cloud-onramp', label: 'GCP', type: 'alternative' }
        ]
      },
      { id: 'configure-cloud-onramp', label: 'Configure cloud on-ramp', type: 'configuration' }
    ]
  },
  {
    id: 'manual-gre-ipsec-setup',
    title: 'GRE and IPsec Tunnels [Shared]',
    type: 'step',
    shortDescription: 'Manually configure GRE or IPsec tunnels using third-party devices.',
    position: { x: getXPosition(2), y: getYPosition('below2') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-tunnel-endpoints/',
    shared: true,
    dependencies: [
      {
        type: 'group',
        title: 'Choose Tunnel Type',
        shared: true,
        items: [
          { id: 'gre-tunnels-manual', label: 'GRE Tunnels', type: 'alternative', shared: true },
          { id: 'ipsec-tunnels-manual', label: 'IPsec Tunnels', type: 'alternative', shared: true }
        ]
      },
      { id: 'tunnel-endpoints-manual', label: 'Configure tunnel endpoints', type: 'configuration', shared: true },
      { id: 'tunnel-health-checks', label: 'Set up health checks', type: 'configuration' }
    ]
  },
  {
    id: 'network-interconnect-setup',
    title: 'Network Interconnect (CNI) [Shared]',
    type: 'step',
    shortDescription: 'Connect your network infrastructure directly to Cloudflare using physical or virtual interconnects.',
    position: { x: getXPosition(2), y: getYPosition('below3') },
    docLink: 'https://developers.cloudflare.com/magic-wan/network-interconnect/',
    shared: true,
    dependencies: [
      {
        type: 'group',
        title: 'Connection Type',
        shared: true,
        items: [
          { id: 'direct-interconnect', label: 'Direct Interconnect', type: 'alternative', shared: true },
          { id: 'partner-interconnect', label: 'Partner Interconnect', type: 'alternative', shared: true },
          { id: 'cloud-interconnect', label: 'Cloud Interconnect', type: 'alternative', shared: true }
        ]
      }
    ]
  },
  {
    id: 'cloudflare-tunnel-setup',
    title: 'Cloudflare Tunnel',
    type: 'step',
    shortDescription: 'Use Cloudflare Tunnel for easy access between your networks and applications.',
    position: { x: getXPosition(2), y: getYPosition('below4') },
    docLink: 'https://developers.cloudflare.com/magic-wan/zero-trust/cloudflare-tunnel/',
    dependencies: [
      { id: 'create-cloudflare-tunnel', label: 'Create Cloudflare Tunnel', type: 'configuration' },
      { id: 'cloudflare-tunnel-routes', label: 'Configure tunnel routes', type: 'configuration' }
    ]
  },
  {
    id: 'warp-setup',
    title: 'WARP Connector',
    type: 'step',
    shortDescription: 'Protect corporate devices by securely and privately sending traffic from those devices to Cloudflare\'s network.',
    position: { x: getXPosition(2), y: getYPosition('below5') },
    docLink: 'https://developers.cloudflare.com/magic-wan/zero-trust/warp/',
    dependencies: [
      { id: 'deploy-warp-client', label: 'Deploy WARP client to devices', type: 'configuration' },
      { id: 'warp-device-policies', label: 'Configure device policies', type: 'configuration' }
    ]
  },
  {
    id: 'network-partnerships',
    title: 'Network On-ramp Partnerships',
    type: 'step',
    shortDescription: 'Refer to our third-party integration tutorials for guidance on configuring the most asked for third-party products.',
    fullDescription: 'Cloudflare provides comprehensive integration guides for popular third-party network devices and SD-WAN platforms. These tutorials include step-by-step configuration instructions for establishing Magic WAN connectivity with your existing infrastructure, covering devices from vendors like Cisco, Fortinet, Palo Alto Networks, Aruba, and more.',
    position: { x: getXPosition(2), y: getYPosition('below6') },
    docLink: 'https://developers.cloudflare.com/magic-wan/third-party/',
    dependencies: [
      { id: 'third-party-integrations', label: 'View third-party integration tutorials', type: 'configuration' }
    ]
  },
  {
    id: 'setup-sites',
    title: 'Set up Sites',
    type: 'step',
    shortDescription: 'Create sites to represent physical locations and combine all on-ramps available there.',
    position: { x: getXPosition(3), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/',
    dependencies: [
      { id: 'create-site', label: 'Create site in dashboard', type: 'configuration' },
      { id: 'add-onramps-to-site', label: 'Add on-ramps to site', type: 'configuration' },
      { id: 'set-site-coordinates', label: 'Set geographic coordinates', type: 'configuration' },
      { id: 'set-health-thresholds', label: 'Set health alert thresholds', type: 'configuration' }
    ]
  },
  {
    id: 'site-overview-network-map',
    title: 'Site Overview and Network Map',
    type: 'step',
    shortDescription: 'View your network topology and site health in the Network Overview dashboard.',
    fullDescription: 'The Network Overview dashboard provides a visual representation of your Magic WAN network topology, showing all sites, their geographic locations, tunnel connections, and real-time health status. Use this interactive map to quickly identify connectivity issues, monitor site performance, and understand your network architecture at a glance.',
    position: { x: getXPosition(4), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/#network-overview',
    dependencies: [
      { id: 'view-network-map', label: 'View network map', type: 'configuration' },
      { id: 'monitor-site-health', label: 'Monitor site health', type: 'configuration' }
    ]
  },
  {
    id: 'configure-tunnel-health',
    title: 'Configure Tunnel Health',
    type: 'step',
    shortDescription: 'Monitor and configure health checks for your tunnels.',
    position: { x: getXPosition(5), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/check-tunnel-health-dashboard/',
    dependencies: [
      { id: 'check-tunnel-health', label: 'Check tunnel health in dashboard', type: 'configuration' },
      { id: 'update-health-check-frequency', label: 'Update health check frequency', type: 'configuration' },
      { id: 'configure-health-check-settings', label: 'Configure health check settings', type: 'configuration' }
    ]
  },
  {
    id: 'static-routes-setup',
    title: 'Static Routes [Shared]',
    type: 'step',
    shortDescription: 'Configure static routes to direct traffic through Magic WAN.',
    position: { x: getXPosition(3), y: getYPosition('below2') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-static-routes/',
    shared: true,
    dependencies: [
      { id: 'define-static-routes', label: 'Define static routes', type: 'configuration', shared: true },
      { id: 'static-route-priorities', label: 'Set route priorities', type: 'configuration' }
    ]
  },
  {
    id: 'bgp-setup',
    title: 'BGP Configuration [Shared]',
    type: 'step',
    shortDescription: 'Set up BGP for dynamic routing with Cloudflare.',
    position: { x: getXPosition(3), y: getYPosition('below3') },
    docLink: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-bgp/',
    shared: true,
    dependencies: [
      { id: 'configure-bgp-session', label: 'Configure BGP session', type: 'configuration', shared: true },
      { id: 'bgp-preferences', label: 'Set BGP preferences', type: 'configuration' }
    ]
  },
  {
    id: 'traffic-steering',
    title: 'Traffic Steering',
    type: 'step',
    shortDescription: 'Configure how traffic is routed across your Magic WAN network.',
    position: { x: getXPosition(7), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/reference/traffic-steering/',
    dependencies: [
      { id: 'steering-policies', label: 'Set steering policies', type: 'configuration' },
      { id: 'failover-rules', label: 'Configure failover rules', type: 'configuration' }
    ]
  },
  {
    id: 'configure-load-balancing',
    title: 'Configure Load Balancing',
    type: 'step',
    shortDescription: 'Distribute traffic across endpoints to reduce strain and improve network performance.',
    position: { x: getXPosition(8), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/load-balancing/',
    dependencies: [
      { id: 'enable-load-balancing', label: 'Enable Load Balancing', type: 'configuration' },
      { id: 'configure-lb-pools', label: 'Configure load balancer pools', type: 'configuration' },
      { id: 'setup-health-monitors', label: 'Set up health monitors', type: 'configuration' }
    ]
  },
  {
    id: 'configure-magic-firewall',
    title: 'Configure Magic Firewall',
    type: 'step',
    shortDescription: 'Set up Magic Firewall to protect your network with advanced security policies.',
    position: { x: getXPosition(9), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-firewall/plans/',
    dependencies: [
      { id: 'create-firewall-rules', label: 'Create firewall rules', type: 'configuration' },
      { id: 'configure-packet-filters', label: 'Configure packet filters', type: 'configuration' },
      { id: 'setup-ids-policies', label: 'Set up IDS policies', type: 'configuration' }
    ]
  },
  {
    id: 'test-connectivity',
    title: 'Test Connectivity',
    type: 'step',
    shortDescription: 'Verify that your Magic WAN setup is working correctly.',
    position: { x: getXPosition(10), y: getYPosition('center') },
    timeEstimate: '30-60 min',
    dependencies: [
      { id: 'connectivity-tests', label: 'Run connectivity tests', type: 'configuration' },
      { id: 'verify-tunnel-health', label: 'Verify tunnel health', type: 'configuration' },
      { id: 'test-traffic-flow', label: 'Test traffic flow', type: 'configuration' }
    ]
  },
  {
    id: 'view-analytics',
    title: 'View Analytics [Shared]',
    type: 'step',
    shortDescription: 'Monitor site performance and troubleshoot issues using Magic WAN analytics.',
    position: { x: getXPosition(11), y: getYPosition('center') },
    docLink: 'https://developers.cloudflare.com/magic-wan/analytics/',
    shared: true,
    dependencies: [
      { id: 'view-network-overview', label: 'View network overview', type: 'configuration' },
      { id: 'check-network-analytics', label: 'Check network analytics', type: 'configuration', shared: true },
      { id: 'run-traceroutes', label: 'Run traceroutes', type: 'configuration', shared: true },
      { id: 'review-packet-captures', label: 'Review packet captures', type: 'configuration', shared: true }
    ]
  },
  {
    id: 'monitor-optimize',
    title: 'Monitor and Optimize',
    type: 'step',
    shortDescription: 'Continuously monitor network performance and optimize your Magic WAN configuration.',
    position: { x: getXPosition(12), y: getYPosition('center') },
    dependencies: [
      { id: 'configure-alerts', label: 'Configure alerts', type: 'configuration' },
      { id: 'review-performance-metrics', label: 'Review performance metrics', type: 'configuration' },
      { id: 'optimize-configurations', label: 'Optimize configurations', type: 'configuration' }
    ]
  },
  {
    id: 'complete',
    title: 'Complete [Shared]',
    type: 'end',
    shortDescription: 'Magic WAN is now live! Your network is connected through Cloudflare.',
    position: { x: getXPosition(13), y: getYPosition('center') },
    shared: true,
    dependencies: []
  }
];

export const stepConnections = [
  { source: 'start', target: 'automatic-setup-choice', animated: false },
  { source: 'start', target: 'manual-setup-choice', animated: false },
  { source: 'automatic-setup-choice', target: 'connector-hardware-setup', animated: false },
  { source: 'automatic-setup-choice', target: 'connector-virtual-setup', animated: false },
  { source: 'automatic-setup-choice', target: 'magic-cloud-networking', animated: false },
  { source: 'manual-setup-choice', target: 'manual-gre-ipsec-setup', animated: false },
  { source: 'manual-setup-choice', target: 'network-interconnect-setup', animated: false },
  { source: 'manual-setup-choice', target: 'cloudflare-tunnel-setup', animated: false },
  { source: 'manual-setup-choice', target: 'warp-setup', animated: false },
  { source: 'manual-setup-choice', target: 'network-partnerships', animated: false },
  { source: 'connector-hardware-setup', target: 'setup-sites', animated: false },
  { source: 'connector-virtual-setup', target: 'setup-sites', animated: false },
  { source: 'manual-gre-ipsec-setup', target: 'setup-sites', animated: false },
  { source: 'manual-gre-ipsec-setup', target: 'static-routes-setup', animated: false },
  { source: 'manual-gre-ipsec-setup', target: 'bgp-setup', animated: false },
  { source: 'network-interconnect-setup', target: 'setup-sites', animated: false },
  { source: 'network-interconnect-setup', target: 'bgp-setup', animated: false },
  { source: 'cloudflare-tunnel-setup', target: 'static-routes-setup', animated: false },
  { source: 'network-partnerships', target: 'static-routes-setup', animated: false },
  { source: 'setup-sites', target: 'site-overview-network-map', animated: false },
  { source: 'static-routes-setup', target: 'configure-load-balancing', animated: false },
  { source: 'bgp-setup', target: 'configure-load-balancing', animated: false },
  { source: 'configure-load-balancing', target: 'configure-magic-firewall', animated: false },
  { source: 'configure-magic-firewall', target: 'test-connectivity', animated: false },
  { source: 'test-connectivity', target: 'view-analytics', animated: false },
  { source: 'view-analytics', target: 'monitor-optimize', animated: false },
  { source: 'monitor-optimize', target: 'complete', animated: false }
];
