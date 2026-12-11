// Print only the buyer-facing fields in a separate document, without site chrome.
export function printCards(cards) {
  const frame = document.createElement('iframe');
  frame.title = 'Stooplify price cards';
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;inset:auto 0 0;width:1px;height:1px;border:0;pointer-events:none';
  document.body.append(frame);
  const sheet = frame.contentDocument;
  sheet.title = 'Stooplify price cards';
  const style = sheet.createElement('style');
  style.textContent = `
    @page { margin: 0.5in }
    body { margin: 0; font-family: system-ui, sans-serif; }
    article { display:inline-block; box-sizing:border-box; width:49%; margin:0.5%;
      vertical-align:top; text-align:center; padding:0.18in; border:1px dashed;
      break-inside:avoid; overflow-wrap:anywhere; font-size:16pt; }
    strong { display:block; font-size:28pt; margin:0.08in 0; }
    small { font-size:11pt; }
  `;
  sheet.head.append(style);
  cards.forEach(({ name, price, each }) => {
    const card = sheet.createElement('article');
    const amount = sheet.createElement('strong');
    amount.textContent = price;
    const note = sheet.createElement('small');
    note.textContent = each ? 'Each' : '';
    card.append(name, amount, note);
    sheet.body.append(card);
  });
  frame.contentWindow.addEventListener('afterprint', () => setTimeout(() => frame.remove(), 100), { once: true });
  frame.contentWindow.print();
  setTimeout(() => frame.remove(), 300000);
}
