/** Same routing the previous site used: one number, sticky assignment, same opener text. */
const WA_NUMBERS = ['19295857486']
const STORAGE_KEY = 'autoHustle_assigned_wa'
const MESSAGE = 'Hey, I want to start the eBay dropshipping. I saw your website.'

export function getAssignedWaNumber(): string {
  let assignedNum = localStorage.getItem(STORAGE_KEY)

  if (!assignedNum) {
    const randomIndex = Math.floor(Math.random() * WA_NUMBERS.length)
    assignedNum = WA_NUMBERS[randomIndex]
    localStorage.setItem(STORAGE_KEY, assignedNum)
  }
  return assignedNum
}

export function whatsAppUrl(number = WA_NUMBERS[0]): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(MESSAGE)}`
}

export function openWhatsApp(): void {
  const number = getAssignedWaNumber()
  window.open(whatsAppUrl(number), '_blank')
}
