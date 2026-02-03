export const dependencyDefinitions = {
  'ip-prefix': {
    id: 'ip-prefix',
    title: '/24 IP Prefix',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/ip-addresses/address-space/ip-prefixes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/get-started/#ips',
      content: `To use Magic Transit, you need to own a publicly routable IP address block with a minimum size of /24.

A /24 prefix means you have 256 IP addresses (example: 203.0.113.0/24 gives you 203.0.113.0 through 203.0.113.255).

This is the minimum size required for BGP routing on the Internet. Smaller blocks cannot be announced globally.`,
      lastUpdated: '2025-05-09'
    },
    subSteps: [
      {
        order: 1,
        title: 'Verify ownership of IP prefix',
        description: 'Confirm you own or have authorization to use a /24 or larger IP block',
        links: []
      },
      {
        order: 2,
        title: 'Check prefix is publicly routable',
        description: 'Ensure your prefix is registered with a Regional Internet Registry (RIR)',
        links: []
      },
      {
        order: 3,
        title: 'Prepare prefix documentation',
        description: 'Gather documentation proving ownership for the LOA process',
        links: ['https://developers.cloudflare.com/byoip/concepts/loa/']
      }
    ],

  },

  'cloudflare-leased-ips': {
    id: 'cloudflare-leased-ips',
    title: 'Cloudflare-Leased IPs',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/ip-addresses/address-space/leased-ips',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/cloudflare-ips/#check-your-cloudflare-ips',
      content: `If you do not own a /24 address block, you can use Magic Transit with Cloudflare-owned IP addresses.

This option is helpful if you:
• Don't meet the /24 prefix length requirements
• Want to protect a smaller network
• Need to get started quickly without IP ownership paperwork

Cloudflare provides the IPs and handles all routing announcements. When using Cloudflare-leased IPs, Cloudflare automatically enables Magic Transit Egress, which routes your egress traffic to Cloudflare instead of the Internet. Set up policy-based routing on your end to ensure return traffic routes properly.`,
      lastUpdated: '2025-05-09'
    },
    subSteps: [
      {
        title: 'Contact your account manager',
        description: 'You can find your leased Anycast IPs for Magic Transit on the dashboard under Address space > Leased IPs.',
        links: []
      }
    ]
  },

  'static-routes': {
    id: 'static-routes',
    title: 'Static Routes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/routes/route-config',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/configure-routes/#create-a-static-route',
      content: `Magic Networking uses a routing table to steer your traffic from Cloudflare's global network to your connected networks via next-hop. You can add entries to the Magic routing table through static route configuration or routes learned from BGP peering.
`,
      lastUpdated: '2025-12-11'
    },
    subSteps: [
      {
        order: 1,
        title: 'Navigate to Magic Transit Routes',
        description: 'Go to Magic Transit > Routes in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-transit/routes']
      },
      {
        order: 2,
        title: 'Create a static route',
        description: 'Select Create to add a new static route',
        links: []
      },
      {
        order: 3,
        title: 'Enter prefix',
        description: 'Enter the IP prefix you want to route (e.g., 203.0.113.0/24)',
        links: []
      },
      {
        order: 4,
        title: 'Select tunnel',
        description: 'Choose the tunnel through which traffic for this prefix should flow',
        links: []
      },
      {
        order: 5,
        title: 'Set priority',
        description: 'Assign a priority value (lower numbers = higher priority for failover)',
        links: []
      },
      {
        order: 6,
        title: 'Set weight (optional)',
        description: 'Configure weight for load balancing across multiple tunnels with the same priority',
        links: []
      },
      {
        order: 7,
        title: 'Save route',
        description: 'Save the static route configuration',
        links: []
      }
    ]
  },

  'validation-list': {
    id: 'validation-list',
    title: 'Pre-flight Validation Checklist',
    accessMethod: '',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/get-started/#run-pre-flight-checks',
      content: `After setting up your tunnels and routes, Cloudflare validates several critical configurations before going live.

**What Cloudflare Validates:**
- Tunnel connectivity
- Tunnel and endpoint health checks
- Letter of Agency (LOA)
- Internet Routing Registry (IRR)
- Maximum segment size (MSS) configurations

**Configuration Rollout:**
Cloudflare applies configurations to the global network, which takes around one day to roll out.

**Important:**
⚠️ You must put the appropriate MSS clamps in place before routing changes are made. Failure to apply an MSS clamp can result in dropped packets and hard-to-debug connectivity issues.
`,
      lastUpdated: '2026-02-02'
    }
  },

  'addressing-api-control': {
    id: 'addressing-api-control',
    title: 'Dashboard or API only',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/routes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/#advertise-or-withdraw-a-bgp-prefix',
      content: `Manually control prefix advertisements through the Cloudflare dashboard or API.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Routes page',
        description: 'Navigate to Magic Networks > Routes in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-networks/routes']
      },
      {
        order: 2,
        title: 'Select prefix to modify',
        description: 'From the IP prefixes tab, select the prefix you want to modify > Edit',
        links: []
      },
      {
        order: 3,
        title: 'Change advertisement status',
        description: 'From the Status drop-down menu, select Advertised or Withdrawn',
        links: []
      },
      {
        order: 4,
        title: 'Edit description (optional)',
        description: 'Optionally edit the description for your prefix',
        links: []
      },
      {
        order: 5,
        title: 'Save changes',
        description: 'Select Edit IP Prefix to save your changes',
        links: []
      },
      {
        order: 6,
        title: 'Wait for propagation',
        description: 'Advertisement takes 2-7 minutes to enable, withdrawal takes approximately 15 minutes',
        links: []
      }
    ]
  },

  'bgp-route-reflectors': {
    id: 'bgp-route-reflectors',
    title: 'Route Reflectors (BGP)',
    accessMethod: 'contact',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/#bgp-control-with-cloudflare-route-reflectors',
      content: `A route reflector is a BGP router that redistributes routes to other routers, and in Cloudflare Magic Transit, customers peer with Cloudflare's route reflectors via BGP to dynamically control whether their prefix is advertised or withdrawn globally.

**Analogy:**
Without Route Reflector:
  └─ Everyone must talk to everyone (full mesh)
  └─ 100 routers = 4,950 BGP sessions!

With Route Reflector:
  └─ Everyone talks to the central hub (route reflector)
  └─ 100 routers = 100 BGP sessions
  └─ Route reflector redistributes routes to everyone

**How it works:**

Step 1: Create static route for your Magic Transit prefix
This ensures the prefix exists in routing table.

Step 2: Define prefix list (what to advertise to Cloudflare)

Step 3: Create outbound route map

Step 4: Create inbound route map

Step 5: BGP Configuration.`,


      lastUpdated: '2026-02-02'
    }
  },

  'magic-network-monitoring': {
    id: 'magic-network-monitoring',
    title: 'Magic Network Monitoring',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/networking-insights/analytics/network-analytics/flow-analytics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/magic-network-monitoring/',
      content: `With Magic Transit On Demand, use Magic Network Monitoring to analyze your network traffic and detect DDoS attacks while Magic Transit is disabled. If an attack is detected, you can automatically or manually enable Magic Transit to mitigate attacks.

**What is Magic Network Monitoring?**
Create Magic Network Monitoring rules which monitor specific IP prefixes for DDoS attacks. When a DDoS attack is detected, Cloudflare notifies you by email, webhook, or PagerDuty with information about the attack. Then, you can automatically activate IP advertisement and enable Magic Transit to protect the targeted IP prefixes.

**Auto-Advertisement Feature:**
Enable auto-advertisement for individual Magic Network Monitoring rules through the dashboard or API. This automatically activates IP advertisement when attacks are detected.

**How It Works:**
1. Magic Network Monitoring analyzes your network traffic while Magic Transit is disabled
2. When a DDoS attack is detected on monitored IP prefixes, Cloudflare sends notifications
3. IP auto-advertisement activates, enabling Magic Transit for the targeted prefixes
4. Traffic flows through Cloudflare via IPsec or GRE tunnels
5. Cloudflare blocks malicious DDoS traffic, and your origin servers receive only clean traffic

**Setup Requirements:**
- Activate IP auto-advertisement through the dashboard or API
- Create Magic Network Monitoring rules with auto-advertisement enabled

**Use Cases:**
- On-demand DDoS protection: Activate Magic Transit only when attacks are detected
- Cost optimization: Use Cloudflare protection selectively based on actual threats
- Automatic response: No manual intervention needed when attacks occur`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Activate IP auto-advertisement',
        description: 'Enable IP auto-advertisement through the dashboard or API to use Magic Network Monitoring rules',
        links: ['https://developers.cloudflare.com/byoip/concepts/dynamic-advertisement/best-practices/', 'https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/advertisement_status/methods/edit/']
      },
      {
        order: 2,
        title: 'Create monitoring rules',
        description: 'Create Magic Network Monitoring rules with auto-advertisement for specific IP prefixes',
        links: ['https://developers.cloudflare.com/magic-network-monitoring/rules/']
      },
      {
        order: 3,
        title: 'Configure notification channels',
        description: 'Set up email, webhook, or PagerDuty notifications for attack detection alerts',
        links: []
      },
      {
        order: 4,
        title: 'Test auto-advertisement',
        description: 'Verify that IP advertisement activates correctly when thresholds are met',
        links: []
      },
      {
        order: 5,
        title: 'Monitor rule performance',
        description: 'Review Magic Network Monitoring analytics to ensure rules are working as expected',
        links: []
      }
    ]
  },

  'bgp-routing-table-control': {
    id: 'bgp-routing-table-control',
    title: 'Automatic BGP Control',
    accessMethod: 'api',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/#bgp-control-to-magic-routing-table',
      content: `Automatically control prefix advertisements based on BGP routes learned through CNI with Dataplane v2, or GRE and IPsec tunnels (beta).

**How It Works:**
This method allows you to control Cloudflare's global prefix advertisements by managing the routes in your Magic Transit routing table through BGP peering. When you advertise or withdraw routes via BGP to Cloudflare, the system automatically adjusts global prefix advertisements accordingly.

**Supported Connections:**
- CNI with Dataplane v2
- GRE tunnels (beta)
- IPsec tunnels (beta)

**Automatic Advertisement Logic:**
- When you advertise a BGP route to Cloudflare's Magic routing table, Cloudflare automatically advertises the corresponding prefix globally
- When you withdraw a BGP route from the Magic routing table, Cloudflare automatically withdraws the prefix globally

**Benefits:**
- Seamless integration with your existing BGP infrastructure
- No need for separate API calls or dashboard changes
- Direct control through your routing protocols
- Automatic synchronization between your routes and Cloudflare's advertisements

**Configuration:**
Refer to "BGP control to Magic routing table" documentation for detailed setup instructions.

**Important:**
⚠️ You should only use one control method per prefix at any given time. Mixing multiple control planes can lead to conflicting advertisement states, causing unpredictable routing behavior.`,
      lastUpdated: '2026-02-02'
    }
  },

  'as-prepends': {
    id: 'as-prepends',
    title: 'Set AS Prepends on a BGP Prefix',
    accessMethod: 'api',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/#use-the-api-to-set-as-prepends-on-a-bgp-prefix',
      content: `Use the Addressing API to control the number of times Cloudflare prepends its Autonomous System Number (ASN 13335) to a prefix. You can prepend AS13335 up to three times in the AS_PATH of BGP updates for your prefixes.

**What is AS Prepending?**
Artificially repeating your AS number in the AS path to make it look longer. Routes without prepending look "shorter" and are preferred.
Problem: You want to reduce traffic to a specific Cloudflare data center (maybe it's congested or under maintenance).
Solution: Apply AS prepending to that location only.
**How It Works:**
The "asn_prepend_count" parameter accepts values from 0 to 3:
- 0: Default priority (no prepending)
- 1-3: Higher values make the route less preferred

**Important Warnings:**
⚠️ This is a best-effort feature. Cloudflare cannot guarantee that peers will honor AS prepends on Cloudflare's transit and peering connections.

⚠️ Cloudflare's internal network enforces local preference for traffic delivery to Magic Transit, even if a more specific or shorter path route is available on the public Internet. Withdraw the prefix from Cloudflare to avoid delivery of Cloudflare-sourced traffic over Magic Transit.

**Other**
- Anycast: Multiple locations announce the same IP prefix simultaneously.
- AS Path: The sequence of Autonomous Systems a route traverses.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Prepare API credentials',
        description: 'Ensure you have API token with required permissions: Magic Transit Write, IP Prefixes Write, and BGP On Demand Write',
        links: ['https://developers.cloudflare.com/fundamentals/api/reference/permissions/']
      },
      {
        order: 2,
        title: 'Get your prefix IDs',
        description: 'Retrieve your ACCOUNT_ID, PREFIX_ID, and BGP_PREFIX_ID',
        links: []
      },
      {
        order: 3,
        title: 'Set AS prepend count via API',
        description: 'Use PATCH request with "asn_prepend_count" parameter (0-3) to set the prepend count',
        links: ['https://developers.cloudflare.com/api/resources/addressing/subresources/prefixes/subresources/bgp_prefixes/methods/edit/']
      },
      {
        order: 4,
        title: 'Verify BGP updates',
        description: 'Check that Cloudflare is advertising your prefix with the specified prepend count',
        links: []
      },
      {
        order: 5,
        title: 'Monitor traffic shift',
        description: 'Monitor traffic patterns to verify traffic is shifting as expected based on the prepend configuration',
        links: []
      },
      {
        order: 6,
        title: 'Adjust as needed',
        description: 'Modify prepend count (0-3) to fine-tune traffic distribution between providers',
        links: []
      }
    ]
  },

  'endpoint-health': {
    id: 'endpoint-health',
    title: 'Endpoint Health Checks (Beta)',
    accessMethod: 'api',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/network-health/run-endpoint-health-checks/',
      content: `Magic Transit uses endpoint health checks to determine the overall health of your inter-network connections. Probes originate from Cloudflare infrastructure, outside customer network namespaces, and target IP addresses deep within your network, beyond the tunnel-terminating border router.

**What are Endpoint Health Checks?**
These "long distance" probes are purely diagnostic and help you monitor the health of IP addresses deep within your network, not just at the tunnel endpoints.

**Guidelines for Choosing Endpoint IPs:**
- Provide one IP address for each of the prefixes Cloudflare advertises
- Redundant IPs routed through the same ISP and infrastructure are not necessary but are useful when troubleshooting
- When configuring an endpoint health check for an IP prefix, select an IP address within the range of that IP prefix

**Configuration:**
Endpoint health checks can only be configured through the Cloudflare API (currently in beta). They are not available in the dashboard.

**Monitoring:**
Cloudflare pings health check IPs from within the published Cloudflare IP range. You can also use GraphQL to query endpoints within your network to check reachability and set alerts.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Identify endpoint IPs to monitor',
        description: 'Choose one IP address for each prefix Cloudflare advertises, selecting IPs within the range of each prefix',
        links: []
      },
      {
        order: 2,
        title: 'Get API credentials',
        description: 'Obtain your account ID and API token for configuration',
        links: ['https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/']
      },
      {
        order: 3,
        title: 'Create endpoint health check via API',
        description: 'Use POST request to create health check with check_type (icmp) and endpoint IP',
        links: ['https://developers.cloudflare.com/api/resources/diagnostics/subresources/endpoint-healthchecks/']
      },
      {
        order: 4,
        title: 'Verify health check creation',
        description: 'Confirm the health check was created successfully and note the health check ID',
        links: []
      },
      {
        order: 5,
        title: 'Query health check status (optional)',
        description: 'Use GraphQL to query endpoint health and monitor reachability',
        links: []
      },
      {
        order: 6,
        title: 'Configure alerts (optional)',
        description: 'Set up alerts to notify you when endpoint health issues are detected',
        links: []
      }
    ]
  },

  'tunnel-health': {
    id: 'tunnel-health',
    title: 'Tunnel Health Checks',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/networking-insights/health/tunnel-health/list',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/network-health/check-tunnel-health-dashboard/',
      content: `The Cloudflare dashboard monitors the health of all anycast tunnels on your account that route traffic from Cloudflare to your origin network.

**Health Status Indicators:**
- **Up:** More than 80% of health checks pass
- **Degraded:** More than 40% of health checks pass
- **Down:** Less than 40% of health checks pass

**What You Can Monitor:**
- Current health status of all tunnels
- Health checks passed in the last hour
- Traffic volume for each tunnel
- Detailed tunnel-specific information

**Available Actions:**
- Create alerts for specific tunnels when conditions are met
- Access Network Analytics prefiltered for specific tunnels
- Collect packet-level data for traffic analysis
- Troubleshoot unhealthy or degraded tunnels

**Note for GDPR Compliance:**
Magic Transit customers with Customer Metadata Boundary enabled for the European Union can access GRE, IPsec, and CNI health check and traffic volume data in the dashboard and through the API.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Network health page',
        description: 'Navigate to the Network health page in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/networking-insights/health']
      },
      {
        order: 2,
        title: 'Select Connector health tab',
        description: 'View the list of all your tunnels and their current health status',
        links: []
      },
      {
        order: 3,
        title: 'Review tunnel health status',
        description: 'Check the health status, health checks passed, and traffic volume for each tunnel',
        links: []
      },
      {
        order: 4,
        title: 'Inspect specific tunnels',
        description: 'Select a tunnel to view detailed information including status, health checks, and traffic data',
        links: []
      },
      {
        order: 5,
        title: 'Create alerts (optional)',
        description: 'Set up notifications for specific tunnels when certain conditions are met',
        links: ['https://developers.cloudflare.com/magic-transit/network-health/configure-magic-tunnel-health-alerts/']
      },
      {
        order: 6,
        title: 'Troubleshoot if needed',
        description: 'If tunnels show as unhealthy or degraded, refer to troubleshooting documentation',
        links: ['https://developers.cloudflare.com/magic-transit/troubleshooting/tunnel-health/']
      }
    ]
  },

  'health-check-frequency': {
    id: 'health-check-frequency',
    title: 'Update Tunnel Health Check Frequency',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/connections/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/network-health/update-tunnel-health-checks-frequency/',
      content: `By default, Cloudflare servers send health checks to each GRE, CNI, or IPsec tunnel endpoint you configure to receive traffic from Magic Transit. You can configure the health check frequency to suit your use case.

**Available Frequency Options:**
- **Low:** Less frequent checks - suitable for lower-traffic sites that don't need immediate failover and prefer lower health check traffic volume
- **Mid:** Balanced checking frequency (default)
- **High:** Most frequent checks - ideal for sites extremely sensitive to issues that need proactive failover at the earliest sign of problems

**When to Use Each Setting:**
- Use **Low** for connecting lower-traffic sites that don't need immediate failover
- Use **High** for sites that are extremely sensitive to any issues and need fastest failure detection

**Configuration Methods:**
You can configure health check frequency through the dashboard or API for GRE, IPsec, and CNI tunnels.

**Note for GDPR Compliance:**
Magic Transit customers with Customer Metadata Boundary enabled for the European Union can access GRE, IPsec, and CNI health check data in the dashboard and through the API.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Navigate to tunnel configuration',
        description: 'Go to your tunnel configuration page to create or edit your tunnel',
        links: ['https://developers.cloudflare.com/magic-transit/how-to/configure-tunnel-endpoints/']
      },
      {
        order: 2,
        title: 'Select health check rate',
        description: 'Change the Health check rate to your desired rate (Low, Mid, or High)',
        links: []
      },
      {
        order: 3,
        title: 'Save changes',
        description: 'Save your tunnel configuration with the new health check frequency',
        links: []
      },
      {
        order: 4,
        title: 'Verify configuration',
        description: 'Confirm the health check frequency has been updated for your tunnel',
        links: []
      }
    ]
  },

  'tunnel-health-alerts': {
    id: 'tunnel-health-alerts',
    title: 'Configure Magic Tunnel Health Alerts',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/notifications',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/network-health/configure-magic-tunnel-health-alerts/',
      content: `Set up notifications to receive alerts when tunnel health falls below specified thresholds. You can configure alerts by individual tunnel or by data center.

**Alert Types:**
- **Alert by tunnel:** Receive notifications for specific tunnels
- **Alert by data center (beta):** Receive notifications for all tunnels in specific data centers

**Alert Sensitivity Levels:**
- **Minimum:** 95.0% health threshold
- **Medium:** 98.0% health threshold (default)
- **Maximum:** 99.9% health threshold

**Alert Intervals:**
Set the minimum time between duplicate alerts, ranging from 5 minutes to 7 days.

**Configuration Options:**
- Choose specific tunnels or data centers to monitor
- Filter by tunnel type (GRE, IPsec, CNI)
- Set default alerts for future tunnels
- Configure email or webhook notifications

**API Configuration:**
You can also configure alerts via API with any SLO value between 0 and 99.99.

**Required API Token Permissions:**
- Notifications Write
- Account Settings Write`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Notifications page',
        description: 'Navigate to the Notifications page in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/notifications']
      },
      {
        order: 2,
        title: 'Add new notification',
        description: 'Select Add, then choose Magic Transit from the Product drop-down menu',
        links: []
      },
      {
        order: 3,
        title: 'Select alert type',
        description: 'Choose Magic Tunnel Health Check Alert and select whether to alert by tunnel or by data center',
        links: []
      },
      {
        order: 4,
        title: 'Configure notification details',
        description: 'Enter name, description, and add webhooks or email addresses for recipients',
        links: []
      },
      {
        order: 5,
        title: 'Set alert sensitivity and interval',
        description: 'Choose Alert Sensitivity Level (95.0-99.9) and Alert interval (5 minutes to 7 days)',
        links: ['https://developers.cloudflare.com/magic-transit/reference/how-cloudflare-calculates-magic-tunnel-health-alerts/']
      },
      {
        order: 6,
        title: 'Select tunnels to monitor',
        description: 'Choose specific tunnels or data centers, filter by type (GRE, IPsec, CNI)',
        links: []
      },
      {
        order: 7,
        title: 'Review and create alert',
        description: 'Review alert details and select Create alert to activate notifications',
        links: []
      }
    ]
  },

  'ddos-general-settings': {
    id: 'ddos-general-settings',
    title: 'General Settings',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/network-security/ddos-protection/settings',
    definition: {
      source: 'https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/',
      content: `The Advanced DDoS Protection system includes Advanced TCP Protection and Advanced DNS Protection. Both systems are configured using general settings, which control and enable the use of these protection systems.

**What are General Settings?**
General settings enable and control the use of Advanced TCP Protection and Advanced DNS Protection systems. They are composed of thresholds, prefixes, rules, and enablement.

**Components:**

**1. Thresholds:**
- Based on your network's unique traffic profile as monitored by Cloudflare
- Automatically provisioned with default settings in monitoring mode
- Sensitivity levels (High, Medium, Low) manipulate the thresholds
- Configured by Cloudflare based on your individual network behavior
- Can be adjusted by contacting your account team if needed

**2. Prefixes:**
- Must be onboarded to and approved by Cloudflare
- Instructs the system on which traffic to route through Advanced DDoS Protection
- Can register prefixes previously onboarded to Magic Transit or a subset
- Cannot add unapproved prefixes (contact account team for approvals)
- Optional: Add prefixes to allowlist to bypass Advanced DDoS Protection rules
- Optional: Exclude a subset of an onboarded prefix from Advanced TCP Protection

**3. Rules:**
- Create rules for Advanced TCP and Advanced DNS Protection to enable mitigation
- Can create rules for SYN Flood Protection and Out-of-state TCP Protection
- Rules apply with global scope in monitoring mode initially
- Optional: Create filters to modify execution mode (monitoring, mitigation, disabled) for packets matching specific expressions

**4. Enablement:**
- Toggle the feature status On in the dashboard
- Begin routing traffic through the Advanced DDoS Protection system

**Availability:**
Advanced DDoS Protection systems are available to Magic Transit customers.

**Initial Setup:**
When you get access, you are automatically provisioned with default settings in monitoring mode. Once thresholds are configured, the systems are initialized and enabled in monitoring mode.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Review automatic provisioning',
        description: 'Verify that default settings have been provisioned in monitoring mode',
        links: []
      },
      {
        order: 2,
        title: 'Configure thresholds and sensitivity',
        description: 'Review and adjust sensitivity levels (High, Medium, Low) that manipulate thresholds based on your network behavior',
        links: []
      },
      {
        order: 3,
        title: 'Add prefixes',
        description: 'Register prefixes previously onboarded to Magic Transit that you want to protect',
        links: ['https://developers.cloudflare.com/magic-transit/how-to/advertise-prefixes/']
      },
      {
        order: 4,
        title: 'Configure allowlist (optional)',
        description: 'Add prefixes to the allowlist if certain traffic should bypass Advanced DDoS Protection rules',
        links: ['https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/how-to/add-prefix-allowlist/']
      },
      {
        order: 5,
        title: 'Create protection rules',
        description: 'Create rules for Advanced TCP and DNS Protection to enable mitigation',
        links: ['https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/how-to/create-rule/']
      },
      {
        order: 6,
        title: 'Enable Advanced DDoS Protection',
        description: 'Toggle the feature status On in the dashboard under Advanced Protection > General settings',
        links: ['https://dash.cloudflare.com/?to=/:account/network-security/ddos']
      }
    ]
  },

  'advanced-tcp-protection': {
    id: 'advanced-tcp-protection',
    title: 'Advanced TCP Protection',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/network-security/ddos-protection/advanced-tcp-protection',
    definition: {
      source: 'https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/advanced-tcp-protection/',
      content: `Cloudflare's Advanced TCP Protection, powered by flowtrackd, is a stateful TCP inspection engine used to detect and mitigate sophisticated out-of-state TCP attacks such as randomized and spoofed ACK floods or SYN and SYN-ACK floods.

**Automatic Enablement:**
Advanced TCP Protection is automatically enabled in Monitor mode with default thresholds for new Magic Transit customers and their authorized prefixes.

**Protection Types:**
1. **SYN Flood Protection:** Protects against fully randomized SYN and SYN-ACK floods
2. **Out-of-state TCP Protection:** Protects against out-of-state TCP DDoS attacks such as fully randomized ACK floods and RST floods

**How It Works:**
- Can simultaneously protect against different kinds of attacks (pinpointed or broad)
- Protects pinpointed attacks targeting specific destination IP/port combinations
- Protects broad attacks targeting multiple IP addresses of an IP prefix simultaneously
- Can track TCP connections even when they move between Cloudflare data centers

**Configuration:**
Each protection type is configured independently using rules and (optionally) filters. You should configure at least one rule for each type of protection before enabling Advanced TCP Protection.

**Customization:**
Magic Transit customers can enable the Advanced DDoS systems when prefixes are ready, change the sensitivity level, or adjust the thresholds by contacting their account team.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Verify automatic enablement',
        description: 'Confirm that Advanced TCP Protection is enabled in Monitor mode for your authorized prefixes',
        links: []
      },
      {
        order: 2,
        title: 'Review default configuration',
        description: 'Check the default thresholds and sensitivity levels applied to your prefixes',
        links: []
      },
      {
        order: 3,
        title: 'Configure SYN Flood Protection rules',
        description: 'Create rules to protect against SYN and SYN-ACK flood attacks',
        links: ['https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/how-to/create-rule/']
      },
      {
        order: 4,
        title: 'Configure Out-of-state TCP Protection rules',
        description: 'Create rules to protect against ACK floods and RST floods',
        links: ['https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/how-to/create-rule/']
      },
      {
        order: 5,
        title: 'Test protection in Monitor mode',
        description: 'Monitor the system behavior and verify it correctly identifies attack patterns',
        links: []
      },
      {
        order: 6,
        title: 'Contact account team for customization',
        description: 'Work with your account team to adjust sensitivity levels or thresholds as needed',
        links: []
      }
    ]
  },

  'advanced-dns-protection': {
    id: 'advanced-dns-protection',
    title: 'Advanced DNS Protection',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/network-security/ddos-protection/advanced-dns-protection',
    definition: {
      source: 'https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/overview/advanced-dns-protection/',
      content: `Cloudflare's Advanced DNS Protection, powered by flowtrackd, provides stateful protection against DNS-based DDoS attacks, specifically sophisticated and fully randomized DNS attacks such as random prefix attacks.

**Automatic Enablement:**
Advanced DNS Protection is automatically enabled in Monitor mode with default thresholds for new Magic Transit customers and their authorized prefixes.

**How It Works:**
- First learns your traffic patterns and forms a baseline of the type of DNS queries you normally receive
- Later distinguishes between legitimate and malicious queries
- Protects your DNS infrastructure without impacting legitimate traffic
- Currently only analyzes DNS over UDP (does not include DNS over TCP)

**Analytics:**
The Network Analytics dashboard displays system-specific analytics for Advanced DNS Protection in the DNS protection tab, including:
- Queried domains
- Record types

**Data Collection:**
Cloudflare collects DNS-related data such as:
- Query type (for example, A record)
- Queried domains

**Setup:**
Create a rule to enable Advanced DNS Protection for your prefixes.

**Important Note:**
To disable data collection, you must remove your prefixes either in the dashboard or through the API. However, this will remove prefixes from both Advanced DNS Protection and Advanced TCP Protection.

**Customization:**
Magic Transit customers can enable the Advanced DDoS systems when prefixes are ready, change the sensitivity level, or adjust the thresholds by contacting their account team.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Verify automatic enablement',
        description: 'Confirm that Advanced DNS Protection is enabled in Monitor mode for your authorized prefixes',
        links: []
      },
      {
        order: 2,
        title: 'Allow learning period',
        description: 'Let the system learn your normal DNS traffic patterns to establish a baseline',
        links: []
      },
      {
        order: 3,
        title: 'Create DNS protection rule',
        description: 'Create a rule to enable Advanced DNS Protection for your prefixes',
        links: ['https://developers.cloudflare.com/ddos-protection/advanced-ddos-systems/how-to/create-rule/']
      },
      {
        order: 4,
        title: 'Monitor DNS analytics',
        description: 'Review the DNS protection tab in Network Analytics for queried domains and record types',
        links: ['https://developers.cloudflare.com/analytics/network-analytics/']
      },
      {
        order: 5,
        title: 'Review data collection',
        description: 'Understand what DNS data is being collected (query types and domains)',
        links: ['https://developers.cloudflare.com/analytics/network-analytics/reference/data-collection/']
      },
      {
        order: 6,
        title: 'Contact account team for customization',
        description: 'Work with your account team to adjust sensitivity levels or thresholds as needed',
        links: []
      }
    ]
  },

  'network-analytics': {
    id: 'network-analytics',
    title: 'Network Analytics',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/networking-insights/analytics/network-analytics/transport-analytics/all-traffic',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/analytics/network-analytics/',
      content: `Network Analytics provides real-time insights into Magic Transit traffic that enters and leaves Cloudflare's network through GRE or IPsec tunnels.

**Key Features:**
- Real-time traffic insights and monitoring
- Filter data by traffic characteristics
- Review traffic trends over time
- Analyze traffic patterns and anomalies

**Data Aggregation:**
Data is aggregated into time intervals that vary based on the selected zoom level:
- Daily view: Shows 24-hour averages (can flatten short-term traffic spikes)
- Five-minute intervals: More granular view showing higher peak bandwidth values
- Longer time intervals display lower peak bandwidth values compared to granular views

**Network Traffic Data Filters:**
You can filter analytics by various traffic characteristics to focus on specific aspects of your network traffic.

**Use Cases:**
- Monitor overall network performance
- Identify traffic patterns and trends
- Detect anomalies or unusual traffic
- Troubleshoot connectivity issues
- Plan capacity and bandwidth requirements`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Access Network Analytics',
        description: 'Navigate to the Network Analytics page in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/analytics/network']
      },
      {
        order: 2,
        title: 'Select time range',
        description: 'Choose the appropriate time interval for your analysis (5-minute, hourly, daily views)',
        links: []
      },
      {
        order: 3,
        title: 'Apply traffic filters',
        description: 'Filter data by traffic characteristics to focus on specific network segments',
        links: []
      },
      {
        order: 4,
        title: 'Review traffic trends',
        description: 'Analyze traffic patterns, bandwidth usage, and identify any anomalies',
        links: []
      },
      {
        order: 5,
        title: 'Export data (optional)',
        description: 'Export analytics data for further analysis or reporting',
        links: []
      }
    ]
  },

  'traceroutes': {
    id: 'traceroutes',
    title: 'Traceroutes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/networking-insights/health/network-health',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/analytics/traceroutes/',
      content: `Run traceroutes to analyze the hop-by-hop Internet path and latency between Cloudflare's network and your network.

**What is a Traceroute?**
A traceroute provides a detailed breakdown of the network path that traffic takes from Cloudflare to your network, showing each hop along the way.

**Available Data:**
- Time to live (TTL) and host information
- Autonomous System (AS) number for each hop
- Packets sent in the traceroute
- Average, minimum, and maximum latency for each hop
- Standard deviation of latency

**Use Cases:**
- Troubleshoot connectivity issues
- Identify network bottlenecks
- Analyze routing paths
- Measure latency at each hop
- Diagnose packet loss locations

**How to Run:**
Traceroutes can be run from specific Cloudflare data centers to your network through the Network health page.`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Network health page',
        description: 'Navigate to the Network health page in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/networking-insights/health']
      },
      {
        order: 2,
        title: 'Select Connector health',
        description: 'Access the Connector health tab to view your tunnels',
        links: []
      },
      {
        order: 3,
        title: 'Choose tunnel for traceroute',
        description: 'Select the specific tunnel you want to run a traceroute for',
        links: []
      },
      {
        order: 4,
        title: 'Run traceroute',
        description: 'Select the three dots > Traceroute details to initiate the traceroute',
        links: []
      },
      {
        order: 5,
        title: 'Analyze results',
        description: 'Review TTL, AS numbers, latency metrics, and packet data for each hop',
        links: []
      },
      {
        order: 6,
        title: 'Identify issues',
        description: 'Look for high latency, packet loss, or routing anomalies in the path',
        links: []
      }
    ]
  },

  'packet-captures': {
    id: 'packet-captures',
    title: 'Packet Captures',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/networking-insights/health/diagnostics',
    definition: {
      source: 'https://developers.cloudflare.com/magic-firewall/packet-captures/',
      content: `Packet captures allow you to analyze the raw packet data your network sends to and receives from Cloudflare's network.

**Two Types of Packet Captures:**

**1. Sample Packet Captures:**
- Collects historical data on network traffic that has already passed through Cloudflare
- Completes immediately (queries historical traffic data)
- Can be viewed in the Cloudflare dashboard
- Includes only the first 160 bytes of data (useful for packet headers)
- Provides a global picture of traffic across all Cloudflare data centers
- Best for quick analysis of packet headers

**2. Full Packet Captures:**
- Actively monitors Cloudflare's network for packets matching selected filters
- Captures new traffic sent to Cloudflare after the capture starts
- Includes full packet data (not just headers)
- Saved to your own cloud storage bucket
- Cannot be viewed in dashboard (download and analyze in Wireshark or similar tools)
- Best for detailed packet analysis and less frequent traffic

**Maximum Runtime:**
Both sample and full packet captures have a maximum runtime of 24 hours.

**Use Cases:**
- Deep packet inspection and analysis
- Troubleshoot complex network issues
- Analyze protocol-level problems
- Capture evidence of attacks or anomalies
- Debug application-level issues`,
      lastUpdated: '2026-02-02'
    },
    subSteps: [
      {
        order: 1,
        title: 'Choose capture type',
        description: 'Decide between sample (historical, quick) or full (active, detailed) packet capture',
        links: []
      },
      {
        order: 2,
        title: 'Set up cloud storage (for full captures)',
        description: 'Configure your cloud storage bucket to receive full packet capture data',
        links: ['https://developers.cloudflare.com/magic-firewall/packet-captures/pcaps-bucket-setup/']
      },
      {
        order: 3,
        title: 'Configure capture filters',
        description: 'Set filters to capture specific traffic patterns or protocols',
        links: []
      },
      {
        order: 4,
        title: 'Start packet capture',
        description: 'Initiate the packet capture with your configured settings',
        links: ['https://developers.cloudflare.com/magic-firewall/packet-captures/collect-pcaps/']
      },
      {
        order: 5,
        title: 'Download and analyze',
        description: 'For full captures, download PCAP files from your storage bucket and analyze in Wireshark',
        links: []
      },
      {
        order: 6,
        title: 'Review findings',
        description: 'Analyze packet data to identify issues, anomalies, or confirm expected behavior',
        links: []
      }
    ]
  },

  'router-compatibility-check': {
    id: 'router-compatibility-check',
    title: 'Verify Router Compatibility',
    accessMethod: '',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/learning-paths/data-center-protection/get-started/#verify-router-compatibility',
      content: `Before onboarding, verify that your routers support the required features for Magic Transit:

Required capabilities:
- Support GRE tunnels (or IPsec if GRE is not available).
- Support at least one tunnel per Internet service provider (ISP).
- Support maximum segment size (MSS) clamping.
- Support asymmetric traffic flow (for ingress-only Magic Transit).

Most modern enterprise routers support these features. Check your router documentation or contact the vendor to confirm.`,
      lastUpdated: '2025-01-27'
    },

  },

  'irr-asn-verification': {
    id: 'irr-asn-verification',
    title: 'Verify IRR Entries Match ASNs',
    accessMethod: '',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/prerequisites/#verify-irr-entries',
      content: `Internet Routing Registry (IRR) entries must match your Autonomous System Numbers (ASNs) for proper route filtering and security.

Cloudflare validates that:
- Your IP prefixes are registered in an IRR database (RADB, ARIN, RIPE, etc.)
- The origin ASN in the IRR matches your actual ASN
- Route objects are properly configured

Mismatched or missing IRR entries will prevent Cloudflare from advertising your prefixes.`,
      lastUpdated: '2025-01-27'
    },

  },

  'mss-setup': {
    id: 'mss-setup',
    title: 'Set Up Maximum Segment Size (MSS)',
    accessMethod: '',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/prerequisites/#set-maximum-segment-size',
      content: `Maximum Segment Size (MSS) clamping is required to prevent packet fragmentation when using tunnels.

Tunnels add extra headers (20-50 bytes) to packets. Without MSS clamping:
- Packets may exceed the Maximum Transmission Unit (MTU)
- Fragmentation occurs, reducing performance
- Some applications may break

You must configure MSS clamping on your routers BEFORE enabling Magic Transit. The recommended MSS value is 1436 bytes for GRE tunnels.`,
      lastUpdated: '2025-01-27'
    },

  },

  'traffic-mode-decision': {
    id: 'traffic-mode-decision',
    title: 'Decide DSR or Ingress + Egress',
    accessMethod: '',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/about/',
      content: `Magic Transit offers two traffic modes. You must decide which to use before configuring:

**Direct Server Return (DSR)**
- Ingress traffic flows through Cloudflare
- Egress traffic returns directly to the Internet
- Asymmetric routing
- Lower latency for responses
- Requires source IP preservation support

**Ingress + Egress**
- Both inbound and outbound traffic flows through Cloudflare
- Symmetric routing
- Full traffic visibility
- Simpler configuration

Choose based on your network architecture, latency requirements, and whether you need full traffic inspection.`,
      lastUpdated: '2025-01-27'
    },


    
    subSteps: [
      {
        order: 1,
        title: 'Understand traffic patterns',
        description: 'Analyze your current ingress/egress traffic volumes and flows',
        links: []
      },
      {
        order: 2,
        title: 'Evaluate DSR requirements',
        description: 'Check if your infrastructure supports Direct Server Return',
        links: []
      },
      {
        order: 3,
        title: 'Choose traffic mode',
        description: 'Select DSR or Ingress+Egress based on requirements',
        links: []
      },
      {
        order: 4,
        title: 'Document decision',
        description: 'Share choice with Cloudflare account team for configuration',
        links: []
      }
    ],
    

  },

  'onboarding-ip-prefixes': {
    id: 'onboarding-ip-prefixes',
    title: 'Define IP prefixes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/routes/ip-prefixes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/get-started/',
      content: `You can bring your own public IP addresses (BYOIP) to Cloudflare to use with Magic Transit, only prefixes up to /24 are accepted for onboarding because longer prefixes (like /25, /26) are not globally routable. This process involves two distinct types of prefixes:


Provide all IP prefixes you plan to onboard, along with the ASNs from which you will advertise them. When you add a prefix, you authorize Cloudflare to create LOAs on your behalf per the BYOIP terms & conditions (https://www.cloudflare.com/service-specific-terms-network-services/#bring-your-own-ip-terms).

If you do not own an ASN, you can use the Cloudflare Customer ASN (AS13335).

After you add a prefix, you should validate the prefixes. 
`,
      lastUpdated: '2026-01-30'
    }
  },

  'validate-prefix-ownership': {
    id: 'validate-prefix-ownership',
    title: 'Validate IP Prefixes',
    accessMethod: 'api',
    dashboardUrl: '',
    definition: {
      source: 'https://developers.cloudflare.com/byoip/get-started/#validate-prefix-ownership',
      content: `Prefix validation is comprised of three checks:

**IRR:** 
An IRR record with a covering prefix and matching ASN must exist in RADB

**RPKI:** 
A ROA with a matching prefix and ASN must exist
Can check status using Cloudflare’s RPKI validator: https://rpki.cloudflare.com/?view=validator 

**Ownership:** 
This is validated by checking for the existence of the ownership validation token in one of the following two:
IRR record’s description or remarks field
DNS TXT records for reverse zone

Cloudflare uses a verification process to ensure prefix ownership:
https://docs.google.com/document/d/1gNy1X_AmMSOnSEvQYdWIvDubfKNdZdC8zo57Um52bVU/edit?tab=t.0

- You'll receive a unique verification token from Cloudflare (you can see this in the UI)
- Add this token as a TXT record to your domain or through your IRR
- Cloudflare validates the token to confirm ownership
- Once validated, your prefixes can be onboarded

After validation, you will see a BGP prefix created automatically.
`,     lastUpdated: '2026-01-29'
    }
  },

  'view-bgp-prefixes': {
    id: 'view-bgp-prefixes',
    title: 'View auto-createdBGP prefixes',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/routes/ip-prefixes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/configure-routes/#configure-bgp-routes',
      content: `Once you onboard your IP prefixes, you will see an auto-created BGP prefix, which is the object that controls the advertisement of your prefix. This BGP prefix will be locked, which means it’s not able to be advertised yet. Magic Transit default bindings will not automatically unlock the matching BGP prefix – these currently need to be manually unlocked via the NinjaPanel UI.

      Note: The BGP prefix and your IP prefixes are the same IP range, just represented at different layers: one for ownership/validation, one for advertisement control.

**Viewing BGP Prefixes:**
Use the Cloudflare dashboard to view all BGP prefixes associated with your IP prefixes. Your IP prefixs > View associated BGP prefixes. You can see which prefixes are being announced and their current status.

**More Specific BGP Prefixes:**
You can configure additional, more-specific BGP prefixes (subnets of the IP prefix), up to a maximum prefix length of /24. This allows you to:
- Announce different subnets to different locations
- Control traffic routing at a more granular level
- Implement traffic engineering strategies.`,

      lastUpdated: '2026-01-30'
    }
  },

  'gre-tunnels': {
    id: 'gre-tunnels',
    title: 'GRE Tunnels',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/connections/tunnels',
    definition: {
      source: 'https://www.cloudflare.com/learning/network-layer/what-is-gre-tunneling/',
      content: `GRE (Generic Routing Encapsulation) tunnels are a simple, lightweight tunneling protocol for connecting your network to Cloudflare's Magic Transit service.

**Key Characteristics:**
- Simpler to configure than IPsec
- Less overhead and better performance
- Stateless protocol
- No built-in encryption
- Good choice for most deployments

**When to Choose GRE:**
- You need simple, fast tunneling
- Encryption is handled at other layers
- You want minimal configuration complexity
- Performance is a priority

**Anycast Routing:**
Cloudflare uses anycast to route traffic. Anycast is a network addressing and routing method that routes incoming requests to different locations. Traffic can arrive at a different geographic location than expected. Not all requests go to the closest data center because Internet routing and peering relationships are complex, and Cloudflare optimizes for performance and reliability.
`,
      lastUpdated: '2026-01-30'
    }
  },

  'ipsec-tunnels': {
    id: 'ipsec-tunnels',
    title: 'IPsec Tunnels',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/connections/tunnels',
    definition: {
      source: 'https://www.cloudflare.com/learning/network-layer/what-is-ipsec/',
      content: `IPsec tunnels provide encrypted connections between your network and Cloudflare's Magic Transit service, offering enhanced security for your traffic.

**Key Characteristics:**
- Built-in encryption for secure connections
- More complex to configure than GRE
- Supports Internet Key Exchange version 2 (IKEv2)
- Stateful protocol
- Ideal for security-sensitive deployments

**IPsec Supported Ciphers:**
IPsec tunnels only support Internet Key Exchange version 2 (IKEv2). Refer to the technical requirements documentation for the full list of supported ciphers for IPsec.

**Anti-replay Protection:**
If you use Magic Transit and anycast IPsec tunnels, we recommend disabling anti-replay protection. Cloudflare disables this setting by default. However, you can enable it through the API or the Cloudflare dashboard for devices that do not support disabling it, including Cisco Meraki, Velocloud, and AWS VPN Gateway.

**When to Choose IPsec:**
- You require encrypted tunnel connections
- Security compliance mandates encryption
- You have experience with IPsec configuration`,
      lastUpdated: '2026-01-30'
    }
  },

  'tunnel-endpoints': {
    id: 'tunnel-endpoints',
    title: 'Set Up Tunnels via Dashboard or API',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/connections/tunnels',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/configure-tunnel-endpoints/#add-tunnels',
      content: `You can configure GRE or IPsec tunnels through the Cloudflare dashboard or via API to connect your network to Cloudflare's Magic Transit service.

**Tunnel Requirements:**
- Cloudflare endpoint IPs (provided by your account team)
- Customer endpoint IPs (your public IPs for tunnel termination)
- Tunnel name and description
- Health check configuration
- Optional: Tunnel-specific settings (PSK for IPsec, etc.)

**Best Practices:**
- Create at least 2 tunnels per ISP for redundancy
- Use descriptive names for easy identification
- Configure health checks immediately after tunnel creation
- Test connectivity before routing production traffic`,
      lastUpdated: '2026-01-29'
    },
    subSteps: [
      {
        order: 1,
        title: 'Navigate to Connectors',
        description: 'Go to Networking > Connectors in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-networks/connections']
      },
      {
        order: 2,
        title: 'Create a new tunnel under IPsec/GRE tunnels',
        description: 'Click "Create a tunnel" and select your tunnel type (GRE or IPsec)',
        links: []
      },
      {
        order: 3, 
        title: 'Set tunnel parameters',
        description: 'Configure tunnel name, description, and optional settings',
        links: []
      },
      {
        order: 4,
        title: 'Set IPv4 Interface address',
        description: 'In IPv4 Interface address, enter the internal IP address for your tunnel along with the prefix length (either /31 or /30) for the tunnel interface. This is used to route traffic through the tunnel on the Cloudflare side. ',
        links: []
      },
      {
        order: 5,
        title: 'Enter Customer endpoint',
        description: 'Enter the public IP address of your router. You do not need this value if you use a physical or virtual connection like Cloudflare Network Interconnect because Cloudflare provides it.',
        links: []
      },
      {
        order: 6,
        title: 'Enter Cloudflare endpoint',
        description: 'Enter the anycast address you received from your account team.',
        links: []
      },
      {
        order: 7,
        title: 'TTL and MTU (GRE tunnel only)',
        description: 'Leave the default values for TTL and MTU.',
        links: []
      },
      {
        order: 8,
        title: 'Anti-replay protection (IPsec tunnel only)',
        description: `Cloudflare automatically disables anti-replay protection by default for Magic Transit IPsec tunnels. If you need to enable it for compatibility reasons, you can do so through the dashboard or API when configuring your tunnel.`,
        links: []
      },
    ]
  },

  'direct-interconnect': {
    id: 'direct-interconnect',
    title: 'Direct Interconnect',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/interconnects/all',
    definition: {
      source: 'https://developers.cloudflare.com/network-interconnect/get-started/#provision-a-direct-interconnect',
      content: `A dedicated physical fiber connection between your network equipment and Cloudflare's hardware in a shared data center.

**1. Project Kickoff:** 
Confirm scope and timeline with Cloudflare, provide facility and technical details

**2. Order Cross-Connect:** 
Cloudflare issues a Letter of Authorization (LOA) granting permission to order a physical cross-connect

**3. Physical Installation:** 
The facility provider installs the cross-connect (typically 1-2 weeks or more)

**4. Configuration:** 
Configure BGP and routing once the physical connection is active

**Benefits:**
- Full control over the physical connection
- Predictable performance and latency
- No intermediary providers`,
      lastUpdated: '2026-01-29'
    }
  },

  'partner-interconnect': {
    id: 'partner-interconnect',
    title: 'Partner Interconnect',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/interconnects/all',
    definition: {
      source: 'https://developers.cloudflare.com/network-interconnect/get-started/#provision-a-partner-interconnect',
      content: `A virtual connection to Cloudflare established through one of our global connectivity partners.

**1. Choose a Partner:** Select from Cloudflare's global connectivity partners

**2. Initiate Connection:** Request a connection from your chosen provider's administrative portal

**3. Cloudflare Review:** Cloudflare reviews and accepts the request

**4. Activation:** The virtual circuit is activated, typically faster than Direct Interconnect

**Benefits:**
- Faster provisioning than Direct Interconnect
- No need for equipment in the same facility as Cloudflare
- Leverage existing relationships with connectivity providers
- More flexible and easier to scale

**Use Cases:**
- Organizations without colocation facilities
- Need for rapid deployment
- Multiple geographic locations
- Prefer managed connectivity services

`,
      lastUpdated: '2026-01-29'
    }
  },

  'cloud-interconnect': {
    id: 'cloud-interconnect',
    title: 'Cloud Interconnect',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/interconnects/all',
    definition: {
      source: 'https://developers.cloudflare.com/network-interconnect/get-started/#provision-a-cloud-interconnect',
      content: `Cloud Interconnect enables direct connectivity between Cloudflare and major cloud providers like AWS and Google Cloud Platform (GCP).(**Currently only available for WAN customers**)

**1. Contact Account Team:** Start the Cloud Interconnect provisioning process

**2. Choose Location:** Select from available interconnect locations

**3. Order in Cloud Portal:** Create Direct Connect or Cloud Interconnect in your cloud provider's portal

**4. Provide Details:** Share LOA, VLAN ID, or pairing key with Cloudflare

**5. Configure Routing:** Set up static routes or BGP for traffic steering

**Use Cases:**
- Magic WAN customers with cloud infrastructure
- Hybrid cloud architectures
- Direct cloud-to-Cloudflare connectivity
- Avoiding public Internet for cloud traffic

**Requirements:**
- Enterprise Magic WAN subscription
- Active account with AWS or GCP
- Understanding of cloud networking concepts`,
      lastUpdated: '2026-01-29'
    }
  },

  'cni-bgp-peering': {
    id: 'cni-bgp-peering',
    title: 'Configure BGP for an Interconnect',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/interconnects/all',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/configure-routes/#set-up-bgp-for-an-interconnect',
      content: `BGP peering exchanges routing information between two networks so they know how to reach each other's IP addresses.

**What's Actually Happening:**
1. Physical/virtual connection established (VLAN, private interconnect)
2. Link-local IPs assigned (169.254.x.x range) for BGP peering
3. BGP session starts directly over the connection
4. Routes are exchanged:
   - GCP: "192.168.0.0/16 is my VPC"
   - Cloudflare: "10.0.0.0/8 is customer on-prem, 172.16.0.0/16 is AWS"
5. Traffic flows directly between networks (no encryption overhead)`,
      lastUpdated: '2026-01-30'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Routes page',
        description: 'Navigate to Magic Networks > Routes in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-networks/routes']
      },
      {
        order: 2,
        title: 'Configure Cloudflare Account ASN',
        description: 'Select WAN configuration, enter Cloudflare\'s ASN in "CF Account ASN", and select Update (skip if already configured)',
        links: []
      },
      {
        order: 3,
        title: 'Go to Interconnects',
        description: 'Navigate to the Interconnects page',
        links: ['https://dash.cloudflare.com/?to=/:account/interconnects']
      },
      {
        order: 4,
        title: 'Configure BGP on interconnect',
        description: 'Locate the CNI interconnect with Dataplane v2 > select the three dots > Configure BGP',
        links: []
      },
      {
        order: 5,
        title: 'Enter Customer device ASN',
        description: 'Enter the ASN for your network',
        links: []
      },
      {
        order: 6,
        title: 'Set MD5 key (optional)',
        description: 'Optionally enter an MD5 key to prevent accidental misconfigurations (not a security mechanism)',
        links: []
      },
      {
        order: 7,
        title: 'Configure additional prefixes (optional)',
        description: 'Add any additional prefixes to advertise (e.g., 0.0.0.0/0 for Egress, 100.96.0.0/12 for WARP clients)',
        links: []
      },
      {
        order: 8,
        title: 'Save configuration',
        description: 'Select Save to complete the BGP configuration',
        links: []
      }
    ]
  },

  'ipsec-gre-bgp-session': {
    id: 'ipsec-gre-bgp-session',
    title: 'Configure BGP for IPsec/GRE Tunnels',
    accessMethod: 'dashboard',
    dashboardUrl: 'https://dash.cloudflare.com/?to=/:account/magic-networks/routes',
    definition: {
      source: 'https://developers.cloudflare.com/magic-transit/how-to/configure-routes/#set-up-bgp-for-ipsecgre-tunnels',
      content: `When using IPsec or GRE tunnels with Magic Transit, you can optionally configure BGP to dynamically exchange routing information with Cloudflare.

**What's Actually Happening:**
1. IPsec tunnel establishes (encrypted connection)
2. BGP session starts over the tunnel
3. Routes are exchanged:
   - Customer: "10.0.1.0/24 and 10.0.2.0/24 are behind me"
   - Cloudflare: "10.0.100.0/24 is behind me, plus default route"
4. Routing tables updated on both sides
5. Traffic flows through the tunnel based on BGP routes

**Alternative:**
If you don't need dynamic routing, you can use static routes instead, which are simpler to configure and maintain.`,
      lastUpdated: '2026-01-30'
    },
    subSteps: [
      {
        order: 1,
        title: 'Go to Routes page',
        description: 'Navigate to Magic Networks > Routes in the Cloudflare dashboard',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-networks/routes']
      },
      {
        order: 2,
        title: 'Configure Cloudflare Account ASN',
        description: 'Select WAN configuration, enter Cloudflare\'s ASN in "CF Account ASN", and select Update (skip if already configured)',
        links: []
      },
      {
        order: 3,
        title: 'Go to Connectors',
        description: 'Navigate to Magic Networks > Connectors',
        links: ['https://dash.cloudflare.com/?to=/:account/magic-networks/connections']
      },
      {
        order: 4,
        title: 'Configure BGP on tunnel',
        description: 'In IPsec/GRE tunnels section, locate your tunnel > select the three dots > Configure BGP',
        links: []
      },
      {
        order: 5,
        title: 'Enter Customer device ASN',
        description: 'Enter the ASN for your network',
        links: []
      },
      {
        order: 6,
        title: 'Set MD5 key (optional)',
        description: 'Optionally enter an MD5 key (up to 80 characters) to prevent accidental misconfigurations. Note: This is not a security mechanism.',
        links: []
      },
      {
        order: 7,
        title: 'Configure additional prefixes (optional)',
        description: 'Add any additional prefixes to advertise (e.g., 0.0.0.0/0 for Egress, 100.96.0.0/12 for WARP clients)',
        links: []
      },
      {
        order: 8,
        title: 'Save configuration',
        description: 'Select Save to complete the BGP configuration',
        links: []
      },
      {
        order: 9,
        title: 'Configure your CPE',
        description: 'Your CPE must initiate the BGP peering session to the tunnel\'s IPv4 interface address (Cloudflare will not initiate). Set hold time > 0 seconds (recommended: 45+ seconds) and connect retry time low (5-10 seconds).',
        links: []
      }
    ]
  }
};
