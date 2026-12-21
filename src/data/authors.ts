export interface Author {
  name: string;
  role: string;
  bio: string;
  credentials: string[];
  image?: string;
  imageAlt?: string;
}

export const authors: Record<string, Author> = {
  'HiLo Heating & Air Conditioning': {
    name: 'HiLo Heating & Air Conditioning',
    role: 'Licensed HVAC Contractor',
    bio: 'HiLo Heating & Air Conditioning is a family-owned, licensed and insured HVAC company (CA Lic. #1155955) serving Anaheim, Orange County and Los Angeles since 2016. Its EPA-certified technicians repair, install, and maintain heating, cooling, ductless, and indoor air quality systems. The team writes this blog to help homeowners understand their equipment, spot problems early, and make informed repair-versus-replace decisions.',
    credentials: [
      'California C-20 HVAC Contractor (Lic. #1155955)',
      'Licensed, bonded and insured',
      'EPA Section 608 Certified Technicians',
      'Family-owned, serving Orange County since 2016',
    ],
    image: '/images/hvac-technician-at-work.webp',
    imageAlt: 'HiLo Heating & Air Conditioning HVAC technician at work',
  },
};

export function getAuthor(name: string): Author | undefined {
  return authors[name];
}
