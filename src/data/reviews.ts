export type ReviewServiceSlug =
  | 'ai-video-ads'
  | 'social-media-management'
  | 'store-fixes'
  | 'google-visibility'
  | 'website-design'
  | 'graphics-design';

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
  {slug: 'all', label: 'All 15 Reviews'},
  {slug: 'google-visibility', label: 'Google Visibility'},
  {slug: 'ai-video-ads', label: 'AI Video Ads'},
  {slug: 'store-fixes', label: 'Store Fixes'},
  {slug: 'social-media-management', label: 'Social Media'},
  {slug: 'website-design', label: 'Website & App Design'},
  {slug: 'graphics-design', label: 'Graphics Design'},
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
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
];

export const GOOGLE_VISIBILITY_EXTRA_REVIEWS: GoogleReviewItem[] = [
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
];

