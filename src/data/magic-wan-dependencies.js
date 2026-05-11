export const magicWanDependencies = {
  'purchase-connector-prereq': {
    id: 'purchase-connector-prereq',
    title: 'Purchase Magic WAN Connector',
    accessMethod: 'contact',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/',
      content: `Contact your Cloudflare account team to purchase Magic WAN Connector. Available in both hardware and virtual versions.

Magic WAN Connector is the easiest way to onboard your network to Cloudflare. It provides automatic configuration and management, eliminating the need for manual tunnel setup.

**Hardware Connector**: Cloudflare-certified physical device shipped to your location
**Virtual Connector**: Software image you deploy on your own infrastructure (VMware, Hyper-V, KVM)`,
      lastUpdated: '2026-02-03'
    }
  },
  'router-compatibility': {
    id: 'router-compatibility',
    title: 'Use compatible tunnel endpoint routers',
    accessMethod: 'documentation',
    dashboardUrl: 'https://developers.cloudflare.com/magic-wan/configuration/manually/third-party/',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/third-party/',
      content: `Ensure your router supports GRE or IPsec tunnels with the required configuration parameters for Magic WAN.

Your router must support:
• GRE or IPsec tunnel encapsulation
• BGP routing protocol (optional but recommended)
• Ability to configure tunnel endpoints
• MSS clamping to prevent fragmentation

Cloudflare provides configuration guides for popular router vendors including Cisco, Juniper, and others.`,
      lastUpdated: '2026-02-03'
    }
  },
  'mss-setup': {
    id: 'mss-setup',
    title: 'Set maximum segment size (MSS)',
    accessMethod: 'documentation',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/prerequisites/#set-maximum-segment-size',
      content: `Configure Maximum Segment Size (MSS) clamping on your router to prevent packet fragmentation in tunnels.

The MSS value should be set to 1436 bytes for GRE tunnels and 1360 bytes for IPsec tunnels to account for tunnel overhead.

Without proper MSS clamping, packets may be fragmented, leading to performance issues and potential packet loss.`,
      lastUpdated: '2026-02-03'
    }
  },
  'purchase-connector': {
    id: 'purchase-connector',
    title: 'Purchase Magic WAN Connector hardware',
    accessMethod: 'contact',
    definition: {
      content: `Contact your Cloudflare account team to purchase Magic WAN Connector hardware devices.`,
      lastUpdated: '2026-02-03'
    }
  },
  'create-site-hardware': {
    id: 'create-site-hardware',
    title: 'Create site in dashboard',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      content: `Create a site in the Cloudflare dashboard to represent your physical location.`,
      lastUpdated: '2026-02-03'
    }
  },
  'activate-connector': {
    id: 'activate-connector',
    title: 'Activate Connector device',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/connector',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/configure-hardware-connector/',
      content: `Activate your Magic WAN Connector device by connecting it to your network and completing the activation process in the dashboard.`,
      lastUpdated: '2026-02-03'
    }
  },
  'connector-network-options': {
    id: 'connector-network-options',
    title: 'Configure network options',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/connector',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/network-options/',
      content: `Configure network settings for your Magic WAN Connector including LAN, WAN, and routing options.`,
      lastUpdated: '2026-02-03'
    }
  },
  'create-site-virtual': {
    id: 'create-site-virtual',
    title: 'Create site in dashboard',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      content: `Create a site in the Cloudflare dashboard for your Virtual Connector deployment.`,
      lastUpdated: '2026-02-03'
    }
  },
  'download-virtual-connector': {
    id: 'download-virtual-connector',
    title: 'Download Virtual Connector image',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/connector',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/configure-virtual-connector/',
      content: `Download the Virtual Magic WAN Connector image from the Cloudflare dashboard.`,
      lastUpdated: '2026-02-03'
    }
  },
  'deploy-virtual-connector': {
    id: 'deploy-virtual-connector',
    title: 'Deploy on your infrastructure',
    accessMethod: 'documentation',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/configure-virtual-connector/',
      content: `Deploy the Virtual Connector on your own infrastructure (VMware, Hyper-V, KVM, etc.).`,
      lastUpdated: '2026-02-03'
    }
  },
  'virtual-connector-network-options': {
    id: 'virtual-connector-network-options',
    title: 'Configure network options',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/connector',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/connector/network-options/',
      content: `Configure network settings for your Virtual Connector.`,
      lastUpdated: '2026-02-03'
    }
  },
  'aws-cloud-onramp': {
    id: 'aws-cloud-onramp',
    title: 'AWS',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/cloud-on-ramps',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/magic-cloud-networking/',
      content: `Connect your AWS VPCs to Magic WAN using Magic Cloud Networking.`,
      lastUpdated: '2026-02-03'
    }
  },
  'azure-cloud-onramp': {
    id: 'azure-cloud-onramp',
    title: 'Azure',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/cloud-on-ramps',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/magic-cloud-networking/',
      content: `Connect your Azure VNets to Magic WAN using Magic Cloud Networking.`,
      lastUpdated: '2026-02-03'
    }
  },
  'gcp-cloud-onramp': {
    id: 'gcp-cloud-onramp',
    title: 'GCP',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/cloud-on-ramps',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/magic-cloud-networking/',
      content: `Connect your GCP VPCs to Magic WAN using Magic Cloud Networking.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-cloud-onramp': {
    id: 'configure-cloud-onramp',
    title: 'Configure cloud on-ramp',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/cloud-on-ramps',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/magic-cloud-networking/',
      content: `Configure the cloud on-ramp connection between your cloud provider and Magic WAN.`,
      lastUpdated: '2026-02-03'
    }
  },
  'gre-tunnels-manual': {
    id: 'gre-tunnels-manual',
    title: 'GRE Tunnels',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-tunnel-endpoints/',
      content: `Generic Routing Encapsulation (GRE) tunnels for connecting your network to Magic WAN.`,
      lastUpdated: '2026-02-03'
    }
  },
  'ipsec-tunnels-manual': {
    id: 'ipsec-tunnels-manual',
    title: 'IPsec Tunnels',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-tunnel-endpoints/',
      content: `IPsec tunnels provide encrypted connections between your network and Magic WAN. Supports IKEv2.`,
      lastUpdated: '2026-02-03'
    }
  },
  'tunnel-endpoints-manual': {
    id: 'tunnel-endpoints-manual',
    title: 'Configure tunnel endpoints',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-tunnel-endpoints/',
      content: `Configure the tunnel endpoints on both your router and Cloudflare's network.`,
      lastUpdated: '2026-02-03'
    }
  },
  'tunnel-health-checks': {
    id: 'tunnel-health-checks',
    title: 'Set up health checks',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/check-tunnel-health-dashboard/',
      content: `Configure health checks to monitor tunnel connectivity and performance.`,
      lastUpdated: '2026-02-03'
    }
  },
  'direct-interconnect': {
    id: 'direct-interconnect',
    title: 'Direct Interconnect',
    accessMethod: 'contact',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/network-interconnect/',
      content: `Direct physical connection to Cloudflare's network infrastructure.`,
      lastUpdated: '2026-02-03'
    }
  },
  'partner-interconnect': {
    id: 'partner-interconnect',
    title: 'Partner Interconnect',
    accessMethod: 'contact',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/network-interconnect/',
      content: `Connect through a Cloudflare Network Interconnect partner.`,
      lastUpdated: '2026-02-03'
    }
  },
  'cloud-interconnect': {
    id: 'cloud-interconnect',
    title: 'Cloud Interconnect',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/network-interconnect',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/network-interconnect/',
      content: `Connect from cloud providers (AWS, Azure, GCP) using their native interconnect services.`,
      lastUpdated: '2026-02-03'
    }
  },
  'create-cloudflare-tunnel': {
    id: 'create-cloudflare-tunnel',
    title: 'Create Cloudflare Tunnel',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/zero-trust/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/zero-trust/cloudflare-tunnel/',
      content: `Create a Cloudflare Tunnel to connect your private networks and applications.`,
      lastUpdated: '2026-02-03'
    }
  },
  'cloudflare-tunnel-routes': {
    id: 'cloudflare-tunnel-routes',
    title: 'Configure tunnel routes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/zero-trust/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/zero-trust/cloudflare-tunnel/',
      content: `Configure routes for your Cloudflare Tunnel to direct traffic appropriately.`,
      lastUpdated: '2026-02-03'
    }
  },
  'deploy-warp-client': {
    id: 'deploy-warp-client',
    title: 'Deploy WARP client to devices',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/zero-trust/devices',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/zero-trust/warp/',
      content: `Deploy the WARP client to corporate devices for secure connectivity.`,
      lastUpdated: '2026-02-03'
    }
  },
  'warp-device-policies': {
    id: 'warp-device-policies',
    title: 'Configure device policies',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/zero-trust/settings/devices',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/zero-trust/warp/',
      content: `Configure device posture policies and settings for WARP clients.`,
      lastUpdated: '2026-02-03'
    }
  },
  'create-site': {
    id: 'create-site',
    title: 'Create site in dashboard',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/',
      content: `Create a site to represent a physical location and group on-ramps.`,
      lastUpdated: '2026-02-03'
    }
  },
  'add-onramps-to-site': {
    id: 'add-onramps-to-site',
    title: 'Add on-ramps to site',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/',
      content: `Add your configured on-ramps (tunnels, CNI, Connector) to the site.`,
      lastUpdated: '2026-02-03'
    }
  },
  'set-site-coordinates': {
    id: 'set-site-coordinates',
    title: 'Set geographic coordinates',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/',
      content: `Set the geographic coordinates for your site for visualization and routing optimization.`,
      lastUpdated: '2026-02-03'
    }
  },
  'set-health-thresholds': {
    id: 'set-health-thresholds',
    title: 'Set health alert thresholds',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/sites',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/sites/',
      content: `Configure health alert thresholds to be notified of site issues.`,
      lastUpdated: '2026-02-03'
    }
  },
  'check-tunnel-health': {
    id: 'check-tunnel-health',
    title: 'Check tunnel health in dashboard',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/check-tunnel-health-dashboard/',
      content: `Monitor the health status of your tunnels in the Cloudflare dashboard.`,
      lastUpdated: '2026-02-03'
    }
  },
  'update-health-check-frequency': {
    id: 'update-health-check-frequency',
    title: 'Update health check frequency',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/update-tunnel-health-checks-frequency/',
      content: `Adjust how frequently Cloudflare sends health checks to your tunnel endpoints.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-health-check-settings': {
    id: 'configure-health-check-settings',
    title: 'Configure health check settings',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/common-settings/update-tunnel-health-checks-frequency/',
      content: `Configure advanced health check settings including rate, timeout, and target.`,
      lastUpdated: '2026-02-03'
    }
  },
  'define-static-routes': {
    id: 'define-static-routes',
    title: 'Define static routes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/routes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-static-routes/',
      content: `Define static routes to direct traffic through specific tunnels or paths.`,
      lastUpdated: '2026-02-03'
    }
  },
  'static-route-priorities': {
    id: 'static-route-priorities',
    title: 'Set route priorities',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/routes',
    definition: {
      content: `Set priority values for static routes to control traffic flow and failover behavior.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-bgp-session': {
    id: 'configure-bgp-session',
    title: 'Configure BGP session',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/bgp',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/configuration/manually/how-to/configure-bgp/',
      content: `Configure BGP peering sessions with Cloudflare for dynamic routing.`,
      lastUpdated: '2026-02-03'
    }
  },
  'bgp-preferences': {
    id: 'bgp-preferences',
    title: 'Set BGP preferences',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/bgp',
    definition: {
      content: `Configure BGP preferences including AS path prepending and communities.`,
      lastUpdated: '2026-02-03'
    }
  },
  'steering-policies': {
    id: 'steering-policies',
    title: 'Set steering policies',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/traffic-steering',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/reference/traffic-steering/',
      content: `Configure traffic steering policies to control how traffic flows across your Magic WAN network.`,
      lastUpdated: '2026-02-03'
    }
  },
  'failover-rules': {
    id: 'failover-rules',
    title: 'Configure failover rules',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/traffic-steering',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/reference/traffic-steering/',
      content: `Set up failover rules to ensure traffic continuity when primary paths fail.`,
      lastUpdated: '2026-02-03'
    }
  },
  'enable-load-balancing': {
    id: 'enable-load-balancing',
    title: 'Enable Load Balancing',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/traffic/load-balancing',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/load-balancing/',
      content: `Enable Cloudflare Load Balancing for your Magic WAN deployment.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-lb-pools': {
    id: 'configure-lb-pools',
    title: 'Configure load balancer pools',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/traffic/load-balancing/pools',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/load-balancing/',
      content: `Create and configure load balancer pools with your Magic WAN endpoints.`,
      lastUpdated: '2026-02-03'
    }
  },
  'setup-health-monitors': {
    id: 'setup-health-monitors',
    title: 'Set up health monitors',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/traffic/load-balancing/monitors',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/load-balancing/',
      content: `Configure health monitors to track the availability of your load balancer endpoints.`,
      lastUpdated: '2026-02-03'
    }
  },
  'create-firewall-rules': {
    id: 'create-firewall-rules',
    title: 'Create firewall rules',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-firewall',
    definition: {
      source: 'https://developers.cloudflare.com/magic-firewall/',
      content: `Create Magic Firewall rules to filter and protect your network traffic.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-packet-filters': {
    id: 'configure-packet-filters',
    title: 'Configure packet filters',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-firewall',
    definition: {
      source: 'https://developers.cloudflare.com/magic-firewall/',
      content: `Configure packet-level filters for advanced traffic control.`,
      lastUpdated: '2026-02-03'
    }
  },
  'setup-ids-policies': {
    id: 'setup-ids-policies',
    title: 'Set up IDS policies',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-firewall',
    definition: {
      source: 'https://developers.cloudflare.com/magic-firewall/plans/',
      content: `Configure Intrusion Detection System (IDS) policies for advanced threat protection.`,
      lastUpdated: '2026-02-03'
    }
  },
  'connectivity-tests': {
    id: 'connectivity-tests',
    title: 'Run connectivity tests',
    accessMethod: 'documentation',
    definition: {
      content: `Run end-to-end connectivity tests to verify your Magic WAN setup is working correctly.`,
      lastUpdated: '2026-02-03'
    }
  },
  'verify-tunnel-health': {
    id: 'verify-tunnel-health',
    title: 'Verify tunnel health',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/tunnels',
    definition: {
      content: `Verify that all tunnels are healthy and passing traffic correctly.`,
      lastUpdated: '2026-02-03'
    }
  },
  'test-traffic-flow': {
    id: 'test-traffic-flow',
    title: 'Test traffic flow',
    accessMethod: 'documentation',
    definition: {
      content: `Test that traffic is flowing correctly through your Magic WAN network.`,
      lastUpdated: '2026-02-03'
    }
  },
  'view-network-overview': {
    id: 'view-network-overview',
    title: 'View network overview',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/analytics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/analytics/',
      content: `View a comprehensive overview of your Magic WAN network status and performance.`,
      lastUpdated: '2026-02-03'
    }
  },
  'check-network-analytics': {
    id: 'check-network-analytics',
    title: 'Check network analytics',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/analytics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/analytics/',
      content: `Review detailed network analytics including traffic patterns, performance metrics, and anomalies.`,
      lastUpdated: '2026-02-03'
    }
  },
  'run-traceroutes': {
    id: 'run-traceroutes',
    title: 'Run traceroutes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/analytics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/analytics/',
      content: `Run traceroutes to diagnose network path and latency issues.`,
      lastUpdated: '2026-02-03'
    }
  },
  'review-packet-captures': {
    id: 'review-packet-captures',
    title: 'Review packet captures',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/analytics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-wan/analytics/',
      content: `Review packet captures to troubleshoot connectivity and performance issues.`,
      lastUpdated: '2026-02-03'
    }
  },
  'configure-alerts': {
    id: 'configure-alerts',
    title: 'Configure alerts',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/notifications',
    definition: {
      content: `Set up alerts to be notified of network issues and anomalies.`,
      lastUpdated: '2026-02-03'
    }
  },
  'review-performance-metrics': {
    id: 'review-performance-metrics',
    title: 'Review performance metrics',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan/analytics',
    definition: {
      content: `Review performance metrics to identify optimization opportunities.`,
      lastUpdated: '2026-02-03'
    }
  },
  'optimize-configurations': {
    id: 'optimize-configurations',
    title: 'Optimize configurations',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-wan',
    definition: {
      content: `Optimize your Magic WAN configuration based on performance data and best practices.`,
      lastUpdated: '2026-02-03'
    }
  }
};
