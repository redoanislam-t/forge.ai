import type { Business } from '@/types/database';

export interface BrandDNAResult {
  mission: string;
  vision: string;
  values: string[];
  target_audience: string;
  customer_persona: {
    name: string;
    age: string;
    occupation: string;
    interests: string[];
    painPoints: string[];
    goals: string[];
  };
  brand_voice: string;
  brand_personality: string[];
  usp: string;
  competitor_analysis: {
    competitor: string;
    strength: string;
    weakness: string;
  }[];
  positioning: string;
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  business_summary: string;
}

export interface BrandIdentityResult {
  logo_concepts: {
    name: string;
    description: string;
    style: string;
  }[];
  typography: {
    primary: string;
    secondary: string;
    body: string;
    scale: string;
  };
  color_palette: string[];
  icon_style: string;
  illustration_style: string;
  photography_direction: string;
  brand_patterns: string;
  visual_language: string;
  brand_guidelines: string;
}

export interface GrowthData {
  brand_score: number;
  marketing_score: number;
  seo_score: number;
  consistency_score: number;
  weekly_tasks: { task: string; category: string; priority: string }[];
  monthly_goals: { goal: string; metric: string; target: string }[];
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function generateBrandDNA(business: Business): BrandDNAResult {
  const seed = hashStr(business.name + (business.industry || ''));
  const name = business.name;
  const industry = business.industry || 'lifestyle';
  const isLuxury = business.positioning === 'luxury';
  const isOnline = business.channel === 'online';

  const missionTemplates = [
    `To empower ${industry} customers with ${isLuxury ? 'premium, crafted' : 'accessible, reliable'} experiences that elevate their daily lives.`,
    `To redefine the ${industry} industry by delivering ${isLuxury ? 'uncompromising quality' : 'exceptional value'} with every interaction.`,
    `To make ${isLuxury ? 'luxury' : 'great'} ${industry} products ${isOnline ? 'accessible online' : 'available locally'} to everyone who deserves them.`,
  ];

  const visionTemplates = [
    `To become the most trusted ${isLuxury ? 'premium' : 'beloved'} ${industry} brand in ${business.country || 'the world'} by 2030.`,
    `To set the global standard for ${isLuxury ? 'luxury' : 'quality'} in ${industry}, inspiring a community of loyal advocates.`,
    `To transform how people experience ${industry} by combining ${isLuxury ? 'craftsmanship' : 'innovation'} with genuine care.`,
  ];

  const valuesPool = [
    'Authenticity',
    'Excellence',
    'Innovation',
    'Customer First',
    'Sustainability',
    'Transparency',
    'Craftsmanship',
    'Community',
    'Integrity',
    'Boldness',
  ];

  const personalityPool = isLuxury
    ? ['Sophisticated', 'Refined', 'Confident', 'Exclusive', 'Timeless', 'Elegant']
    : ['Friendly', 'Approachable', 'Energetic', 'Trustworthy', 'Modern', 'Optimistic'];

  const competitors = business.competitors && business.competitors.length > 0
    ? business.competitors
    : ['Competitor A', 'Competitor B', 'Competitor C'];

  return {
    mission: pick(missionTemplates, seed),
    vision: pick(visionTemplates, seed + 1),
    values: [
      pick(valuesPool, seed),
      pick(valuesPool, seed + 3),
      pick(valuesPool, seed + 5),
      pick(valuesPool, seed + 7),
    ],
    target_audience: isLuxury
      ? `Discerning ${industry} enthusiasts aged 28-45 who value quality, exclusivity, and craftsmanship. They are professionals with disposable income who research before buying and expect premium service.`
      : `Value-conscious ${industry} customers aged 18-40 who want quality without the premium price tag. They are practical, research-oriented, and active on social media.`,
    customer_persona: {
      name: isLuxury ? 'Alexandra' : 'Jordan',
      age: isLuxury ? '32-45' : '22-35',
      occupation: isLuxury ? 'Senior Professional / Entrepreneur' : 'Young Professional / Creative',
      interests: [industry, 'design', 'travel', 'wellness', 'technology'],
      painPoints: [
        `Finding ${isLuxury ? 'truly premium' : 'genuinely good'} ${industry} options`,
        'Inconsistent quality across brands',
        'Lack of transparency in the industry',
        'Poor customer service experiences',
      ],
      goals: [
        `Find a ${industry} brand they can trust long-term`,
        'Get value for their money',
        'Feel confident in their choice',
        'Be part of a community',
      ],
    },
    brand_voice: isLuxury
      ? 'Confident yet understated. We speak with authority and warmth, never shouting. Our tone is refined, thoughtful, and precise — like a trusted advisor who happens to have impeccable taste.'
      : 'Warm, energetic, and genuine. We talk like a knowledgeable friend — enthusiastic but never pushy. We use clear language, celebrate our customers, and always keep things approachable.',
    brand_personality: [
      pick(personalityPool, seed),
      pick(personalityPool, seed + 2),
      pick(personalityPool, seed + 4),
    ],
    usp: `${name} is the only ${industry} brand that combines ${isLuxury ? 'true craftsmanship' : 'genuine quality'} with ${isOnline ? 'effortless online ordering' : 'a personal local touch'} — making ${isLuxury ? 'luxury' : 'great'} ${industry} ${isLuxury ? 'feel attainable' : 'feel premium'}.`,
    competitor_analysis: competitors.slice(0, 3).map((c, i) => ({
      competitor: c,
      strength: i === 0 ? 'Strong brand recognition' : i === 1 ? 'Wide product range' : 'Aggressive pricing',
      weakness: i === 0 ? 'Premium pricing limits audience' : i === 1 ? 'Inconsistent quality' : 'Weak brand identity',
    })),
    positioning: isLuxury
      ? `Premium ${industry} — positioned above mass-market competitors on quality and experience, below ultra-luxury on price. The "smart luxury" choice.`
      : `Quality ${industry} at fair prices — positioned as the brand that delivers premium feel without the premium markup. The "best value" choice.`,
    swot: {
      strengths: [
        `${isLuxury ? 'Premium' : 'High'} quality offering`,
        'Strong digital-first approach',
        'AI-powered brand consistency',
        'Agile and adaptable',
      ],
      weaknesses: [
        'New brand with limited awareness',
        'Building customer trust takes time',
        'Limited initial resources',
      ],
      opportunities: [
        'Growing demand for authentic brands',
        'Social media as a growth channel',
        'Partnership potential with influencers',
        'Expanding to new markets',
      ],
      threats: [
        'Established competitors with deep pockets',
        'Economic uncertainty affecting spending',
        'Rising customer acquisition costs',
      ],
    },
    business_summary: `${name} is a ${isLuxury ? 'premium' : 'quality-focused'} ${industry} brand based in ${business.country || 'a global market'}. ${isOnline ? 'Operating primarily online' : 'With a local presence'}, it serves ${isLuxury ? 'discerning customers' : 'value-conscious customers'} who want ${isLuxury ? 'the best' : 'genuine quality without overpaying'}. With a clear mission, distinctive identity, and AI-powered brand system, ${name} is positioned to grow rapidly in the ${industry} space.`,
  };
}

export function generateBrandIdentity(business: Business): BrandIdentityResult {
  const seed = hashStr(business.name);
  const isLuxury = business.positioning === 'luxury';

  const palettes = isLuxury
    ? [
        ['#1A1A2E', '#16213E', '#0F3460', '#E94560', '#F5F5F5'],
        ['#0D0D0D', '#1A1A1A', '#2C2C2C', '#C9A96E', '#FFFFFF'],
        ['#1B1B3A', '#69366F', '#A74482', '#F26A8D', '#FFF8F0'],
      ]
    : [
        ['#2563EB', '#3B82F6', '#60A5FA', '#1E40AF', '#F0F7FF'],
        ['#059669', '#10B981', '#34D399', '#047857', '#ECFDF5'],
        ['#7C3AED', '#8B5CF6', '#A78BFA', '#6D28D9', '#F5F3FF'],
        ['#EA580C', '#F97316', '#FB923C', '#C2410C', '#FFF7ED'],
      ];

  return {
    logo_concepts: [
      {
        name: 'Wordmark',
        description: `A clean, confident wordmark for ${business.name} with custom letter spacing that conveys ${isLuxury ? 'sophistication' : 'approachability'}.`,
        style: isLuxury ? 'Serif / High-contrast' : 'Sans-serif / Geometric',
      },
      {
        name: 'Monogram',
        description: `An elegant monogram combining the initials of ${business.name} into a distinctive mark.`,
        style: isLuxury ? 'Interlocked letters' : 'Bold, minimal',
      },
      {
        name: 'Symbol',
        description: `An abstract symbol representing the core idea behind ${business.name} — ${isLuxury ? 'timeless and iconic' : 'modern and memorable'}.`,
        style: isLuxury ? 'Minimalist emblem' : 'Dynamic geometric',
      },
    ],
    typography: {
      primary: isLuxury ? 'Playfair Display' : 'Plus Jakarta Sans',
      secondary: isLuxury ? 'Inter' : 'Inter',
      body: 'Inter',
      scale: '1.250 — Major Third',
    },
    color_palette: pick(palettes, seed),
    icon_style: isLuxury
      ? 'Thin-line, refined icons with consistent stroke weight. Minimal ornamentation, maximum clarity.'
      : 'Rounded, friendly icons with consistent 2px stroke. Playful but professional.',
    illustration_style: isLuxury
      ? 'Editorial photography with muted tones and negative space. Hand-drawn accents only where needed.'
      : 'Vibrant, flat illustrations with bold colors and geometric shapes. People-focused and energetic.',
    photography_direction: isLuxury
      ? 'Moody, cinematic lighting. Products shot against dark backgrounds with dramatic highlights. Lifestyle shots in elegant settings.'
      : 'Bright, natural lighting. Products in real-world contexts. Lifestyle shots with diverse, happy people.',
    brand_patterns: isLuxury
      ? 'Subtle geometric patterns derived from the logo mark. Used sparingly as backgrounds and accents.'
      : 'Bold, colorful patterns built from brand shapes. Used across social media and packaging.',
    visual_language: isLuxury
      ? 'Restrained and confident. Lots of white space. One hero element per composition. Quality over quantity.'
      : 'Energetic and engaging. Layered compositions. Multiple focal points. Color-forward and social-ready.',
    brand_guidelines: `The ${business.name} brand system is designed to be ${isLuxury ? 'premium and consistent' : 'approachable and versatile'}. Always use the primary color palette, maintain generous spacing, and ensure all communications reflect the brand voice: ${isLuxury ? 'confident, refined, and trustworthy' : 'warm, energetic, and genuine'}.`,
  };
}

export function generateGrowthData(business: Business): GrowthData {
  const seed = hashStr(business.name);
  return {
    brand_score: 55 + (seed % 30),
    marketing_score: 40 + (seed % 35),
    seo_score: 35 + (seed % 40),
    consistency_score: 60 + (seed % 25),
    weekly_tasks: [
      { task: 'Complete your brand identity download', category: 'Brand', priority: 'High' },
      { task: 'Publish 3 social media posts', category: 'Marketing', priority: 'High' },
      { task: 'Set up your website landing page', category: 'Website', priority: 'Medium' },
      { task: 'Generate your first invoice template', category: 'Toolkit', priority: 'Medium' },
      { task: 'Review competitor positioning', category: 'Strategy', priority: 'Low' },
    ],
    monthly_goals: [
      { goal: 'Reach 1,000 social media followers', metric: 'Followers', target: '1,000' },
      { goal: 'Launch website with 5+ pages', metric: 'Pages Live', target: '5' },
      { goal: 'Publish 20 pieces of content', metric: 'Content Posts', target: '20' },
      { goal: 'Achieve 70+ Brand Score', metric: 'Brand Score', target: '70' },
    ],
  };
}
