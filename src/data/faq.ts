export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I place a custom tailoring enquiry?',
    answer:
      'Click any WhatsApp enquiry button on our website to start a direct conversation. Share what you are looking to have stitched, along with your occasion or timeline, and our studio will guide you through the next steps.',
  },
  {
    id: 'faq-2',
    question: 'Can I choose my own fabric?',
    answer:
      'Yes. You are welcome to bring your own saree blouse piece or unstitched fabric, or discuss fabric, lining, and colour pairing options with us during your consultation.',
  },
  {
    id: 'faq-3',
    question: 'Can I customise blouse designs?',
    answer:
      'Yes. Neckline depth and shape, sleeve length and style, back detailing, piping, padding, and hook or zipper placement can all be customised to your preference.',
  },
  {
    id: 'faq-4',
    question: 'How are measurements collected?',
    answer:
      'Measurements can be taken in person at our studio or shared using our approved measurement guidelines so we can draft an accurate fit for your garment.',
  },
  {
    id: 'faq-5',
    question: 'Can I share my reference design?',
    answer:
      'Yes. You can send reference photos or sketches directly on WhatsApp, and we will advise on how the silhouette and detailing will work with your chosen fabric.',
  },
  {
    id: 'faq-6',
    question: 'How do I enquire about a product?',
    answer:
      'Every product card and product detail page includes a pre-filled WhatsApp enquiry button that automatically includes the product name and page link.',
  },
  {
    id: 'faq-7',
    question: 'How can I confirm availability?',
    answer:
      'Because custom creations and studio-finished pieces vary by schedule and fabric availability, please message us on WhatsApp to confirm current availability.',
  },
  {
    id: 'faq-8',
    question: 'How do I know the expected completion time?',
    answer:
      'Completion timelines depend on garment complexity, embroidery, and current studio schedule. We confirm an estimated timeline along with your quotation before stitching begins.',
  },
];
