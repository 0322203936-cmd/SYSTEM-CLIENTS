export type MarketingDesign = 'portal' | 'christmas';
export declare const MARKETING_DESIGNS: Record<MarketingDesign, { subject: string; title: string; body: string }>;
export declare function marketingEmailHtml(options: { design: string; title: string; body: string; portalUrl: string; assetsUrl?: string }): string;
