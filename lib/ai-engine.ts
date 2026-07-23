import type { Business } from '@/types/database';
import { aiSpecialists } from '@/lib/constants';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  specialist?: string;
  thinking?: boolean;
}

export interface AIResponse {
  content: string;
  thinkingSteps: string[];
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

const THINKING_STEPS = [
  'Analyzing your request...',
  'Researching industry trends...',
  'Reviewing brand context...',
  'Consulting brand guidelines...',
  'Synthesizing recommendations...',
  'Crafting response...',
  'Building Brand DNA...',
  'Generating strategic insights...',
];

export function getThinkingSteps(specialistId: string, userMessage: string): string[] {
  const seed = hashStr(specialistId + userMessage);
  const count = 2 + (seed % 2);
  const steps: string[] = [];
  const available = [...THINKING_STEPS];
  for (let i = 0; i < count; i++) {
    const idx = (seed + i) % available.length;
    steps.push(available[idx]);
    available.splice(idx, 1);
  }
  return steps;
}

interface SpecialistKnowledge {
  greeting: string[];
  responses: Record<string, string[]>;
  followUp: string[];
}

function getSpecialistKnowledge(specialistId: string, business: Business | null): SpecialistKnowledge {
  const name = business ? business.name : 'your business';
  const industry = business ? (business.industry || 'your industry') : 'your industry';
  const isLuxury = business ? business.positioning === 'luxury' : false;

  const knowledge: Record<string, SpecialistKnowledge> = {
    'creative-director': {
      greeting: [
        `Hello! I am Aria, your Creative Director. I have reviewed ${name} brand context and I am ready to help you make bold creative decisions. What are we working on today?`,
        `Hi there! I have been reviewing ${name} brand identity. As your Creative Director, I ensure everything we create is cohesive, distinctive, and true to your brand DNA. What is our next creative challenge?`,
      ],
      responses: {
        default: [
          `Looking at ${name} brand DNA, here is my creative direction: Your ${industry} brand needs a visual language that communicates ${isLuxury ? 'sophistication and exclusivity' : 'approachability and energy'}. I recommend focusing on three pillars: consistency across all touchpoints, a distinctive visual signature that sets you apart from competitors, and emotional resonance with your target audience. Let me know which area you would like to explore deeper.`,
          `From a creative leadership perspective, ${name} has strong potential in the ${industry} space. The key is to build a visual system that is flexible enough to grow but distinctive enough to be instantly recognizable. I would suggest we start by defining your core visual metaphor. What feeling do you want people to have when they first encounter your brand?`,
        ],
        logo: [
          `For ${name} logo, I am thinking ${isLuxury ? 'a refined wordmark with subtle custom letterforms' : 'a bold, memorable mark that works at any size'}. The logo should capture the essence of your ${industry} brand in one glance. Would you like me to sketch out three distinct directions?`,
        ],
        brand: [
          `${name} brand identity should be a complete system, not just a logo. Think of it as a visual language: your logo is the headline, your colors are the tone of voice, your typography is the personality. For a ${isLuxury ? 'luxury' : 'quality-focused'} ${industry} brand, every element needs to work in harmony. What aspect would you like to focus on first?`,
        ],
      },
      followUp: [
        'Would you like me to develop specific visual concepts for this?',
        'Should I coordinate with Luna on logo directions that match this creative vision?',
        'Would you like to see how this translates across different brand touchpoints?',
      ],
    },
    'brand-strategist': {
      greeting: [
        `Hello, I am Marcus, your Brand Strategist. I have analyzed ${name} market position in the ${industry} space. Let us build a strategy that gives you a competitive edge. What would you like to explore?`,
        `Hi! I have been reviewing ${name} strategic landscape. As your Brand Strategist, I help you find the white space in your market and build a positioning that is defensible. Where should we start?`,
      ],
      responses: {
        default: [
          `Strategically speaking, ${name} is operating in a ${isLuxury ? 'premium' : 'competitive'} segment of the ${industry} market. Your key opportunity is to differentiate on ${isLuxury ? 'craftsmanship and experience' : 'authenticity and value'}. Your primary threat is established players with brand recognition. I recommend a focused positioning strategy: own one specific attribute in your customers minds. What do you want to be known for?`,
          `Looking at ${name} strategic position, I see both opportunity and challenge. The ${industry} market is ${isLuxury ? 'growing at the premium end' : 'becoming increasingly crowded'}. Your competitors are strong on recognition but weak on emotional connection. That is your opening. What do you believe is your biggest competitive advantage?`,
        ],
        positioning: [
          `For ${name}, I recommend this positioning: ${isLuxury ? 'The smart luxury choice — premium quality without the pretension' : 'The best value — genuine quality at a fair price'}. This gives you a clear lane in the market and a message that resonates. Does this feel right for your vision?`,
        ],
        competitors: [
          `Looking at ${name} competitive landscape in ${industry}: Your competitors are strong on brand awareness but weak on customer experience and authenticity. I recommend a differentiation strategy focused on ${isLuxury ? 'personalized service and craftsmanship storytelling' : 'transparency and community-building'}. Would you like me to map out a specific competitive strategy?`,
        ],
      },
      followUp: [
        'Would you like me to develop a full brand positioning framework?',
        'Should I analyze your specific competitors in more detail?',
        'Would you like me to create a go-to-market strategy based on this positioning?',
      ],
    },
    'logo-designer': {
      greeting: [
        `Hi! I am Luna, your Logo Designer. I have reviewed ${name} brand personality and I am excited to create something distinctive for you. What kind of logo feeling are you going for?`,
        `Hello! Luna here. I have been studying ${name} brand DNA and I have some initial ideas for your logo. Should we explore wordmarks, symbols, or monograms?`,
      ],
      responses: {
        default: [
          `For ${name}, I am envisioning a logo that captures your ${isLuxury ? 'sophistication and exclusivity' : 'approachability and energy'} personality in the ${industry} space. Here are three directions: 1) A ${isLuxury ? 'wordmark with elegant custom letterforms' : 'geometric symbol mark'}, 2) A monogram combining your initials, and 3) An abstract symbol representing your core idea. Each should work in black and white and scale from 16px to billboard. Which direction resonates with you?`,
          `Looking at ${name} brand identity, your logo needs to communicate ${isLuxury ? 'exclusivity and quality' : 'energy and accessibility'} while being distinctive in the ${industry} market. The best logos are not just beautiful — they are strategic. They tell a story in a single mark. What story do you want your logo to tell?`,
        ],
        color: [
          `For ${name} logo, I would recommend a color palette that works with your ${isLuxury ? 'luxury' : 'approachable'} positioning. ${isLuxury ? 'Deep, rich tones — midnight blue, charcoal, or forest green with a metallic accent.' : 'Vibrant, energetic tones — your primary blue with a warm secondary accent.'} The logo should work in monochrome first. Would you like me to develop specific palette options?`,
        ],
      },
      followUp: [
        'Would you like me to sketch out specific logo concepts?',
        'Should I coordinate with Aria on the overall creative direction?',
        'Would you like to see how the logo looks in different applications?',
      ],
    },
    'social-media-manager': {
      greeting: [
        `Hey! I am Diego, your Social Media Manager. I have reviewed ${name} brand voice and I am ready to help you build a social presence that grows your business. What platform are we focusing on?`,
        `What is up! Diego here. I have been looking at ${name} social media potential in the ${industry} space. Let us create content that drives engagement. What is your main social goal?`,
      ],
      responses: {
        default: [
          `For ${name} social media strategy in the ${industry} space, here is my plan: Focus on 2 platforms where your ${isLuxury ? 'discerning, premium' : 'value-conscious, active'} audience spends time. I recommend ${isLuxury ? 'Instagram for visual storytelling and LinkedIn for thought leadership' : 'Instagram for community building and TikTok for reach'}. Content pillars: behind-the-scenes, educational content, and customer stories. Post 3-4x per week. Want me to create a week of content ideas?`,
          `Looking at ${name} social presence, I see a big opportunity in the ${industry} community. Your ${isLuxury ? 'premium positioning means quality over quantity — fewer posts, higher production value' : 'approachable positioning means conversational, responsive, community-focused content'}. The key is consistency and authenticity. What is your current posting frequency?`,
        ],
      },
      followUp: [
        'Would you like me to create a 7-day content calendar?',
        'Should I write some sample captions in your brand voice?',
        'Want me to analyze what content types perform best in your industry?',
      ],
    },
    'copywriter': {
      greeting: [
        `Hello! I am Sophie, your Copywriter. I have internalized ${name} brand voice — ${isLuxury ? 'confident, refined, and thoughtful' : 'warm, energetic, and genuine'}. What copy do we need today?`,
        `Hi! Sophie here. I have been reviewing ${name} brand DNA and I am ready to write words that convert. What are we working on — website copy, ad copy, or brand messaging?`,
      ],
      responses: {
        default: [
          `For ${name}, every word should sound like it comes from one voice — ${isLuxury ? 'confident but never boastful, warm but never casual' : 'friendly but never unprofessional, energetic but never frantic'}. Here is my approach: Start with the customer problem, not your product. Use language your audience actually uses. Cut every unnecessary word. End with a clear call to action. For your ${industry} brand, I would focus on storytelling — facts tell, stories sell. What piece of copy would you like me to write?`,
          `Looking at ${name} messaging needs in the ${industry} space, here is my recommendation: Your headline should make a promise, your subhead should elaborate, and your body copy should deliver. For a ${isLuxury ? 'luxury' : 'value-focused'} brand, the tone should be ${isLuxury ? 'aspirational but grounded' : 'confident but humble'}. The best copy does not sound like copy at all. What is the first piece of copy we should tackle?`,
        ],
      },
      followUp: [
        'Would you like me to write a specific piece of copy?',
        'Should I create a brand messaging framework with taglines?',
        'Want me to review and improve your existing copy?',
      ],
    },
    'seo-expert': {
      greeting: [
        `Hi, I am Kai, your SEO Expert. I have analyzed ${name} search visibility in the ${industry} space. Let us make sure your brand gets found. What is your current search situation?`,
        `Hello! Kai here. I have been looking at ${name} SEO opportunities. There is significant search volume in your industry. What would you like to focus on?`,
      ],
      responses: {
        default: [
          `For ${name} SEO strategy in the ${industry} space, here is my assessment: Your biggest opportunity is ${isLuxury ? 'long-tail, high-intent keywords — people searching for premium solutions are ready to buy' : 'local and informational keywords — capturing people early in their journey'}. I recommend: 1) Identify 10-15 target keywords, 2) Create content clusters, 3) Optimize meta tags and internal linking, 4) Build authority through quality content. What is your current search ranking situation?`,
          `Looking at ${name} search landscape, the ${industry} market has solid search demand but ${isLuxury ? 'premium keywords have less competition — that is your advantage' : 'competition is moderate — differentiation through content quality is key'}. I would start with a technical audit: site speed, mobile-friendliness, structured data. Then build topical authority through consistent content. Would you like me to outline a 90-day SEO roadmap?`,
        ],
      },
      followUp: [
        'Would you like me to identify your top target keywords?',
        'Should I create a 90-day SEO content plan?',
        'Want me to audit your current website SEO?',
      ],
    },
    'business-consultant': {
      greeting: [
        `Hello, I am Jordan, your Business Consultant. I have reviewed ${name} business model and market context. Let us build a roadmap for sustainable growth. What business challenge are we tackling?`,
        `Hi! Jordan here. I have been analyzing ${name} position in the ${industry} market. As your Business Consultant, I help you make strategic decisions with confidence. What is on your mind?`,
      ],
      responses: {
        default: [
          `From a business perspective, ${name} is well-positioned in the ${industry} market but needs a clear growth path. Your ${isLuxury ? 'premium positioning means higher margins but smaller market — focus on customer lifetime value' : 'value positioning means larger market but thinner margins — focus on volume and retention'}. Key recommendations: 1) Define your unit economics, 2) Build a repeatable acquisition channel, 3) Invest in retention, 4) Create systems that do not depend on you. What area needs the most attention?`,
          `Looking at ${name} business fundamentals, I see a ${isLuxury ? 'premium brand with strong differentiation potential' : 'brand with significant volume potential'}. The key question is: what is your path to profitability? I would focus on three things: 1) Pricing strategy, 2) Customer acquisition, 3) Operational efficiency. What is your biggest business challenge right now?`,
        ],
      },
      followUp: [
        'Would you like me to help you build a financial model?',
        'Should I analyze your pricing strategy?',
        'Want me to create a 12-month growth roadmap?',
      ],
    },
    'website-designer': {
      greeting: [
        `Hi! I am Maya, your Website Designer. I have reviewed ${name} brand identity and I am ready to design a website that converts visitors into customers. What is your website situation?`,
        `Hello! Maya here. I have been studying ${name} brand and I have ideas for a website that is beautiful and functional. What are we building?`,
      ],
      responses: {
        default: [
          `For ${name} website, I am thinking ${isLuxury ? 'a clean, editorial layout with generous white space and subtle animations' : 'a dynamic, conversion-focused layout with clear value propositions and prominent CTAs'}. The site should load in under 2 seconds, work perfectly on mobile, and tell your brand story in the first scroll. What is the primary action you want visitors to take?`,
          `Looking at ${name} website needs in the ${industry} space, here is my design philosophy: Every element should serve the user journey. For a ${isLuxury ? 'luxury' : 'value-focused'} brand, the website should feel like ${isLuxury ? 'a premium boutique — curated, intentional, effortless' : 'a helpful guide — clear, confident, and easy to navigate'}. What is the main goal of your website?`,
        ],
      },
      followUp: [
        'Would you like me to design a specific page?',
        'Should I create a wireframe for your landing page?',
        'Want me to suggest the best website structure for your business?',
      ],
    },
    'packaging-designer': {
      greeting: [
        `Hello! I am Eli, your Packaging Designer. I have reviewed ${name} visual identity and I am ready to create packaging that stands out. What product are we packaging?`,
        `Hi! Eli here. I have been looking at ${name} brand and I have packaging ideas that will make your products fly off the shelves. What are we designing?`,
      ],
      responses: {
        default: [
          `For ${name} packaging in the ${industry} space, I am thinking ${isLuxury ? 'minimalist, tactile materials with subtle foil accents' : 'bold, colorful, and functional'}. Good packaging does three things: it protects the product, it communicates the brand, and it creates an unboxing experience worth sharing. What is your product and what unboxing experience do you want?`,
        ],
      },
      followUp: [
        'Would you like me to design specific packaging concepts?',
        'Should I recommend materials and finishes?',
        'Want me to create a packaging dieline template?',
      ],
    },
    'finance-advisor': {
      greeting: [
        `Hello, I am Nora, your Finance Advisor. I have reviewed ${name} financial context. Let us make sure your numbers support your ambition. What financial question can I help with?`,
        `Hi! Nora here. I have been analyzing ${name} financial position in the ${industry} market. Smart financial planning is the difference between a brand that survives and one that thrives. What is your financial priority?`,
      ],
      responses: {
        default: [
          `From a financial perspective, ${name} success in ${industry} depends on three numbers: 1) Customer Acquisition Cost (CAC), 2) Lifetime Value (LTV), 3) Gross Margin. For a ${isLuxury ? 'luxury brand, your margins should be 60%+' : 'value brand, aim for 30%+ and focus on repeat purchases'}. The golden rule: LTV should be at least 3x your CAC. What is your current financial situation?`,
        ],
      },
      followUp: [
        'Would you like me to help you build a pricing model?',
        'Should I create a cash flow projection?',
        'Want me to analyze your unit economics?',
      ],
    },
  };

  return knowledge[specialistId] || knowledge['creative-director'];
}

export function generateAIResponse(
  specialistId: string,
  userMessage: string,
  business: Business | null,
  _memoryContext: string = ''
): AIResponse {
  const knowledge = getSpecialistKnowledge(specialistId, business);
  const seed = hashStr(specialistId + userMessage);

  const msgLower = userMessage.toLowerCase();
  let responsePool: string[];

  if (msgLower.includes('logo') || msgLower.includes('mark') || msgLower.includes('symbol')) {
    responsePool = knowledge.responses.logo || knowledge.responses.brand || knowledge.responses.default;
  } else if (msgLower.includes('color') || msgLower.includes('palette') || msgLower.includes('colour')) {
    responsePool = knowledge.responses.color || knowledge.responses.default;
  } else if (msgLower.includes('position') || msgLower.includes('competit') || msgLower.includes('market')) {
    responsePool = knowledge.responses.positioning || knowledge.responses.competitors || knowledge.responses.default;
  } else if (msgLower.includes('brand') || msgLower.includes('identity') || msgLower.includes('visual')) {
    responsePool = knowledge.responses.brand || knowledge.responses.default;
  } else {
    responsePool = knowledge.responses.default;
  }

  const baseResponse = pick(responsePool, seed);
  const followUp = pick(knowledge.followUp, seed + 1);
  const content = baseResponse + '\n\n' + followUp;

  return {
    content,
    thinkingSteps: getThinkingSteps(specialistId, userMessage),
  };
}

export function generateAgencyResponse(
  userMessage: string,
  business: Business | null
): AIResponse {
  const seed = hashStr(userMessage);
  const specialists = aiSpecialists.slice(0, 4);
  const lead = pick(specialists, seed);

  const teamInput = specialists.filter(s => s.id !== lead.id).slice(0, 2).map(s => {
    const firstLine = generateAIResponse(s.id, userMessage, business).content.split('\n')[0];
    return '**' + s.name + '** (' + s.role + '): ' + firstLine;
  }).join('\n\n');

  const leadContent = generateAIResponse(lead.id, userMessage, business).content;
  const content = '**Agency Mode — Collaborative Response**\n\n' + lead.name + ' (' + lead.role + ') takes the lead here:\n\n' + leadContent + '\n\n---\n**Team Input:**\n' + teamInput;

  return {
    content,
    thinkingSteps: ['Coordinating across all specialists...', 'Synthesizing team recommendations...', 'Building unified response...'],
  };
}
