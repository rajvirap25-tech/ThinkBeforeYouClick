'use strict';

(() => {
  const form = document.querySelector('#inquiry-form');
  if (!form) return;
  const preview = document.querySelector('#message-preview');
  const status = document.querySelector('#inquiry-status');
  const phone = form.elements.phone;
  function indianNumber(value) {
    if (!/^\+?[\d\s()-]+$/.test(value.trim())) return null;
    let digits = value.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    return /^[6-9]\d{9}$/.test(digits) ? '91' + digits : null;
  }

  function buildMessage() {
    const values = new FormData(form);
    const value = (name, fallback) => String(values.get(name) || '').trim() || fallback;
    return [
      `Hello ${value('fullName', '[Your name]')}!`, '',
      'Thank you for enquiring at Think Before You Click.',
      'We’re here to help you understand your digital world, make thoughtful choices online, and build healthier phone habits.', '',
      'Your inquiry details:',
      `Name: ${value('fullName', '[Your name]')}`,
      `WhatsApp: ${indianNumber(value('phone', '')) ? '+' + indianNumber(value('phone', '')) : '[Your Indian WhatsApp number]'}`,
      ...(value('email', '') ? [`Email: ${value('email', '')}`] : []),
      ...(value('organisation', '') ? [`School / organisation: ${value('organisation', '')}`] : []),
      `Reason: ${value('reason', '[Choose your reason]')}`, '',
      'Your inquiry:', value('message', '[Your inquiry]'), '',
      'A good place to start: explore the learning guide, try the digital-awareness quiz, and choose one small change from the seven-day challenge.',
      'You don’t have to change everything at once. Start with one habit that fits your day.', '',
      'Thank you for taking the first step!',
      '— Think Before You Click'
    ].join('\n');
  }

  function validateFields() {
    for (const name of ['fullName', 'message']) {
      const field = form.elements[name];
      const min = name === 'fullName' ? 2 : 10;
      field.setCustomValidity(field.value.trim().length >= min ? '' : `Please enter at least ${min} characters.`);
    }
    phone.setCustomValidity(indianNumber(phone.value)
      ? '' : 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9. You may include +91.');
  }

  form.addEventListener('input', () => {
    validateFields();
    preview.textContent = buildMessage();
    status.textContent = '';
    document.querySelector('#whatsapp-fallback').hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    validateFields();
    if (!form.reportValidity()) return;
    const url = `https://wa.me/${indianNumber(phone.value)}?text=${encodeURIComponent(buildMessage())}`;
    const fallback = document.querySelector('#whatsapp-fallback');
    fallback.href = url;
    fallback.hidden = false;
    window.open(url, '_blank', 'noopener,noreferrer');
    status.textContent = 'WhatsApp was requested. Review your message and press Send there. If no tab opened, use the link below.';
  });
  document.querySelector('#copy-inquiry').addEventListener('click', async () => {
    validateFields();
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(buildMessage());
      status.textContent = 'Message copied. You can paste it into WhatsApp.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(preview);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Your message is selected. Use your device’s Copy command, then paste into WhatsApp.';
    }
  });
  preview.textContent = buildMessage();
})();
