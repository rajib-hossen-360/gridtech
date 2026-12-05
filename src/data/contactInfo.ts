export interface SocialLinkItem {
  name: string;
  symbol: string;
  handle: string;
  url: string;
}

export const DUMMY_CONTACT = {
  phone: '+1 (555) 010-2026',
  phoneHref: 'tel:+15550102026',
  email: 'support@example.com',
  businessEmail: 'business@example.com',
  address: '1234 Demo Street, Suite 100, Sample City, US 00000',
  location: 'Sample City, Demo Location',
  hours: 'Mon–Fri, 9:00 AM – 6:00 PM',
  ein: '00-0000000',
  socials: [
    {
      name: 'TikTok',
      symbol: '♪',
      handle: '@demo_tech_store',
      url: 'https://example.com/social/tiktok',
    },
    {
      name: 'YouTube',
      symbol: '▶',
      handle: '@DemoTechStore',
      url: 'https://example.com/social/youtube',
    },
    {
      name: 'Facebook',
      symbol: 'f',
      handle: 'DemoTechStore',
      url: 'https://example.com/social/facebook',
    },
    {
      name: 'Instagram',
      symbol: '◎',
      handle: '@demo.tech.store',
      url: 'https://example.com/social/instagram',
    },
    {
      name: 'LinkedIn',
      symbol: 'in',
      handle: 'demo-tech-store',
      url: 'https://example.com/social/linkedin',
    },
  ] as readonly SocialLinkItem[],
} as const;
