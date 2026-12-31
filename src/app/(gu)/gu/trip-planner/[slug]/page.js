import Page, { generateStaticParams } from '../../../../(en)/trip-planner/[slug]/page';

export const metadata = {
  title: 'ગુજરાત ટ્રિપ પ્લાનર – દિવસવાર પ્રવાસ',
  description: 'ગુજરાતના તૈયાર પ્રવાસની દિવસવાર વિગત, સ્થળો અને નકશાના રૂટ જુઓ.',
  robots: { index: true, follow: true },
};

export const dynamicParams = false;
export { generateStaticParams };
export default Page;