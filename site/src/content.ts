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

export const briefs = [
  {
    href: '#faq-legit',
    q: 'Seems sketchy?',
    a: 'Nothing upfront. You pay from real profit, and every order is on a spreadsheet you can check against your bank and card.',
  },
  {
    href: '#faq-legal',
    q: 'Is it legal? Taxes?',
    a: 'It’s retail arbitrage on your own seller account. The sales are in your name. Tax questions go to your accountant — we don’t advise on that.',
  },
  {
    href: '#faq-capital',
    q: 'No card, no capital?',
    a: 'Nothing is bought until a customer has paid. You still need a card with a decent limit, because payouts land later.',
  },
  {
    href: '#faq-amazon',
    q: 'Risk to my Amazon account?',
    a: 'Amazon is the buyer account. We purchase items for customers. We are not selling on it.',
  },
  {
    href: '#faq-new',
    q: 'My accounts are new.',
    a: 'New is fine, and slower. Older accounts are much better and start selling faster.',
  },
]

export const who = [
  {
    t: 'An eBay account that’s idle',
    d: 'You already have a seller account and it isn’t really being used. That’s the usual starting point.',
  },
  {
    t: 'Older accounts, especially',
    d: 'An aged eBay account is the ideal fit. eBay already trusts it, so it can start selling sooner than a new one.',
  },
  {
    t: 'Willing to open accounts',
    d: 'No eBay account, no Amazon account, or both missing: we can walk you through setup. Say so when you message us.',
  },
  {
    t: 'You want the work done',
    d: 'Listing, pricing, ordering, tracking, and customer messages stay with us. Your part is the accounts, the card, and the occasional code.',
  },
]

export const needs = [
  {
    n: '01',
    t: 'An active eBay account',
    d: 'This is the store. Older is much better. A new account can be used, and it takes longer to ramp up.',
  },
  {
    n: '02',
    t: 'An Amazon account',
    d: 'This is where we buy, as a customer, after something sells. If you don’t have one, we can guide the setup. If you only have eBay, or eBay and AliExpress, message us and we’ll go over options — we won’t promise a fit before that.',
  },
  {
    n: '03',
    t: 'A card with a decent limit',
    d: 'Nothing is purchased until the eBay customer has paid. The card pays Amazon for that order. eBay payouts go to your bank, which is often later, so the card needs room for orders that are still in flight. Points and cashback stay yours.',
  },
  {
    n: '04',
    t: 'A reply when a code arrives',
    d: 'eBay and Amazon sometimes text or email a verification code to the account owner when we log in. A quick reply keeps the store moving. It isn’t constant. It does matter.',
  },
]

export const steps = [
  {
    n: '1',
    t: 'Your accounts',
    d: 'You give us access to your eBay store and your Amazon account. If either one doesn’t exist yet, we guide the setup. During onboarding — and sometimes later — we may ask for a verification code the platform sent you.',
  },
  {
    n: '2',
    t: 'We sell',
    d: 'We list Amazon products on your eBay store. When an item sells and the customer has paid, we buy it on Amazon with your card, and we handle shipping updates and customer service. You don’t pack anything.',
  },
  {
    n: '3',
    t: 'We split the profit',
    d: 'At month end we total net profit, including the Amazon Prime cost, and send an invoice for our 60%. You pay by Zelle and keep 40%, plus whatever your card earned.',
  },
]

export const onboarding = [
  {
    t: 'You reach out',
    d: 'WhatsApp is the usual way. The form works too. Tell us what accounts you have — eBay, Amazon, neither — and whether the eBay account is old or new.',
  },
  {
    t: 'We look at the accounts',
    d: 'We check that the eBay account can actually sell, and that Amazon is ready to place orders. If something needs to be opened or finished, we walk through it with you.',
  },
  {
    t: 'Access, and codes when they show up',
    d: 'We sign in to run the store. If eBay or Amazon sends a code to you, we ask for it. Quick replies matter most while we’re getting in.',
  },
  {
    t: 'Listing starts carefully',
    d: 'We research products and list at a volume the account can carry. We don’t dump a huge catalog on a store on day one.',
  },
  {
    t: 'Orders after they sell',
    d: 'When something sells, we buy it on Amazon with your card and follow tracking, buyer messages, cancellations, and returns.',
  },
  {
    t: 'Month end',
    d: 'You get a spreadsheet of every order and an invoice for 60% of net profit. You pay that by Zelle.',
  },
]

export const handles = [
  { t: 'Product research and listing', d: 'What goes on the store, and the listings themselves.' },
  { t: 'Pricing', d: 'Set with fees and the Amazon price in mind. Prices still move. The spreadsheet shows what we actually paid.' },
  { t: 'Ordering after the sale', d: 'We buy on Amazon only once the eBay customer has paid.' },
  { t: 'Tracking', d: 'So the buyer, and eBay, can see the order moving.' },
  { t: 'Customer messages', d: 'Buyer questions are answered by the team on the store, not by you.' },
  { t: 'Returns and cancellations', d: 'Handled with the buyer. Money that comes back out of a sale is in the monthly numbers. It isn’t profit.' },
  { t: 'Account health', d: 'We watch how the store is doing as we list and as orders come in. That is care, not a guarantee.' },
]

