export type Testimonial = {
  id: string;
  quote: string;
  quoteAr: string;
  quoteFr: string;
  author: string;
  role: string;
  company: string;
  /** Optional: the person's LinkedIn profile — makes the quote verifiable. */
  linkedinUrl?: string;
  /** Optional: headshot URL (local /public path or remote). Falls back to initials. */
  avatar?: string;
};

// TODO(bayan): replace the generic `author` values below with real names
// (and add linkedinUrl / avatar) once each person agrees to be named.
export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Demonstrates strong problem-solving skills, especially when dealing with production issues. Was able to identify and fix critical bugs quickly while maintaining system stability.",
    quoteAr:
      "يُظهر مهارات قوية في حل المشاكل خاصة في بيئة الإنتاج، حيث تمكن من إصلاح أخطاء حرجة بسرعة مع الحفاظ على استقرار النظام.",
    quoteFr:
      "Démontre de solides compétences en résolution de problèmes, notamment en production. Corrige efficacement les bugs critiques.",
    author: "Senior Engineer",
    role: "Backend Lead",
    company: "Jmaa Store"
  },

  {
    id: "2",
    quote:
      "Delivers high-quality frontend features with good attention to UI/UX details. The drag-and-drop survey builder was implemented effectively.",
    quoteAr:
      "يقدم ميزات واجهة أمامية بجودة عالية مع اهتمام جيد بتجربة المستخدم. تم تنفيذ محرر السحب والإفلات بشكل ممتاز.",
    quoteFr:
      "Fournit des fonctionnalités frontend de haute qualité avec une bonne attention au design.",
    author: "Project Supervisor",
    role: "AI Product Manager",
    company: "Survey Genius"
  },

  {
    id: "3",
    quote:
      "Shows strong ownership when working on complex features like the real-time design editor. Successfully translated business requirements into usable UI.",
    quoteAr:
      "يُظهر تحملاً للمسؤولية عند العمل على ميزات معقدة مثل محرر التصميم الفوري، ونجح في تحويل متطلبات العمل إلى واجهات عملية.",
    quoteFr:
      "Montre un bon sens de responsabilité sur des fonctionnalités complexes. Bonne traduction des besoins métier en UI.",
    author: "Technical Manager",
    role: "Full-stack Lead",
    company: "Rabt Alkhayal Store"
  },

  {
    id: "4",
    quote:
      "Reliable developer who consistently delivers features on time. The POS system modules were stable and easy to use.",
    quoteAr:
      "مطور موثوق يلتزم بتسليم المهام في الوقت المحدد. وحدات نظام نقاط البيع كانت مستقرة وسهلة الاستخدام.",
    quoteFr:
      "Développeur fiable livrant ses tâches à temps. Les modules POS sont stables.",
    author: "Operations Director",
    role: "Business Operations",
    company: "Waiter App"
  }
];