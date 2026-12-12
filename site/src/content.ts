export const nav = [
  { href: '#how', label: 'How it works' },
  { href: '#need', label: 'What you need' },
  { href: '#money', label: 'Money' },
  { href: '#safety', label: 'Safety' },
  { href: '#faq', label: 'FAQ' },
]

export const steps = [
  { n: '01', t: 'Your accounts', d: 'eBay to sell. Amazon as the buyer account.' },
  { n: '02', t: 'We sell', d: 'We list. We buy only after the customer has paid.' },
  { n: '03', t: 'Month end', d: 'Spreadsheet, then a Zelle invoice for our 60%.' },
]

export const needs = [
  { t: 'eBay account', d: 'Older is much better. New accounts work, and take longer to ramp.' },
  { t: 'Amazon account', d: 'Used as a buyer account. We do not sell on it.' },
  { t: 'A way to pay the source order', d: 'A card for Amazon, or PayPal for AliExpress orders. Points stay yours.' },
  { t: 'A reply to codes', d: 'When eBay or Amazon sends one, a quick reply keeps the store moving.' },
]

export const onboarding = [
  { n: '1', t: 'You message us', d: 'Say if the eBay account is old or new, and what else you have.' },
  { n: '2', t: 'We review the accounts', d: 'Or we walk you through opening the ones you don’t have yet.' },
  { n: '3', t: 'Access, and codes if they arrive', d: 'We sign in. You pass along a code only when the platform sends one.' },
  { n: '4', t: 'Listing starts carefully', d: 'Volume stays in line with what that account can carry.' },
  { n: '5', t: 'Orders after they sell', d: 'We buy the item and handle tracking, messages, and returns.' },
  { n: '6', t: 'The monthly close', d: 'You get the spreadsheet and pay our 60% by Zelle.' },
]

export const roles = [
  { item: 'Accounts', you: 'Provide them, and reply to codes', us: 'Run the store day to day' },
  { item: 'Listings', you: 'Nothing', us: 'Research, price, and list' },
  { item: 'Orders', you: 'Your card or PayPal pays the source', us: 'Buy only after the customer has paid' },
  { item: 'Buyers', you: 'Nothing', us: 'Messages, tracking, returns' },
  { item: 'Money', you: 'Keep 40% and the points. Zelle our 60%', us: 'Invoice 60% with the spreadsheet' },
]

export const split = [
  { label: 'Total profit', value: '$1,000', note: 'Sales minus product cost and eBay fees' },
  { label: 'Prime, where it applies', value: '−$16', note: 'Left out in a month with no Prime cost' },
  { label: 'Amount we split', value: '$984', note: 'Total profit after Prime' },
  { label: 'You keep 40%', value: '$393.60', note: 'Plus any card points' },
  { label: 'We invoice 60%', value: '$590.40', note: 'You pay this by Zelle' },
]

export const report = [
  { t: 'Every order', d: 'Sale price, cost, eBay fees, and profit on its own line.' },
  { t: 'The totals', d: 'Net profit, the Prime line when it applies, your 40%, and our 60%.' },
  { t: 'Your own records', d: 'Match it to the eBay payout in your bank and the charges on your card or PayPal.' },
]

export const never = [
  'Buy inventory before a customer has paid.',
  'Sell on your Amazon account. Amazon is only for buying.',
  'Promise a monthly income or a date for the first sale.',
  'Load an account with more listings than it can carry.',
]

export const watch = [
  'Buyer messages get an answer.',
  'Returns and cancellations are handled, and they show on the spreadsheet.',
  'A dedicated team member runs each store.',
  'Account limits are watched. A marketplace can still restrict an account. That decision is theirs.',
]

export const faq: { id: string; q: string; a: string }[] = [
  {
    id: 'faq-legit',
    q: 'This seems sketchy. Is it legit?',
    a: 'We run your eBay store on your accounts. Nothing is due upfront. You pay 60% of real profit by Zelle, and every order is on the monthly spreadsheet.',
  },
  {
    id: 'faq-tax',
    q: 'What about taxes?',
    a: "We've spoken with accountants: only the 40% you keep counts as your income. Everything else is considered a business expense. As always, check with your own accountant for your situation.",
  },
  {
    id: 'faq-capital',
    q: "I don't have a card or spare cash.",
    a: 'Nothing is bought until a customer has paid. You still need a card, or PayPal for AliExpress, with room for orders until the eBay payout lands.',
  },
  {
    id: 'faq-age',
    q: 'Do older accounts matter?',
    a: 'Yes. Older accounts are much better. eBay already trusts them, so they start selling faster. A new account takes much longer to ramp up.',
  },
  {
    id: 'faq-who',
    q: 'Who is on my account?',
    a: 'A dedicated team member. They handle listings, orders, and customer messages for your store.',
  },
  {
    id: 'faq-code',
    q: 'Why do you need a verification code?',
    a: 'eBay and Amazon sometimes send a code to you when we log in. A quick reply keeps the store moving. We only ask when one arrives.',
  },
  {
    id: 'faq-split',
    q: 'How does the 60/40 get paid?',
    a: 'We total profit, subtract Prime when it applies, and invoice 60%. You pay that by Zelle and keep 40%, plus your card points.',
  },
  {
    id: 'faq-sheet',
    q: 'What is in the monthly spreadsheet?',
    a: 'Every order: sale price, cost, eBay fees, and profit, plus the totals. Compare it with your bank and your card or PayPal anytime.',
  },
  {
    id: 'faq-stop',
    q: 'Can I stop?',
    a: 'Yes. Message us whenever you want to stop, and we will wind the store down with you.',
  },
]
