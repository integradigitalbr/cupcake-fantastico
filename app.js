'use strict';

// --- Supabase lead capture ---
const SUPABASE_URL = 'https://jvmeyesgatlhryzgrsvp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_3TmNOEuZSZXpf2l4dHehWw_wHB9uZRJ';

for (const form of document.querySelectorAll('form[data-demo]')) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const btn = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Enviando…';
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/cupcake_leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          nome: form.querySelector('[name="nome"]').value.trim(),
          email: form.querySelector('[name="email"]').value.trim(),
          whatsapp: form.querySelector('[name="whatsapp"]').value.trim()
        })
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      if (status) status.textContent = 'Inscrição realizada com sucesso! Você receberá as aulas em breve.';
      btn.textContent = 'Inscrito ✓';
    } catch {
      if (status) status.textContent = 'Erro ao enviar. Tente novamente.';
      btn.textContent = original;
      btn.disabled = false;
    }
  });
}

// --- Smooth scroll for anchor links ---
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  const target = document.getElementById(id);
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
});

// --- Scroll-triggered fade-in for sections ---
if ('IntersectionObserver' in window) {
  const sections = document.querySelectorAll('main > section');
  sections.forEach(s => s.classList.add('js-hidden'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('js-hidden');
        entry.target.classList.add('js-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  sections.forEach(s => observer.observe(s));
}

// --- Sticky header shadow on scroll ---
const header = document.querySelector('header');
if (header) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.style.boxShadow = window.scrollY > 20 ? '0 2px 8px rgba(0,0,0,.08)' : 'none';
        ticking = false;
      });
      ticking = true;
    }
  });
}

// --- Countdown timer (for lancamento template) ---
const countdownEl = document.querySelector('[data-countdown]');
if (countdownEl) {
  const targetDate = new Date(countdownEl.dataset.countdown).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const units = countdownEl.querySelectorAll('.unit .number');
    if (units.length >= 4) {
      units[0].textContent = String(days).padStart(2, '0');
      units[1].textContent = String(hours).padStart(2, '0');
      units[2].textContent = String(minutes).padStart(2, '0');
      units[3].textContent = String(seconds).padStart(2, '0');
    }
    if (diff > 0) requestAnimationFrame(() => setTimeout(updateCountdown, 1000));
    else if (countdownEl.dataset.expiredMessage) {
      countdownEl.innerHTML = `<p>${countdownEl.dataset.expiredMessage}</p>`;
    }
  }
  updateCountdown();
}

// --- Form field validation feedback ---
for (const input of document.querySelectorAll('input[required], select[required], textarea[required]')) {
  input.addEventListener('invalid', () => {
    input.style.borderColor = '#c0392b';
  });
  input.addEventListener('input', () => {
    if (input.validity.valid) {
      input.style.borderColor = '';
    }
  });
}
