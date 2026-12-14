export interface TestimonialSlot {
  id: string;
  clientInitials: string;
  garmentType: string;
  quote: string;
  isVerifiedRecord: boolean;
}

/**
 * Verified Client Testimonials Configuration.
 * Per brand integrity rules, no fabricated customer names or quotes are invented.
 * Add verified client reviews here as they are approved for publication.
 */
export const TESTIMONIALS: TestimonialSlot[] = [];
