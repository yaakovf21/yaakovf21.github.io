export const nav = [
  { href: '#how', label: 'How it works' },
  { href: '#money', label: 'Money' },
  { href: '#faq', label: 'FAQ' },
]

export const facts = [
  { k: '$0', v: 'Upfront' },
  { k: '60/40', v: 'Us / you' },
  { k: 'Zelle', v: 'Monthly' },
]

export const steps = [
  { n: '1', t: 'Your accounts', d: 'We run it on your eBay and Amazon.' },
  { n: '2', t: 'We sell', d: 'Listed on eBay. Bought on Amazon after it sells.' },
  { n: '3', t: 'You keep 40%', d: 'We invoice our 60%. You pay by Zelle.' },
]

export const points = [
  { t: 'Older is much better', d: 'Aged accounts start selling faster. New ones ramp slower.' },
  { t: 'Card after the sale', d: 'Nothing is bought until the customer has paid. Points stay yours.' },
  { t: 'Codes, sometimes', d: 'If eBay or Amazon texts you, a quick reply keeps it moving.' },
  { t: 'One person per store', d: 'A dedicated team member handles listings, orders, and buyers.' },
]

export const statement = [
  { label: 'Total sales', value: '$5,000.00' },
  { label: 'Costs, fees, Prime', value: '−$4,200.00', dim: true },
  { label: 'Net profit', value: '$800.00', gold: true },
  { label: 'Our 60%', value: '$480.00' },
  { label: 'Your 40%', value: '$320.00' },
  { label: 'Card rewards (example)', value: '+$100.00' },
  { label: 'Total to you', value: '$420.00', total: true },
]

export const faq: { id: string; q: string; a: string }[] = [
  {
    id: 'faq-legit',
    q: 'This seems sketchy. Is it legit?',
    a: 'We run your eBay store on your own accounts. Nothing upfront — you pay 60% of real profit by Zelle, and every order is on a monthly spreadsheet you can check against your bank and card.',
  },
  {
    id: 'faq-tax',
    q: 'What about taxes?',
    a: "We've spoken with accountants: only the 40% you keep counts as your income. Everything else is considered a business expense. As always, check with your own accountant for your situation.",
  },
  {
    id: 'faq-capital',
    q: "I don't have a card or capital.",
    a: 'Nothing is bought until a customer has already paid. You still need a card with room for orders, because eBay pays your bank later. The points stay yours.',
  },
  {
    id: 'faq-age',
    q: 'Do older accounts matter?',
    a: 'Yes. Older accounts are much better — eBay already trusts them, so they start selling faster. New accounts work, but take much longer to ramp up.',
  },
  {
    id: 'faq-who',
    q: 'Who is on my account?',
    a: 'A dedicated team member runs your store: the listings, the orders, and the customer messages.',
  },
  {
    id: 'faq-code',
    q: 'Why do you need a verification code?',
    a: 'eBay and Amazon sometimes send a code to you when we log in. A quick reply keeps the store moving.',
  },
  {
    id: 'faq-split',
    q: 'How does the 60/40 work?',
    a: 'Net profit is sales minus product cost, eBay fees, and Prime. At month end we invoice 60% and you Zelle it. You keep 40%, plus your card points.',
  },
]