export const statement = [
  { label: 'Total sales', value: '$5,000.00' },
  { label: 'Product cost, eBay fees, Prime', value: '−$4,200.00', dim: true },
  { label: 'Net profit', value: '$800.00', gold: true },
  { label: 'Our 60% — you Zelle this', value: '$480.00' },
  { label: 'Your 40%', value: '$320.00' },
  { label: 'Card rewards (example)', value: '+$100.00' },
  { label: 'Total to you', value: '$420.00', total: true },
]

export const faq: { id: string; q: string; a: string[] }[] = [
  {
    id: 'faq-legit',
    q: 'This seems sketchy. Is it legit?',
    a: [
      'Here is the model, with nothing left out. We run an eBay store on your eBay account. We list products that are available on Amazon. When a customer pays on eBay, we buy that item on Amazon with your card and handle shipping and customer service. You are not buying stock ahead of a sale.',
      'There is no upfront fee. You only pay us from real profit: at the end of the month we add up net profit and invoice our 60%. You pay that invoice by Zelle. You keep 40%, and you keep your card points or cashback.',
      'Every month you get a spreadsheet of every order — sale price, cost, eBay fees, and profit — plus the totals. Compare it with your bank payouts and your card statement whenever you want. The sales are also sitting in your own eBay account. If you want to talk it through, WhatsApp is the direct line. You can reach us there anytime.',
    ],
  },
  {
    id: 'faq-legal',
    q: 'Is this legal? What about taxes?',
    a: [
      'This is ordinary retail arbitrage, also called dropshipping, on your own seller account. An item sells on eBay, then it is purchased and shipped to that customer. The sales are in your name. eBay pays out to your bank.',
      'We don’t give legal or tax advice. Because the sales and the payouts are yours, talk to your own accountant about how to report the income and the costs. We’re not the right people to answer that.',
    ],
  },
  {
    id: 'faq-work',
    q: 'Do I need to do anything day to day?',
    a: [
      'No. Research, listings, pricing, Amazon orders, tracking, buyer messages, returns, and cancellations are the team’s work.',
      'Your side is the accounts, the card those orders go on, and a reply when eBay or Amazon sends a verification code. That code part is occasional. It isn’t optional when it happens.',
    ],
  },
  {
    id: 'faq-upfront',
    q: 'Do I pay anything upfront?',
    a: [
      'No. There is no setup fee and no monthly retainer. You pay once a month, by Zelle, for 60% of that month’s net profit, after you’ve seen the spreadsheet and the invoice. If there isn’t profit, there isn’t a share to invoice.',
    ],
  },
  {
    id: 'faq-split',
    q: 'How does the 60/40 split work?',
    a: [
      'Net profit is what’s left after the Amazon product cost, eBay fees, and the Amazon Prime membership cost. We take 60%. You keep 40%. Card cashback or points are yours on top of that — they are not part of the split.',
      'The sample statement on this page is one example of that math. It is not a forecast.',
    ],
  },
  {
    id: 'faq-capital',
    q: 'I don’t have a credit card, or I don’t have capital.',
    a: [
      'Nothing is bought until a customer has already paid on eBay. We are not asking you to fund a pile of unsold inventory, and we don’t charge you to start.',
      'You do need a card with a decent limit. The card pays Amazon after the sale. eBay’s payout goes to your bank, and that payout often arrives after the Amazon charge. A few orders can be on the card at once. If the card can’t carry that gap, the store can’t fulfill. Points and cashback on those purchases stay with you.',
    ],
  },
  {
    id: 'faq-card',
    q: 'Why do you need my card at all?',
    a: [
      'eBay pays your bank, not us. The Amazon purchase has to be paid by someone, and it’s paid with your card so the order, the payout, and the rewards all stay on your side. We only charge it after the customer has paid.',
    ],
  },
  {
    id: 'faq-amazon',
    q: 'I’m worried about risking my Amazon account.',
    a: [
      'Amazon is used as a buyer account. We purchase items there for customers who already bought on eBay. We are not listing or selling on your Amazon account.',
      'That’s separate from eBay. The selling happens on your eBay account, and that account does the marketplace’s normal selling work: listings, orders, messages, returns. How we run it is described under account safety. Nothing there is a guarantee that a marketplace won’t limit an account.',
    ],
  },
  {
    id: 'faq-why-ebay',
    q: 'Why do you need my eBay account?',
    a: [
      'Listing and selling limits are per account, and eBay will not keep pushing more and more products out of one account. Your account is how your store has its own room to sell. We do this on our own accounts too, for the same reason.',
    ],
  },
  {
    id: 'faq-aliexpress',
    q: 'I only have eBay, or eBay and AliExpress.',
    a: [
      'Message us and tell us exactly what you have. We’ll go over what is possible. Most stores we run are Amazon products listed on eBay. Some stores also run eBay-to-eBay, for example auto parts.',
      'We won’t promise a model fits until we’ve talked. If Amazon isn’t in the picture, that’s a conversation, not a yes on this page.',
    ],
  },
  {
    id: 'faq-new',
    q: 'My accounts are new. Should I create accounts?',
    a: [
      'If you don’t have eBay or Amazon yet, we can guide you through opening them. New accounts are fine to start. They take longer to ramp up.',
      'Older accounts are much better. eBay already trusts them, limits are usually in a better place, and they start selling faster. Recent purchase history on an account helps. It does not replace account age. If you have an older account sitting around, use that one.',
    ],
  },
  {
    id: 'faq-who',
    q: 'Who is the person on my account?',
    a: [
      'A dedicated team member manages each store. That person handles the listings, the orders, and the customer messages for your account. We currently run 40+ active client stores. Some of those also run eBay-to-eBay, for example auto parts.',
    ],
  },
  {
    id: 'faq-code',
    q: 'Why do you need verification codes?',
    a: [
      'eBay and Amazon sometimes send a code to the account owner when we log in or confirm an action. The code goes to you, because it’s your account. We ask you to pass it along.',
      'A quick reply keeps things running. We don’t ask on a schedule, and we don’t ask for a code when the platform hasn’t sent one.',
    ],
  },
  {
    id: 'faq-returns',
    q: 'What if an item is returned or a buyer cancels?',
    a: [
      'We handle the return or the cancellation with the buyer. If the sale comes apart, that money is not profit. You’ll see it in the monthly spreadsheet along with the orders that did complete.',
    ],
  },
  {
    id: 'faq-price',
    q: 'What if Amazon raises the price after the eBay sale?',
    a: [
      'We purchase only after the sale. If Amazon’s price has moved by the time we buy, that order’s profit changes with it. The spreadsheet shows the price we actually paid, not the price we hoped for.',
      'We price listings with movement in mind. We still can’t promise that every order stays as profitable as it looked when it was listed.',
    ],
  },
  {
    id: 'faq-customers',
    q: 'Who talks to customers?',
    a: [
      'We do. Buyer messages, tracking questions, cancellations, and returns are handled by the team on the store.',
    ],
  },
  {
    id: 'faq-see',
    q: 'Can I see my orders?',
    a: [
      'Yes. Each month you get a spreadsheet of every order: sale price, cost, eBay fees, and profit, plus the totals. Line it up against your bank and your card whenever you want. The store is also your eBay account, so the sales are visible there.',
    ],
  },
  {
    id: 'faq-stop',
    q: 'Can I stop anytime?',
    a: [
      'Yes. Reach out whenever you want to stop — WhatsApp is the fastest way — and we’ll wind the store down with you.',
    ],
  },
  {
    id: 'faq-pay',
    q: 'How do I pay you?',
    a: [
      'By Zelle, once a month, for our 60% of that month’s net profit. The invoice comes with the spreadsheet. There is nothing to pay before the month has actually been tallied.',
    ],
  },
  {
    id: 'faq-income',
    q: 'How much can I make?',
    a: [
      'It depends on the account. Older accounts that eBay already trusts tend to start selling sooner and have more room to list. New accounts take longer. We don’t promise a monthly income, a first sale date, or a profit figure.',
      'The statement on this page is an example so you can see the split. Results vary. Your orders will not match those numbers.',
    ],
  },
  {
    id: 'faq-safe',
    q: 'Is my information safe?',
    a: [
      'We use your eBay login, your Amazon login, and your card to run the store: listing, buying after a sale, and customer service. You can see that activity in your own accounts and on the monthly spreadsheet.',
      'Don’t send a verification code to anyone who isn’t already in this conversation with you. If a message asking for a code feels off, ask us on the WhatsApp thread you started from this site.',
    ],
  },
]

export const safety = [
  {
    t: 'Volume that fits the account',
    d: 'Listings go up at a pace the account can carry. A brand-new account and a ten-year-old account are not treated the same.',
  },
  {
    t: 'One team member per store',
    d: 'A dedicated person runs your store: listings, orders, and customers. We run 40+ active client stores this way, and we run stores on our own accounts too.',
  },
  {
    t: 'Customers get an answer',
    d: 'Unanswered buyers are how a selling account gets into trouble. Messages, cancellations, and returns are handled, and handled properly.',
  },
  {
    t: 'We watch account health',
    d: 'Limits, defects, and late orders are part of running the store. Watching them is the job. It is not a promise that eBay will never limit an account. That decision is eBay’s.',
  },
]
