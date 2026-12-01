/**
 * Clerk sign-in / sign-up styling for the public site (pop-ups and the
 * /sign-in, /sign-up pages), matching the Classical palette and fonts.
 * The dashboard keeps Clerk's default look.
 */
export const CLERK_SITE_APPEARANCE = {
  variables: {
    colorPrimary: '#7d5411',
    colorBackground: '#f3f2f2',
    colorText: '#201f1d',
    colorTextSecondary: '#605d5d',
    colorInputBackground: '#f8f4f4',
    colorInputText: '#201f1d',
    colorDanger: '#a3261d',
    borderRadius: '4px',
    fontFamily: 'var(--font-lora), Georgia, serif',
  },
  elements: {
    headerTitle: { fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '28px', fontWeight: 400 },
    formButtonPrimary: { fontFamily: 'var(--font-cormorant), Georgia, serif', fontSize: '16px', fontWeight: 600 },
  },
};
