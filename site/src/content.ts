/** Shortened from the first gold-site copy. Do not add account counts, card rewards, or income promises. */

export const nav = [
  { href: '#who', label: 'Who it’s for' },
  { href: '#how', label: 'How it works' },
  { href: '#money', label: 'Money' },
  { href: '#aged', label: 'Accounts' },
  { href: '#faq', label: 'FAQ' },
]

export const facts = [
  { k: '$0', v: 'Upfront' },
  { k: '60/40', v: 'Us / you' },
  { k: 'Zelle', v: 'Once a month' },
]

export const who = [
  {
    t: 'An eBay account that’s idle',
    d: 'You already have a seller account, and it isn’t really being used.',
  },
  {
    t: 'Older accounts, especially',
    d: 'Older accounts are much better. eBay already trusts them, so they start selling sooner.',
  },
  {
    t: 'Willing to open accounts',
    d: 'No eBay or Amazon yet? We can walk you through setup. A new account just takes longer.',
  },
]

export const needs = [
  {
    n: '01',
    t: 'An active eBay account',
    d: 'This is the store. Older is much better. A new one can be used, and it ramps up slower.',
  },
  {
    n: '02',
    t: 'An Amazon account',
    d: 'This is where we buy, as a customer, after something sells.',
  },
  {
    n: '03',
    t: 'A card with a decent limit',
    d: 'Nothing is purchased until the eBay customer has paid. Payouts often land later, so the card needs room for orders still in flight.',
  },
  {
    n: '04',
    t: 'A reply when a code arrives',
    d: 'eBay or Amazon sometimes texts a verification code to you. A quick reply keeps the store moving.',
  },
]

export const steps = [
  {
    n: '1',
    t: 'Your accounts',
    d: 'You give us access to your eBay store and Amazon account. If one is missing, we guide the setup. Sometimes we ask for a code the platform sent you.',
  },
  {
    n: '2',
    t: 'We sell',
    d: 'We list Amazon products on your eBay store. After the customer pays, we buy the item and handle shipping and customer service.',
  },
  {
    n: '3',
    t: 'We split the profit',
    d: 'At month end you get a spreadsheet of every order and an invoice for our 60%. You pay by Zelle and keep 40%.',
  },
]

export const money = [
  {
    t: 'eBay pays you.',
    d: 'Payouts go to your bank. We don’t sit between you and eBay.',
  },
  {
    t: 'Your card pays Amazon.',
    d: 'Only after the customer has paid. A few orders can be on the card before a payout arrives.',
  },
  {
    t: 'You get a spreadsheet.',
    d: 'Every order: sale price, cost, eBay fees, and profit. That’s what the invoice is based on.',
  },
  {
    t: 'You Zelle 60%.',
    d: 'Net profit is sales minus product cost, eBay fees, and Prime. We invoice our 60%. You keep 40%.',
  },
]

export const statement = [
  { label: 'Total sales', value: '$5,000.00' },
  { label: 'Product cost, eBay fees, Prime', value: '−$4,200.00', dim: true },
  { label: 'Net profit', value: '$800.00', gold: true },
  { label: 'Our 60% — you Zelle this', value: '$480.00' },
  { label: 'Your 40%', value: '$320.00', total: true },
]

export const safety = [
  {
    t: 'Volume that fits the account',
    d: 'Listings go up at a pace the account can carry. A new account and an old one are not treated the same.',
  },
  {
    t: 'Customers get an answer',
    d: 'Messages, cancellations, and returns are handled. Unanswered buyers are how a selling account gets into trouble.',
  },
  {
    t: 'We watch account health',
    d: 'Limits and late orders are part of the job. It is not a promise that eBay will never limit an account.',
  },
]

export const faq: { id: string; q: string; a: string[] }[] = [
  {
    id: 'faq-legit',
    q: 'This seems sketchy. Is it legit?',
    a: [
      'We run an eBay store on your account. Nothing upfront. You pay 60% of real profit by Zelle, after a spreadsheet of every order. The sales are in your own eBay account.',
    ],
  },
  {
    id: 'faq-tax',
    q: 'What about taxes?',
    a: [
      "We've spoken with accountants: only the 40% you keep counts as your income. Everything else is considered a business expense. As always, check with your own accountant for your situation.",
    ],
  },
  {
    id: 'faq-work',
    q: 'Do I need to do anything day to day?',
    a: [
      'No. Listings, orders, and customer messages stay with us. Your side is the accounts, the card, and a reply when a verification code shows up.',
    ],
  },
  {
    id: 'faq-upfront',
    q: 'Do I pay anything upfront?',
    a: [
      'No setup fee and no retainer. Once a month you Zelle our 60% of net profit, after the spreadsheet and the invoice. No profit, no invoice.',
    ],
  },
  {
    id: 'faq-card',
    q: 'Why do you need my card?',
    a: [
      'eBay pays your bank, not us. The Amazon order is paid with your card, and only after the customer has paid. The card needs room until that payout lands.',
    ],
  },
  {
    id: 'faq-amazon',
    q: 'What about my Amazon account?',
    a: ['We buy on it, as a customer. We are not listing or selling on your Amazon account.'],
  },
  {
    id: 'faq-new',
    q: 'My accounts are new.',
    a: [
      'New is fine, and slower. Older accounts are much better: eBay already trusts them, and they start selling sooner.',
    ],
  },
  {
    id: 'faq-code',
    q: 'Why do you need verification codes?',
    a: [
      'eBay and Amazon sometimes send a code to you when we log in. Pass it along on the thread you started. We don’t ask when the platform hasn’t sent one.',
    ],
  },
]
