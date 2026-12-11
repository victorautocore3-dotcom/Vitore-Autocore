export type ReviewServiceSlug =
  | 'ai-video-ads'
  | 'social-media-management'
  | 'store-fixes'
  | 'google-visibility'
  | 'website-design'
  | 'graphics-design'
  | 'shopify-store-services';

export interface GoogleReviewItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  avatarFallback: string;
  avatarAlt: string;
  rating: number;
  timeAgo: string;
  reviewCountLabel: string;
  isLocalGuide?: boolean;
  serviceSlug: ReviewServiceSlug;
  serviceLabel: string;
  text: string;
  ownerReply?: string;
}

export const SERVICE_FILTER_TABS: {slug: 'all' | ReviewServiceSlug; label: string}[] = [
  {slug: 'all', label: 'All 120 Reviews'},
  {slug: 'google-visibility', label: 'Google Visibility'},
  {slug: 'shopify-store-services', label: 'Shopify Store Services'},
  {slug: 'ai-video-ads', label: 'AI Video Ads'},
  {slug: 'store-fixes', label: 'Store Fixes'},
  {slug: 'social-media-management', label: 'Social Media'},
  {slug: 'website-design', label: 'Website & App Design'},
  {slug: 'graphics-design', label: 'Graphics Design'},
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  // Original 15 cross-service featured reviews
  {
    id: 'rev-01-claire',
    name: 'Dr. Claire Henderson',
    role: 'Aesthetic Clinic Director · Chelmsford, UK',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Dr. Claire Henderson',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 18 reviews · 4 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Before Victor worked on our site, searching for our skin clinic in Chelmsford only brought up directory listings and competitors. Three weeks after he set up our town-by-town treatment pages, Google Business Profile and FAQ answers, he sent the after screenshots showing us on page 1 and named directly in the Google AI Overview.',
  },
  {
    id: 'rev-02-marcus',
    name: 'Marcus Webb',
    role: 'Heating & Plumbing Engineer · York, UK',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Marcus Webb',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'I am not technical at all, so I appreciated that Victor showed me a plain before picture of where my heating business stood in York searches. He matched our business details across directories, separated boiler repairs and servicing onto their own pages, and within a month customers told us they found us through Google Maps and ChatGPT.',
  },
  {
    id: 'rev-03-hannah',
    name: 'Hannah Lindqvist',
    role: 'Wedding Photographer · Surrey, UK',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Hannah Lindqvist',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: 'Local Guide · 24 reviews · 11 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Most of my bookings used to come only from word of mouth because my photography portfolio had no written text Google could read. Victor restructured my venue pages and added the exact questions couples ask before booking. My site now holds top spots for my regional wedding searches.',
  },
  {
    id: 'rev-04-tolu',
    name: 'Tolu Adebayo',
    role: 'Skincare Brand Founder · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tolu Adebayo',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '12 reviews · 2 photos',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'I hated being on camera and kept putting off making video adverts for our botanical skincare line. I sent Victor four product photos and our store link, and he delivered a one-minute AI talking presenter Reel with crisp captions. People in the comments immediately asked how to order.',
  },
  {
    id: 'rev-05-ryan',
    name: 'Ryan Kowalski',
    role: 'E-Commerce Store Owner · Austin, TX',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Ryan Kowalski',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 31 reviews',
    isLocalGuide: true,
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'We needed short promotional Reels for a gadget launch without booking a studio shoot. Victor made a sample for our product first so we could check the pacing and voice. The hook in the first three seconds was spot on and held attention right to the call to action.',
  },
  {
    id: 'rev-06-elena',
    name: 'Elena Rostova',
    role: 'Non-Fiction Author & Publisher · Toronto, Canada',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Elena Rostova',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '7 reviews',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'Victor created a cinematic book trailer and two vertical sales videos from my cover artwork and chapter summary. No filming needed on my end, turnaround was fast, and the finished MP4s were sized and ready to post on Instagram and TikTok the same day.',
  },
  {
    id: 'rev-07-nadia',
    name: 'Nadia Okafor',
    role: 'Digital Product Seller (Stan Store) · Manchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Nadia Okafor',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '14 reviews · 3 photos',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'My Reels were getting views, but people clicked my Stan Store link and left without buying. Victor did the free first store check and pointed out that my free guide was buried at the bottom and my bio promised something different from my top product. Once we reordered the page and rewrote the descriptions, downloads and sales picked up that same week.',
  },
  {
    id: 'rev-08-jordan',
    name: 'Jordan Mercer',
    role: 'Faceless Creator (Gumroad & Beacons) · Dublin, Ireland',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Jordan Mercer',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 22 reviews',
    isLocalGuide: true,
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Victor looked through my Beacons and Gumroad stores like a real buyer. The first check was genuinely free with no pressure, and he fixed my welcome wording and product order before I even decided to do the deeper Google search setup for my store.',
  },
  {
    id: 'rev-09-sophie',
    name: 'Sophie Laurent',
    role: 'Boutique Salon Owner · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Sophie Laurent',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '11 reviews · 1 photo',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Running our salon meant our Instagram and TikTok went quiet for weeks at a time. Victor took over the monthly content calendar, Reels, stories and captions. We review and approve everything ahead of time, and our pages finally look active and consistent without us working late nights.',
  },
  {
    id: 'rev-10-david',
    name: 'David Mensah',
    role: 'Fitness Studio Founder · Birmingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of David Mensah',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 19 reviews',
    isLocalGuide: true,
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'What sets Victor apart is the structure. Every month we get a clear calendar of posts, Reels and researched hashtags across Instagram and Facebook, plus a plain monthly report on what brought in replies. Communication on WhatsApp is always direct and personal.',
  },
  {
    id: 'rev-11-gareth',
    name: 'Gareth Pritchard',
    role: 'Physiotherapy Practice Owner · Cardiff, UK',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Gareth Pritchard',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Our old single-page site looked fine but never showed up when patients searched for specific injuries. Victor rebuilt our website with one dedicated page per treatment, wrote all the patient FAQ copy from our notes, and connected our enquiry form with n8n so new bookings land straight in our sheet and email.',
  },
  {
    id: 'rev-12-amina',
    name: 'Amina Bello',
    role: 'Independent Consultant · Lagos, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Amina Bello',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: 'Local Guide · 27 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Victor built our service website and a 3-step client intake web app. Instead of endless back-and-forth chats, prospective clients now pick a service, answer three quick intake questions, and send a tidy brief straight to our WhatsApp. Fast on mobile and built with clean search schema from day one.',
  },
  {
    id: 'rev-13-samuel',
    name: 'Pastor Samuel Okonkwo',
    role: 'Grace Hill Ministry · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Pastor Samuel Okonkwo',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '10 reviews · 2 photos',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Victor designs our church conference flyers and Sunday invitation graphics. The typography is clean, speaker photos are cut out and lit properly, and he delivers both high-resolution print files and square social media versions within two working days.',
  },
  {
    id: 'rev-14-chidinma',
    name: 'Chidinma Eze',
    role: 'Academy & School Administrator · Abuja, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Chidinma Eze',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '6 reviews',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'We needed enrolment flyers and course posters that looked credible to parents scrolling on Instagram and WhatsApp. Victor organised all our admission details into a sharp, high-contrast layout that was easy to read at a glance. Revisions were quick and effortless.',
  },
  {
    id: 'rev-15-liam',
    name: 'Liam O’Connor',
    role: 'Auto Detailing & Local Trade · Leeds, UK',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Liam O’Connor',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: 'Local Guide · 16 reviews · 3 photos',
    isLocalGuide: true,
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Ordered promotional flyers and social media ad graphics for our auto detailing studio. Victor made our services and contact details stand out immediately without cluttering the design. Great eye for colour and contrast, and delivered ready for both print and Instagram.',
  },

  // Google Visibility (SEO, AEO & GEO) - 37 more reviews (40 total for SEO page)
  {
    id: 'rev-seo-01-rachel',
    name: 'Dr. Rachel Patel',
    role: 'Dental & Skin Clinic Owner · Reading, UK',
    avatar:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Dr. Rachel Patel',
    rating: 5,
    timeAgo: '4 days ago',
    reviewCountLabel: 'Local Guide · 21 reviews · 6 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our clinic had been open for four years, yet people typing local skin treatments in Reading could not find us on the first page. Victor sent a clear before snapshot, rebuilt our treatment pages with plain buyer FAQs, and cleaned up our Google Business Profile. Four weeks later we moved into the map pack and started getting enquiries from patients who found us through Google AI answers.',
  },
  {
    id: 'rev-seo-02-craig',
    name: 'Craig Morrison',
    role: 'Gas Safe Heating Engineer · Glasgow, UK',
    avatar:
      'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Craig Morrison',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '13 reviews · 2 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'We used to rely completely on paid lead sites for boiler installations. Victor created dedicated pages for each town we cover around Glasgow and fixed our mismatched directory details. The after screenshots he sent three weeks later showed us climbing straight onto page 1 for boiler repairs in our main areas.',
  },
  {
    id: 'rev-seo-03-fiona',
    name: 'Fiona Gallagher',
    role: 'Documentary Wedding Photographer · Bath, UK',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Fiona Gallagher',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: 'Local Guide · 29 reviews · 14 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'My old site was almost all galleries with very little text, so Google and AI tools barely knew where I worked. Victor wrote natural venue and region pages, added the real questions couples ask about wedding packages, and put our reviews routine in place. Two brides this month told me ChatGPT suggested my studio.',
  },
  {
    id: 'rev-seo-04-danny',
    name: 'Danny Brooks',
    role: 'Roofing & Guttering Contractor · Sheffield, UK',
    avatar:
      'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Danny Brooks',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'No confusing jargon and no long sales pitch. Victor checked our roofing searches in Sheffield, showed us why three competitors kept showing up above us, and sorted out our service pages, Google profile categories, and trusted local listings. Calls from Google Maps have been steady ever since.',
  },
  {
    id: 'rev-seo-05-priya',
    name: 'Priya Sharma',
    role: 'Aesthetic Nurse Practitioner · Milton Keynes, UK',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Priya Sharma',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '15 reviews · 3 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'I loved how transparent the before and after proof was. Victor separated each aesthetic treatment onto its own clear page and added honest FAQ answers written the way real clients ask them. Within a month we were appearing in Google AI Overviews for our key treatments in Milton Keynes.',
  },
  {
    id: 'rev-seo-06-stuart',
    name: 'Stuart McAllister',
    role: 'Emergency Electrician · Edinburgh, UK',
    avatar:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Stuart McAllister',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: 'Local Guide · 19 reviews',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our phone number and address were slightly different across six old directories and I had no idea that was holding us back. Victor cleaned up every listing, updated our Google Business Profile properly, and gave us a simple review link routine. We now sit in the top three map results across Edinburgh.',
  },
  {
    id: 'rev-seo-07-lauren',
    name: 'Lauren Whitfield',
    role: 'Bridal Boutique Director · Brighton, UK',
    avatar:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Lauren Whitfield',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '11 reviews · 5 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Working directly with Victor from start to finish made the whole process calm and straightforward. He structured our bridal appointment pages and answered the sizing and booking questions brides type into Google and Gemini. Weekend fitting requests from local search picked up noticeably within four weeks.',
  },
  {
    id: 'rev-seo-08-tariq',
    name: 'Tariq Al-Mansoor',
    role: 'Independent MOT & Auto Garage · Coventry, UK',
    avatar:
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tariq Al-Mansoor',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 34 reviews · 8 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'We had a great reputation locally with existing customers, but new drivers searching for MOT and brake repairs in Coventry never saw us. Victor split our services into clean pages, matched our details everywhere online, and sent clear before and after screenshots showing the jump in local rankings.',
  },
  {
    id: 'rev-seo-09-kirsten',
    name: 'Kirsten Novak',
    role: 'Chiropractic & Sports Injury Clinic · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kirsten Novak',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '10 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'What stood out was how carefully Victor researched what patients actually search for when they have back or neck pain. Adding structured FAQ sections and fixing our local citations helped our clinic appear both in Google search and when people ask AI assistants for a chiropractor in Bristol.',
  },
  {
    id: 'rev-seo-10-oliver',
    name: 'Oliver Grant',
    role: 'Garden Design & Landscaping · Guildford, UK',
    avatar:
      'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Oliver Grant',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '6 reviews · 4 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Before Victor stepped in, our landscaping site had one generic services page and zero mentions of the towns around Surrey we work in. He built clear town and service pages, tidied up our Google profile, and showed us real movement in search results three weeks later.',
  },
  {
    id: 'rev-seo-11-meghan',
    name: 'Meghan O’Sullivan',
    role: 'Independent Optician · Cork, Ireland',
    avatar:
      'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Meghan O’Sullivan',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 26 reviews · 7 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Competing against big high street chains online felt impossible until Victor showed us where the gaps were. He set up our eye test and contact lens pages properly, fixed our schema details, and placed us on trusted directories. Local bookings from Google search rose steadily after the changes settled.',
  },
  {
    id: 'rev-seo-12-benjamin',
    name: 'Benjamin Foster',
    role: '24 Hour Locksmith · Nottingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Benjamin Foster',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '14 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'In locksmith work, if you are not on page 1 or the Google map list, the phone simply does not ring. Victor sorted our Google Business Profile, matched our service areas across directories, and gave us a clean routine for asking happy customers for reviews. Worth every bit of the effort.',
  },
  {
    id: 'rev-seo-13-chloe',
    name: 'Chloe Bennett',
    role: 'Luxury Florist & Wedding Flowers · Oxford, UK',
    avatar:
      'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Chloe Bennett',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '9 reviews · 6 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Victor explained SEO, AEO and GEO in plain English I could actually follow. He rewrote our wedding flower pages around the venues and towns we serve, added buyer FAQs, and sent the follow-up proof a few weeks later showing us ranking right beside established studios.',
  },
  {
    id: 'rev-seo-14-daniel',
    name: 'Daniel Adeyemi',
    role: 'Small Business Accountant · Manchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Daniel Adeyemi',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: 'Local Guide · 17 reviews',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'We wanted local sole traders and limited companies to find us when asking Google or ChatGPT for an accountant in Manchester. Victor organised each accountancy service onto its own page, answered common tax and bookkeeping questions directly on the site, and fixed our web citations. Solid, methodical work.',
  },
  {
    id: 'rev-seo-15-natalie',
    name: 'Natalie Kemp',
    role: 'Domestic & Deep Cleaning Company · Leeds, UK',
    avatar:
      'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Natalie Kemp',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '12 reviews · 2 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Everything was handled remotely over WhatsApp without any fuss. Victor took before screenshots of our end-of-tenancy and regular cleaning searches in Leeds, built out clean local pages and review placement, and sent the after proof three weeks later. Enquiries from Google search now make up most of our new bookings.',
  },
  {
    id: 'rev-seo-16-graham',
    name: 'Graham Bell',
    role: 'Pest Control Specialist · Norwich, UK',
    avatar:
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Graham Bell',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '7 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'People looking for pest control want a trusted local name right away. Victor made sure our business name, phone number and towns matched across every directory AI tools read, and added plain answers to urgent homeowner questions. We now show up strongly in both Google Maps and AI answers.',
  },
  {
    id: 'rev-seo-17-helen',
    name: 'Dr. Helen Mercer',
    role: 'Podiatry & Foot Health Clinic · Exeter, UK',
    avatar:
      'https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Dr. Helen Mercer',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: 'Local Guide · 23 reviews · 4 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'I appreciated that Victor never promised overnight magic and instead walked us through the exact 8-step setup. Within four weeks of updating our clinic pages, FAQs and Google Business Profile, our after report showed clear page 1 positions for our core foot health treatments in Exeter.',
  },
  {
    id: 'rev-seo-18-kieran',
    name: 'Kieran Walsh',
    role: 'Loft Conversions & Home Extensions · Cambridge, UK',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kieran Walsh',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '11 reviews · 3 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our website had photos of past extensions, but Google was barely indexing us for Cambridge or nearby villages. Victor structured our project pages, answered common planning and timeline questions clearly, and sorted our business listings. We have already quoted three jobs that started from a Google search.',
  },
  {
    id: 'rev-seo-19-martin',
    name: 'Martin Lindholm',
    role: 'Plumbing, Boilers & Underfloor Heating · Southampton, UK',
    avatar:
      'https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3771807/pexels-photo-3771807.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Martin Lindholm',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: 'Local Guide · 18 reviews',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Dealing directly with Victor instead of an account manager who passes your work off was refreshing. He fixed our Google Business Profile, built clean pages for boiler servicing and underfloor heating, and followed up with the after screenshots right on schedule.',
  },
  {
    id: 'rev-seo-20-ross',
    name: 'Ross MacLeod',
    role: 'Carpet & Upholstery Cleaning · Aberdeen, UK',
    avatar:
      'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Ross MacLeod',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '9 reviews · 1 photo',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Simple, honest SEO and AI search setup that actually delivered visible results. Before Victor worked on our site we were buried on page 3 for carpet cleaning in Aberdeen. Now we sit on page 1, our reviews show neatly on the site, and customers mention seeing us recommended in Google AI answers.',
  },
  {
    id: 'rev-seo-21-amanda',
    name: 'Amanda Price',
    role: 'Laser Hair Removal Clinic · Leicester, UK',
    avatar:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Amanda Price',
    rating: 5,
    timeAgo: '5 days ago',
    reviewCountLabel: 'Local Guide · 20 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'We opened a second treatment room in Leicester and needed local Google visibility fast without wasting money on ads that stop the day you pause them. Victor built separate treatment pages, wrote clear patient Q&As, and tightened up our Google Business Profile. Bookings from Google search grew noticeably inside a month.',
  },
  {
    id: 'rev-seo-22-callum',
    name: 'Callum Reid',
    role: 'Solar Panel & EV Charger Installer · Derby, UK',
    avatar:
      'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Callum Reid',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '12 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Homeowners ask very specific questions about EV chargers and battery storage before calling anyone. Victor turned those exact questions into clean FAQ sections on our town pages and fixed our inconsistent directory profiles. Now Perplexity and Google AI Overview cite our company name for Derby searches.',
  },
  {
    id: 'rev-seo-23-evelyn',
    name: 'Evelyn Brooks',
    role: 'Family Law Solicitor · Cheltenham, UK',
    avatar:
      'https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Evelyn Brooks',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '16 reviews · 2 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our firm had a smart-looking site that nobody could find unless they already knew our name. Victor mapped out individual pages for each area of family law we handle, aligned our citations across trusted legal directories, and delivered clear before and after proof three weeks later.',
  },
  {
    id: 'rev-seo-24-shaun',
    name: 'Shaun Gallagher',
    role: 'Tree Surgeon & Arborist · Harrogate, UK',
    avatar:
      'https://images.unsplash.com/photo-1562788869-4ed32648eb72?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Shaun Gallagher',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 25 reviews · 9 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Straightforward from the first WhatsApp message. Victor showed me where my tree surgery business was invisible around Harrogate and Knaresborough, fixed our Google Maps categories and service areas, and set up dedicated town pages. We are now getting regular quote requests straight from Google.',
  },
  {
    id: 'rev-seo-25-jasmine',
    name: 'Jasmine Kaur',
    role: 'Cosmetic Dentist · Wolverhampton, UK',
    avatar:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Jasmine Kaur',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '14 reviews · 3 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Patients searching for composite bonding and Invisalign in Wolverhampton used to see national chains ahead of our independent practice. Victor restructured our treatment pages with plain answers and structured schema. Within a month we climbed onto page 1 and began showing in AI recommendations.',
  },
  {
    id: 'rev-seo-26-wayne',
    name: 'Wayne Turner',
    role: 'Commercial & Domestic Plumber · Hull, UK',
    avatar:
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Wayne Turner',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'I had paid an agency before and never got a single straight answer on what they actually changed. Victor showed me the before search results, walked through every page and listing he fixed, and followed up with the after screenshots four weeks later. Proper honest work.',
  },
  {
    id: 'rev-seo-27-claire-m',
    name: 'Claire MacIntyre',
    role: 'Veterinary Physiotherapy Practice · Perth, UK',
    avatar:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Claire MacIntyre',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '11 reviews · 4 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Pet owners searching for hydrotherapy and canine physio rarely browse past the top few Google results. Victor set up clean pages for each treatment, placed our business facts consistently across trusted directories, and added buyer FAQs. Referrals and self-bookings from Google have both grown.',
  },
  {
    id: 'rev-seo-28-jason',
    name: 'Jason Holloway',
    role: 'Driveway & Patio Paving · Peterborough, UK',
    avatar:
      'https://images.unsplash.com/photo-1590086782792-42dd2350140d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Jason Holloway',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 18 reviews',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our block paving and resin driveway jobs used to come almost purely from leaflet drops. After Victor completed the Google visibility setup and reviews routine, we started ranking in the map pack across Peterborough and nearby market towns. Best move we made this year.',
  },
  {
    id: 'rev-seo-29-victoria',
    name: 'Victoria Spence',
    role: 'Private Midwife & Antenatal Clinic · Winchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1557296387-5358ad7997bb?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Victoria Spence',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '8 reviews · 1 photo',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Expectant parents ask Google and ChatGPT very detailed questions before booking private care. Victor helped turn my clinical notes into warm, clear page copy and structured FAQs. Within weeks we started appearing directly in answer boxes for Winchester and Hampshire searches.',
  },
  {
    id: 'rev-seo-30-mohammed',
    name: 'Mohammed Siddiqui',
    role: 'Air Conditioning & Heat Pump Engineer · Luton, UK',
    avatar:
      'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Mohammed Siddiqui',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '13 reviews · 2 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Victor cleaned up our old website pages, separated domestic air conditioning from commercial heat pump installs, and sorted our Google Business Profile across Bedfordshire and Hertfordshire. The before and after comparison made the improvement crystal clear.',
  },
  {
    id: 'rev-seo-31-rebecca',
    name: 'Rebecca Dawson',
    role: 'Wedding Videographer · Lake District, UK',
    avatar:
      'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Rebecca Dawson',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: 'Local Guide · 22 reviews · 8 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Because my site was mostly embedded films, search engines had almost nothing to read. Victor wrote tasteful venue guides and booking FAQs that matched my voice and added proper schema markup. Enquiries for Lake District weddings started coming straight through organic search.',
  },
  {
    id: 'rev-seo-32-paul',
    name: 'Paul Jennings',
    role: 'Independent Mortgage Broker · Chester, UK',
    avatar:
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Paul Jennings',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '10 reviews',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'First-time buyers in Chester constantly ask AI tools and Google who to speak to for mortgage advice. Victor organised separate pages for remortgages, buy-to-let and first-time buyers, fixed our directory entries, and showed us moving onto page 1 in the follow-up check.',
  },
  {
    id: 'rev-seo-33-tessa',
    name: 'Tessa Van Der Berg',
    role: 'Holistic Skin & Facial Studio · Bournemouth, UK',
    avatar:
      'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tessa Van Der Berg',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '15 reviews · 5 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Victor took the time to understand every facial treatment we offer and how local clients actually describe their skin concerns. Having clear treatment pages, Google Business Profile updates and a steady review routine put us right at the top of Bournemouth map searches.',
  },
  {
    id: 'rev-seo-34-alistair',
    name: 'Alistair McKenzie',
    role: 'Window & Conservatory Installer · Inverness, UK',
    avatar:
      'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Alistair McKenzie',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: 'Local Guide · 19 reviews',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'We cover a wide patch across the Highlands and our old site only mentioned Inverness once in the footer. Victor built clean location and product pages for double glazing and doors, sorted our business citations, and proved the jump in visibility three weeks later.',
  },
  {
    id: 'rev-seo-35-megan-l',
    name: 'Megan Lindley',
    role: 'Private Speech Therapist · Sheffield, UK',
    avatar:
      'https://images.unsplash.com/photo-1619895862022-09114b41f16f?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Megan Lindley',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '7 reviews · 1 photo',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Parents looking for private speech therapy need clear, reassuring answers straight away. Victor structured our service pages and FAQ answers with care and fixed our local listings. New family enquiries from Google and ChatGPT have made a real difference to our waiting list.',
  },
  {
    id: 'rev-seo-36-nathan',
    name: 'Nathaniel Cole',
    role: 'Kitchen & Bathroom Fitter · Plymouth, UK',
    avatar:
      'https://images.unsplash.com/photo-1628157588553-5eeea00af15c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Nathaniel Cole',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '12 reviews · 4 photos',
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Very easy to deal with and zero fluff. Victor checked why our bathroom fitting site was stuck on page 2 in Plymouth, rebuilt our service and town structure, and walked me through asking past clients for Google reviews. Four weeks on we were sitting right in the top map spots.',
  },
  {
    id: 'rev-seo-37-siobhan',
    name: 'Siobhan Gallagher',
    role: 'Osteopathy & Back Care Clinic · Belfast, UK',
    avatar:
      'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Siobhan Gallagher',
    rating: 5,
    timeAgo: '5 months ago',
    reviewCountLabel: 'Local Guide · 28 reviews · 6 photos',
    isLocalGuide: true,
    serviceSlug: 'google-visibility',
    serviceLabel: 'Google Visibility (SEO, AEO & GEO)',
    text: 'Our clinic had strong word of mouth but almost no presence in local search or AI answers. Victor carried out the full SEO, AEO and GEO setup, matched all our clinic facts across directories, and sent clear before and after screenshots. Patients now mention finding us via Google AI Overview every week.',
  },

  // AI Video Ads & Reels - 9 more reviews (12 total)
  {
    id: 'rev-vid-04-maya',
    name: 'Maya Deshmukh',
    role: 'Artisan Candle Brand Founder · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Maya Deshmukh',
    rating: 5,
    timeAgo: '6 days ago',
    reviewCountLabel: '10 reviews · 3 photos',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'I sent Victor six still photos of our autumn soy candles and a short note about the scents. He turned them into a warm story-style advert that looked like a proper mini film, with natural pacing and clean captions ready for Instagram Reels.',
  },
  {
    id: 'rev-vid-05-owen',
    name: 'Owen McCarthy',
    role: 'Estate Agent Director · Cardiff, UK',
    avatar:
      'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Owen McCarthy',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 17 reviews',
    isLocalGuide: true,
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'Victor made a sharp vertical property listing video from our existing listing photographs without us having to send a videographer out. Both the seller and prospective buyers loved how polished it looked on Instagram and Facebook.',
  },
  {
    id: 'rev-vid-06-carmen',
    name: 'Carmen Delgado',
    role: 'Fantasy & Thriller Novelist · Madrid, Spain',
    avatar:
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Carmen Delgado',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '9 reviews · 2 photos',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'The motion graphics book trailer Victor built for my novel launch exceeded every expectation. Dark atmospheric pacing, crisp title typography, and sound design that hooked readers on TikTok in the first two seconds.',
  },
  {
    id: 'rev-vid-07-devon',
    name: 'Devon Carter',
    role: 'Coffee Roastery Co-Founder · Seattle, WA',
    avatar:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Devon Carter',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '14 reviews',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'We wanted a punchy 60-second brand advert for our cold brew launch without hiring a production crew. Victor handled the script hook, voiceover, visuals and captions completely remotely. Super responsive on WhatsApp and delivered ahead of our launch day.',
  },
  {
    id: 'rev-vid-08-zara',
    name: 'Zara Ibrahim',
    role: 'Modest Fashion Label Owner · Birmingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Zara Ibrahim',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 21 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'I never felt comfortable speaking to camera, which held our seasonal drops back. Victor took our lookbook photos and produced three vertical promotional Reels with a clear presenter explaining fabric quality and sizing. Our click-throughs jumped straight away.',
  },
  {
    id: 'rev-vid-09-luke',
    name: 'Luke Henderson',
    role: 'Sailing Charter Operator · Cornwall, UK',
    avatar:
      'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Luke Henderson',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '8 reviews · 4 photos',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'We sent Victor rough phone clips from our summer trips and he cut them into a fast, high-energy charter trailer with tight pacing and clear text overlays. Guests keep mentioning the trailer when booking.',
  },
  {
    id: 'rev-vid-10-hannah-b',
    name: 'Hannah Boateng',
    role: 'Nails & Aesthetics Studio · Chelmsford, UK',
    avatar:
      'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Hannah Boateng',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '11 reviews',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'Victor created a festive gift card trailer for our salon right before the holiday rush. No filming on our side, gorgeous warm lighting, and delivered in vertical format ready for Instagram Stories and Reels.',
  },
  {
    id: 'rev-vid-11-andre',
    name: 'Andre Laurent',
    role: 'Supplement & Wellness Brand · Montreal, Canada',
    avatar:
      'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Andre Laurent',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '16 reviews · 2 photos',
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'Fast turnaround and clean storytelling. Victor built a talking presenter Q&A advert answering the top three questions buyers ask about our magnesium blend. The captions and pacing held viewers all the way to the end.',
  },
  {
    id: 'rev-vid-12-melissa',
    name: 'Melissa Vance',
    role: 'Homeware Online Seller · Melbourne, Australia',
    avatar:
      'https://images.unsplash.com/photo-1541101767792-f9b2b1c4f127?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Melissa Vance',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: 'Local Guide · 19 reviews',
    isLocalGuide: true,
    serviceSlug: 'ai-video-ads',
    serviceLabel: 'AI Video Ads & Reels',
    text: 'Working across time zones was effortless. I shared our store link and product shots, Victor delivered a crisp AI video advert that looked studio-shot, and we ran it straight away on Instagram and TikTok.',
  },

  // Store Setup & Fixes - 10 more reviews (12 total)
  {
    id: 'rev-store-03-kayla',
    name: 'Kayla Simmons',
    role: 'Digital Template Seller (Stan Store) · Atlanta, GA',
    avatar:
      'https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kayla Simmons',
    rating: 5,
    timeAgo: '5 days ago',
    reviewCountLabel: '13 reviews · 2 photos',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'I had six digital products crammed onto my Stan Store in random order and could not figure out why clicks were not turning into orders. Victor did the free first check, showed me how confusing the layout felt to a new visitor, and fixed the product flow and descriptions cleanly.',
  },
  {
    id: 'rev-store-04-ethan',
    name: 'Ethan Brooks',
    role: 'Notion Systems Creator (Gumroad) · Chicago, IL',
    avatar:
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Ethan Brooks',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 20 reviews',
    isLocalGuide: true,
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Victor reviewed my Gumroad pages like a real first-time buyer. He trimmed the waffle from my product descriptions, put what buyers actually receive right at the top, and aligned my bio wording with my lead magnet. Conversion picked up within days.',
  },
  {
    id: 'rev-store-05-brianna',
    name: 'Brianna Clarke',
    role: 'Faceless Wellness Creator (Beacons) · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1592621385612-4d7129426394?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Brianna Clarke',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'The free first store check was genuinely helpful with zero hard sell. Victor spotted that my Instagram bio promised a free starter checklist that was hidden below four paid items on Beacons. Reordering the store and tightening the welcome message immediately lifted opt-ins.',
  },
  {
    id: 'rev-store-06-marcus-j',
    name: 'Marcus Jenkins',
    role: 'Audio Presets Seller (Gumroad) · Nashville, TN',
    avatar:
      'https://images.unsplash.com/photo-1583864697784-a0efc8379f70?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Marcus Jenkins',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '11 reviews · 1 photo',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'My Reels brought steady traffic into Gumroad, but buyers kept messaging asking basic questions that should have been clear on the page. Victor rewrote the product copy in plain English and fixed the store structure so people understand the offer straight away.',
  },
  {
    id: 'rev-store-07-aisha',
    name: 'Aisha Mohammed',
    role: 'Study Guides Seller (Stan Store) · Birmingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Aisha Mohammed',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Victor walked me through my Stan Store top to bottom on WhatsApp. Putting my free revision sample right at the top leading neatly into my paid bundle made the whole page feel trustworthy and clear. First paid orders came in two days later.',
  },
  {
    id: 'rev-store-08-tyler',
    name: 'Tyler Reed',
    role: 'Fitness Ebook Creator (Stan Store) · Denver, CO',
    avatar:
      'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tyler Reed',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 24 reviews · 3 photos',
    isLocalGuide: true,
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Honest, practical store advice without buzzwords. Victor fixed my bio-to-store match, reordered my workout guides logically, and helped optimise the page wording so Google actually picks up my store too.',
  },
  {
    id: 'rev-store-09-sienna',
    name: 'Sienna Ross',
    role: 'Canva Templates Creator (Beacons) · Sydney, Australia',
    avatar:
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Sienna Ross',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '12 reviews',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'I was close to giving up on my faceless page because link clicks were not converting. Victor pointed out three simple blockers on my Beacons store during the free check and fixed all of them neatly. Now my store finally matches the quality of my Reels.',
  },
  {
    id: 'rev-store-10-kyle',
    name: 'Kyle Bennett',
    role: 'Digital Planner Seller (Gumroad) · Vancouver, Canada',
    avatar:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kyle Bennett',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '7 reviews',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Fast, thoughtful review of my entire Gumroad storefront. Victor rewrote my product titles and bullets around buyer outcomes rather than technical features, and tidied up the welcome message. Very glad I reached out.',
  },
  {
    id: 'rev-store-11-jade',
    name: 'Jade Holloway',
    role: 'Parenting Guides Seller (Stan Store) · Liverpool, UK',
    avatar:
      'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Jade Holloway',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '10 reviews · 2 photos',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Victor explained everything clearly without making me feel silly for missing obvious things. He fixed my Stan Store layout, connected my free guide properly into my main product, and checked how it reads on mobile.',
  },
  {
    id: 'rev-store-12-emeka',
    name: 'Emeka Nwosu',
    role: 'Side-Hustle Playbooks Seller (Beacons) · Lagos, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3771807/pexels-photo-3771807.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Emeka Nwosu',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '15 reviews',
    serviceSlug: 'store-fixes',
    serviceLabel: 'Store Setup & Fixes',
    text: 'Before Victor audited my Beacons page, visitors had to scroll past five unrelated links just to find my main guide. He rebuilt the hierarchy, rewrote the offer copy cleanly, and the difference in buyer replies was immediate.',
  },

  // Social Media Management - 10 more reviews (12 total)
  {
    id: 'rev-soc-03-hannah-w',
    name: 'Hannah Whitaker',
    role: 'Artisan Bakery Owner · Bath, UK',
    avatar:
      'https://images.unsplash.com/photo-1611432579699-484f7990b127?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Hannah Whitaker',
    rating: 5,
    timeAgo: '4 days ago',
    reviewCountLabel: 'Local Guide · 19 reviews · 6 photos',
    isLocalGuide: true,
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Baking from 4am meant our Instagram and Facebook were always an afterthought. Victor plans our whole monthly calendar in advance, writes warm captions, and turns our simple counter photos into crisp Reels and stories. Customers regularly come in mentioning posts they saw that morning.',
  },
  {
    id: 'rev-soc-04-samir',
    name: 'Samir Patel',
    role: 'Independent Coffee Shop Owner · Watford, UK',
    avatar:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Samir Patel',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '11 reviews · 3 photos',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'I love that nothing ever goes live without my quick approval on WhatsApp. Victor keeps our Instagram, Facebook and TikTok consistent every single week and sends a straightforward monthly report showing what brought in local engagement.',
  },
  {
    id: 'rev-soc-05-claire-f',
    name: 'Claire Foster',
    role: 'Pilates & Reformer Studio · Cheltenham, UK',
    avatar:
      'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Claire Foster',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Our studio feed used to look scattered and we would vanish for three weeks whenever classes got busy. Victor brought complete consistency with planned posts, stories, researched local hashtags and short Reels. New class enquiries through DMs have been steady.',
  },
  {
    id: 'rev-soc-06-marcus-t',
    name: 'Marcus Thompson',
    role: 'Barber Shop Founder · Nottingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Marcus Thompson',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '14 reviews · 4 photos',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'We just drop our haircut photos and short clips into a shared folder and Victor handles the rest: captions, hashtags, Reels edits and scheduling across Instagram and TikTok. Takes hours of stress off my plate every week.',
  },
  {
    id: 'rev-soc-07-olivia',
    name: 'Olivia Hart',
    role: 'Interior Styling Studio · Edinburgh, UK',
    avatar:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Olivia Hart',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 23 reviews · 7 photos',
    isLocalGuide: true,
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Victor matched our brand tone immediately. Every caption reads naturally rather than robotic, the monthly content calendar keeps our launches organised, and our Instagram grid finally looks cohesive and calm.',
  },
  {
    id: 'rev-soc-08-kofi',
    name: 'Kofi Mensah-Bonsu',
    role: 'Afro-Fusion Restaurant Owner · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kofi Mensah-Bonsu',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '16 reviews · 5 photos',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Since Victor started managing our Instagram and TikTok, weekend table bookings from social media have picked up noticeably. He plans around our special menu nights and delivers crisp Reels and stories without us having to chase.',
  },
  {
    id: 'rev-soc-09-isabelle',
    name: 'Isabelle Moreau',
    role: 'Handmade Jewellery Maker · Lyon, France',
    avatar:
      'https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Isabelle Moreau',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'I wanted to spend my time at the workbench, not worrying about what to post every day. Victor handles our content calendar, Reels, hashtags and monthly summary reliably and thoughtfully.',
  },
  {
    id: 'rev-soc-10-brent',
    name: 'Brenton Cole',
    role: 'Personal Training Studio · Brisbane, Australia',
    avatar:
      'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Brenton Cole',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '12 reviews',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Clear communication, reliable posting schedule and real monthly reporting you can read in two minutes. Working remotely with Victor has been smoother than local freelancers we tried before.',
  },
  {
    id: 'rev-soc-11-grace',
    name: 'Grace Osei',
    role: 'Hair Extension & Wig Brand · Manchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1560365163-3e8d64e762ef?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Grace Osei',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: 'Local Guide · 18 reviews · 2 photos',
    isLocalGuide: true,
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Our Instagram and TikTok finally look like an established brand. Victor plans educational hair care posts alongside product Reels and stories, and always checks in ahead of every new month.',
  },
  {
    id: 'rev-soc-12-peter',
    name: 'Peter Lindqvist',
    role: 'Boutique Guest House Owner · York, UK',
    avatar:
      'https://images.unsplash.com/photo-1563237023-b1e970526dcb?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Peter Lindqvist',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '10 reviews · 4 photos',
    serviceSlug: 'social-media-management',
    serviceLabel: 'Social Media Management',
    text: 'Consistent, tasteful social media management for our guest house across Facebook and Instagram. Victor highlights local seasonal events and room availability cleanly, bringing direct bookings without third-party commission.',
  },

  // Website & App Design - 10 more reviews (12 total)
  {
    id: 'rev-web-03-hannah-r',
    name: 'Hannah Reynolds',
    role: 'Sports Massage Therapist · Guildford, UK',
    avatar:
      'https://images.unsplash.com/photo-1620228885847-9eab2a1adddc?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Hannah Reynolds',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '11 reviews · 2 photos',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Victor rebuilt our slow template site into a clean, fast website with separate pages for deep tissue, sports recovery and injury rehab. Everything was written in plain buyer English with proper schema from day one, and it looks brilliant on mobile.',
  },
  {
    id: 'rev-web-04-stuart-h',
    name: 'Stuart Hughes',
    role: 'Electrical Contractor · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Stuart Hughes',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 20 reviews',
    isLocalGuide: true,
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Instead of a bloated site full of stock fluff, Victor designed a crisp trade website with one page per service and wired our quote form through n8n straight to our email and WhatsApp. Every enquiry now arrives neatly formatted.',
  },
  {
    id: 'rev-web-05-nicole',
    name: 'Nicole Freeman',
    role: 'Executive Coach · Toronto, Canada',
    avatar:
      'https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Nicole Freeman',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Victor turned my messy notes into a calm, authoritative website with clear service pages and a client onboarding flow. He built it so both Google and AI search tools can read and summarise my services accurately.',
  },
  {
    id: 'rev-web-06-ibrahim',
    name: 'Ibrahim Musa',
    role: 'Logistics & Courier Founder · Abuja, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Ibrahim Musa',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '14 reviews · 3 photos',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'We needed a fast website plus a simple pickup request web app for business customers. Victor built both cleanly, connected the dispatch sheet via n8n automation, and walked our team through how everything runs.',
  },
  {
    id: 'rev-web-07-claire-b',
    name: 'Claire Bradley',
    role: 'Dog Grooming & Daycare Owner · Kent, UK',
    avatar:
      'https://images.unsplash.com/photo-1584999734482-0361aecad844?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Claire Bradley',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '12 reviews · 5 photos',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Our old website broke on phones and customers kept calling just to ask our opening hours. Victor redesigned the entire site with clear service pages, buyer FAQs and an easy WhatsApp booking button. Super clean and fast.',
  },
  {
    id: 'rev-web-08-tom',
    name: 'Tomislav Kovač',
    role: 'SaaS Micro-Founder · Berlin, Germany',
    avatar:
      'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tomislav Kovač',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: 'Local Guide · 17 reviews',
    isLocalGuide: true,
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Sharp visual taste and strong technical execution. Victor built our product landing pages with proper structured data, clean typography, and an automated n8n waitlist workflow. Zero wasted time.',
  },
  {
    id: 'rev-web-09-sandra',
    name: 'Sandra Okafor',
    role: 'Catering & Events Company · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Sandra Okafor',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '10 reviews · 2 photos',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Victor built separate pages for our wedding, corporate and private party catering plus a neat quote request form. Clients regularly compliment how clear and easy the site is to browse on their phones.',
  },
  {
    id: 'rev-web-10-neil',
    name: 'Neil Drummond',
    role: 'Architectural Technician · Glasgow, UK',
    avatar:
      'https://images.unsplash.com/photo-1546456073-92b9f0a8d413?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Neil Drummond',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Exactly what a small service business needs: a fast, clean website structured around the exact planning and drawing services homeowners search for. Direct communication with Victor from kickoff to launch.',
  },
  {
    id: 'rev-web-11-rachel-d',
    name: 'Rachel Douglas',
    role: 'Private Tutoring Centre · Milton Keynes, UK',
    avatar:
      'https://images.unsplash.com/photo-1605462863863-10d9e47e15ee?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Rachel Douglas',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '13 reviews · 1 photo',
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Parents can now see our maths, English and 11+ tuition pages clearly without hunting through PDFs. Victor also connected our assessment booking form to our spreadsheet automatically using n8n.',
  },
  {
    id: 'rev-web-12-richard',
    name: 'Richard Palmer',
    role: 'Property Maintenance Firm · Exeter, UK',
    avatar:
      'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Richard Palmer',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: 'Local Guide · 15 reviews',
    isLocalGuide: true,
    serviceSlug: 'website-design',
    serviceLabel: 'Website & App Design',
    text: 'Our website redesign was completed on time with zero headaches. Clean layout, proper search structure on every service page, and instant WhatsApp enquiry buttons that actually bring in local jobs.',
  },

  // Graphics Design & Flyers - 9 more reviews (12 total)
  {
    id: 'rev-gfx-04-tunde',
    name: 'Tunde Balogun',
    role: 'Afrobeats Event Promoter · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tunde Balogun',
    rating: 5,
    timeAgo: '5 days ago',
    reviewCountLabel: 'Local Guide · 21 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Victor nailed our club night flyer on the very first draft. Bold lighting, sharp DJ cutouts, and date and ticket info that reads clearly even on a small phone screen. Delivered both print and Instagram sizes quickly.',
  },
  {
    id: 'rev-gfx-05-blessing',
    name: 'Blessing Uche',
    role: 'Hair Salon & Braiding Studio · Manchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Blessing Uche',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '9 reviews · 3 photos',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Our salon promo flyers and booking graphics look so clean and upscale now. Victor chose colours and fonts that made our brand look twice as established, and clients keep sharing the flyer on WhatsApp status.',
  },
  {
    id: 'rev-gfx-06-kevin',
    name: 'Kevin O’Reilly',
    role: 'Independent Pharmacy Owner · Dublin, Ireland',
    avatar:
      'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Kevin O’Reilly',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '12 reviews',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'We needed trustworthy, legible print posters and social graphics for our seasonal vaccination and health check services. Victor delivered a clean, reassuring design with crisp hierarchy and zero clutter.',
  },
  {
    id: 'rev-gfx-07-funke',
    name: 'Funke Adewale',
    role: 'Real Estate Agency Manager · Lagos, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1576558656222-ba66febe3dec?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Funke Adewale',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 18 reviews · 4 photos',
    isLocalGuide: true,
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Our property launch flyers used to look overcrowded. Victor redesigned our estate sales graphics with sharp architecture framing, luxury typography and clear contact callouts. Inquiries from Instagram ads improved straight away.',
  },
  {
    id: 'rev-gfx-08-marcus-p',
    name: 'Marcus Phillips',
    role: 'Strength & Conditioning Gym · Birmingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Marcus Phillips',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '10 reviews · 2 photos',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Ordered membership campaign flyers and social media ad graphics for our January push. High-impact photo compositing, punchy headline contrast, and print-ready files delivered right on time.',
  },
  {
    id: 'rev-gfx-09-esther',
    name: 'Esther Mensah',
    role: 'Travel & Tour Agency Founder · Accra, Ghana',
    avatar:
      'https://images.unsplash.com/photo-1609010697446-11f2155278f0?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Esther Mensah',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '14 reviews · 3 photos',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Victor designed our holiday package flyers and WhatsApp broadcast graphics. Every destination photo looked vibrant and all flight and booking details stayed super easy to read on mobile.',
  },
  {
    id: 'rev-gfx-10-darren',
    name: 'Darren Walsh',
    role: 'Electronics & Gadget Store · Leeds, UK',
    avatar:
      'https://images.unsplash.com/photo-1553267751-1c148a7280a1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Darren Walsh',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '8 reviews',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Our Black Friday sale flyer stood out from every other local shop promo in our town. Clean product placement, strong contrast, and fast turnaround when we needed a last-minute tweak.',
  },
  {
    id: 'rev-gfx-11-dr-kenneth',
    name: 'Dr. Kenneth Osei-Mensah',
    role: 'Private Sixth Form & Academy · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Dr. Kenneth Osei-Mensah',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: 'Local Guide · 16 reviews',
    isLocalGuide: true,
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'We commissioned open-day posters and back-to-school admission flyers from Victor. The layouts felt warm, academic and trustworthy to parents, and printed crisply in both A3 and A5.',
  },
  {
    id: 'rev-gfx-12-pauline',
    name: 'Pauline Carter',
    role: 'Laundry & Dry Cleaning Service · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Pauline Carter',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '11 reviews · 1 photo',
    serviceSlug: 'graphics-design',
    serviceLabel: 'Graphics Design & Flyers',
    text: 'Fresh, spotless leaflet and social media flyer designs for our pickup and delivery laundry service. Victor organised our turnaround times and contact details cleanly so customers could book in seconds.',
  },

  // Shopify Store Services - 20 reviews
  {
    id: 'rev-shop-01-amelia',
    name: 'Amelia Thornton',
    role: 'Natural Skincare Shopify Store · Manchester, UK',
    avatar:
      'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Amelia Thornton',
    rating: 5,
    timeAgo: '3 days ago',
    reviewCountLabel: 'Local Guide · 19 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'I was stuck trying to build my first Shopify store on my own for months. Victor set up the entire theme, menus, delivery and returns pages, and policy pages properly from the start, then organised all 24 skincare products into clean collections so I could open with confidence.',
  },
  {
    id: 'rev-shop-02-marcus-v',
    name: 'Marcus Vance',
    role: 'Outdoor Gear Shopify Owner · Portland, OR',
    avatar:
      'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Marcus Vance',
    rating: 5,
    timeAgo: '5 days ago',
    reviewCountLabel: '14 reviews · 3 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Our Shopify store was getting clicks from social media but almost zero checkouts. Victor ran a thorough store audit from a buyer perspective and listed every gap in plain English. Once he fixed our delivery info, product descriptions and checkout settings, completed orders picked up straight away.',
  },
  {
    id: 'rev-shop-03-leila',
    name: 'Leila Haddad',
    role: 'Home Fragrance Shopify Brand · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Leila Haddad',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: '11 reviews · 2 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Victor gave our Shopify homepage and product pages a complete makeover so the store actually feels calm, trustworthy and easy to browse on a phone. He also set up our welcome and abandoned cart emails, which recovered four unfinished orders in the very first fortnight.',
  },
  {
    id: 'rev-shop-04-connor',
    name: 'Connor Gallagher',
    role: 'Specialty Tea Shopify Store · Dublin, Ireland',
    avatar:
      'https://images.unsplash.com/photo-1512484776495-a09d92e87c3b?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Connor Gallagher',
    rating: 5,
    timeAgo: '1 week ago',
    reviewCountLabel: 'Local Guide · 22 reviews',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'We had never set up Search Console or Google Merchant Center properly, so our loose leaf teas were invisible on Google. Victor checked our sitemap, rewrote our product and collection pages around how buyers search, and got our free Google shopping listings live.',
  },
  {
    id: 'rev-shop-05-yemi',
    name: 'Yemi Adesina',
    role: 'African Print Fashion Shopify Store · Lagos, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Yemi Adesina',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '16 reviews · 4 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Working remotely with Victor on WhatsApp was effortless. He rebuilt our Shopify navigation, added clear international shipping and sizing answers, and turned our product photos into short Reels for Instagram and TikTok that brought in overseas buyers.',
  },
  {
    id: 'rev-shop-06-dylan',
    name: 'Dylan Brooks',
    role: 'Pet Accessories Shopify Store · Austin, TX',
    avatar:
      'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Dylan Brooks',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Our product titles were all supplier codes and messy descriptions. Victor rewrote over forty product listings the way dog owners actually read and search, organised our collections logically, and added FAQ sections so Google AI and ChatGPT understand what we sell.',
  },
  {
    id: 'rev-shop-07-claire-w',
    name: 'Claire Willoughby',
    role: 'Baby Clothing Shopify Boutique · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Claire Willoughby',
    rating: 5,
    timeAgo: '2 weeks ago',
    reviewCountLabel: 'Local Guide · 25 reviews · 6 photos',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Victor handles our ongoing Shopify updates every week now: new seasonal uploads, collection banners and description tweaks. Having someone reliable who knows the store inside out means I can focus on packing orders and sourcing stock.',
  },
  {
    id: 'rev-shop-08-henrik',
    name: 'Henrik Solberg',
    role: 'Minimalist Leather Goods Shopify Store · Oslo, Norway',
    avatar:
      'https://images.unsplash.com/photo-1522556189639-b150ed9c4330?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Henrik Solberg',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '12 reviews · 2 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'We wanted our Shopify store to be recommended when shoppers ask ChatGPT or Google AI for handmade leather wallets in Europe. Victor built clear buyer FAQ structures on our store and cleaned up our collection SEO. Within a month we started seeing organic search traffic climb.',
  },
  {
    id: 'rev-shop-09-simone',
    name: 'Simone Baptiste',
    role: 'Curly Hair Care Shopify Brand · Toronto, Canada',
    avatar:
      'https://images.unsplash.com/photo-1554727242-741c14fa561c?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Simone Baptiste',
    rating: 5,
    timeAgo: '3 weeks ago',
    reviewCountLabel: '10 reviews · 3 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Before Victor redesigned our store, our homepage looked cramped and customers kept messaging to ask about shipping times and ingredients. He rebuilt the layout cleanly, surfaced delivery and returns details clearly, and made the product pages genuinely enjoyable to shop.',
  },
  {
    id: 'rev-shop-10-gavin',
    name: 'Gavin McLeod',
    role: 'Coffee Equipment Shopify Store · Edinburgh, UK',
    avatar:
      'https://images.unsplash.com/photo-1519764622345-23439dd774f7?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Gavin McLeod',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 18 reviews',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'No agency runaround, just direct work with Victor from day one. He checked our Search Console indexing errors, fixed broken collection links, connected Google Merchant Center free listings, and showed us every step clearly.',
  },
  {
    id: 'rev-shop-11-freya',
    name: 'Freya Lindstrom',
    role: 'Ceramic Tableware Shopify Store · Melbourne, Australia',
    avatar:
      'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Freya Lindstrom',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '8 reviews · 4 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Victor launched my new Shopify store from zero while I was still glazing my first collection. Theme, pages, shipping zones, returns policy, and product listings were all sorted cleanly. When I opened the link on Instagram, my first orders went through without a single hitch.',
  },
  {
    id: 'rev-shop-12-tariq-k',
    name: 'Tariq Khan',
    role: 'Gym Apparel Shopify Brand · Birmingham, UK',
    avatar:
      'https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Tariq Khan',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: '15 reviews · 2 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'We used Victor for both Shopify conversion fixes and short product Reels made from our studio shots. Tidying up our checkout trust cues, welcome emails and abandoned cart follow-ups made our TikTok traffic convert much better.',
  },
  {
    id: 'rev-shop-13-naomi',
    name: 'Naomi Brooks',
    role: 'Fine Jewellery Shopify Store · Leeds, UK',
    avatar:
      'https://images.unsplash.com/photo-1526413232644-8a40f03cc03b?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Naomi Brooks',
    rating: 5,
    timeAgo: '1 month ago',
    reviewCountLabel: 'Local Guide · 20 reviews · 5 photos',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Selling jewellery online depends completely on buyer trust. Victor audited every page of our Shopify store, improved our ring sizing and returns explanations, and rewrote our product copy cleanly. Shoppers spend far longer browsing and check out with fewer questions.',
  },
  {
    id: 'rev-shop-14-lucas',
    name: 'Lucas Meyer',
    role: 'Desk Accessories Shopify Store · Amsterdam, Netherlands',
    avatar:
      'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/834863/pexels-photo-834863.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Lucas Meyer',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '13 reviews',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Our store had decent products but almost zero visibility outside paid ads. Victor optimised our collection titles, checked our Shopify sitemap in Google Search Console, and added clear buyer Q&As. Organic clicks from Google search have grown steadily since.',
  },
  {
    id: 'rev-shop-15-hannah-c',
    name: 'Hannah Callaghan',
    role: 'Eco Kitchen Goods Shopify Store · Cardiff, UK',
    avatar:
      'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Hannah Callaghan',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: '11 reviews · 1 photo',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'I used to dread adding new seasonal collections because the store always looked misaligned afterwards. Victor redesigned our Shopify template cleanly and now helps with regular product uploads and updates so everything stays sharp.',
  },
  {
    id: 'rev-shop-16-samuel-d',
    name: 'Samuel Davies',
    role: 'Artisan Hot Sauce Shopify Store · Bristol, UK',
    avatar:
      'https://images.unsplash.com/photo-1549068106-b024baf5062d?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Samuel Davies',
    rating: 5,
    timeAgo: '2 months ago',
    reviewCountLabel: 'Local Guide · 17 reviews · 3 photos',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Victor set up our welcome email series and abandoned cart reminders properly inside Shopify, plus made two punchy product Reels from our bottle photos. Repeat buyers now actually hear from us when we release limited batches.',
  },
  {
    id: 'rev-shop-17-priyanka',
    name: 'Priyanka Nair',
    role: 'Ayurvedic Wellness Shopify Store · Leicester, UK',
    avatar:
      'https://images.unsplash.com/photo-1593104547489-5cfb3839a3b5?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Priyanka Nair',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '9 reviews',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Buyers always have careful questions about herbal blends before purchasing. Victor turned our customer questions into structured FAQs across our Shopify store and sorted our Google search setup. Customers now tell us they found our store through Google AI answers.',
  },
  {
    id: 'rev-shop-18-jordan-h',
    name: 'Jordan Hayes',
    role: 'Cycling Accessories Shopify Store · Denver, CO',
    avatar:
      'https://images.unsplash.com/photo-1556474835-b0f3ac40d4d1?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Jordan Hayes',
    rating: 5,
    timeAgo: '3 months ago',
    reviewCountLabel: '14 reviews · 2 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Great store audit and fast execution. Victor spotted why our mobile menus were frustrating riders trying to filter by bike size, reorganised our collections, and cleaned up our product pages. Everything agreed up front and delivered smoothly.',
  },
  {
    id: 'rev-shop-19-claire-s',
    name: 'Claire Stevenson',
    role: 'Linen Bedding Shopify Brand · Glasgow, UK',
    avatar:
      'https://images.unsplash.com/photo-1616776005756-4dca36124bf9?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of Claire Stevenson',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: 'Local Guide · 21 reviews · 4 photos',
    isLocalGuide: true,
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'Our Shopify store finally matches the quality of our linen. Victor rebuilt the homepage look, clarified UK and international shipping and returns, and got our free Google Merchant Center shopping listings running properly.',
  },
  {
    id: 'rev-shop-20-david-o',
    name: 'David Olatunji',
    role: 'Menswear & Footwear Shopify Store · London, UK',
    avatar:
      'https://images.unsplash.com/photo-1565464027194-7957a2295fb7?auto=format&fit=crop&w=240&q=80',
    avatarFallback:
      'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=240',
    avatarAlt: 'Portrait of David Olatunji',
    rating: 5,
    timeAgo: '4 months ago',
    reviewCountLabel: '12 reviews · 3 photos',
    serviceSlug: 'shopify-store-services',
    serviceLabel: 'Shopify Store Services',
    text: 'From launching our new Shopify storefront to fixing checkout trust signals and creating short product Reels, Victor handled everything personally over WhatsApp. Clear communication, no fuss, and a store we are proud to send buyers to.',
  },
];
