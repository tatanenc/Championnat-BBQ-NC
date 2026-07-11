const hero = document.querySelector('.hero');
const registration = document.querySelector('.registration');
const form = document.getElementById('registrationForm');
const steps = [...document.querySelectorAll('.step')];
const progress = document.getElementById('progressBar');
const stepLabel = document.getElementById('stepLabel');
const summary = document.getElementById('summary');
const sessionInput = document.getElementById('sessionInput');
const sessionDateInput = document.getElementById('sessionDateInput');

let currentStep = 1;

document.querySelector('[data-start]').addEventListener('click', () => {
  hero.hidden = true;
  registration.hidden = false;
  window.scrollTo({top:0, behavior:'smooth'});
});

document.querySelector('[data-back]').addEventListener('click', () => {
  if (currentStep === 1) {
    registration.hidden = true;
    hero.hidden = false;
    window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  showStep(currentStep - 1);
});

document.querySelectorAll('.session-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.session-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    sessionInput.value = card.dataset.session;
    sessionDateInput.value = card.dataset.date;
    document.querySelector('[data-step="1"] .next').disabled = false;
  });
});

document.querySelectorAll('.next').forEach(button => {
  button.addEventListener('click', () => {
    const step = button.closest('.step');
    const fields = [...step.querySelectorAll('input[required]')];
    const valid = fields.every(field => field.reportValidity());
    if (!valid) return;

    if (currentStep === 4) buildSummary();
    showStep(currentStep + 1);
  });
});

function showStep(stepNumber){
  currentStep = stepNumber;
  steps.forEach(step => step.classList.toggle('active', Number(step.dataset.step) === currentStep));
  progress.style.width = `${currentStep * 20}%`;
  stepLabel.textContent = `ÉTAPE ${currentStep} / 5`;
  window.scrollTo({top:0, behavior:'smooth'});
}

function getValue(name){
  return form.elements[name]?.value?.trim() || '';
}

function buildSummary(){
  summary.innerHTML = [
    ['Session', getValue('session')],
    ['Date', getValue('date_session')],
    ['Équipe', getValue('nom_equipe')],
    ['Commune', getValue('commune')],
    ['Capitaine', getValue('capitaine')],
    ['Téléphone', getValue('telephone_capitaine')],
    ['Email', getValue('email_capitaine')],
    ['Participant 1', getValue('participant_1')],
    ['Participant 2', getValue('participant_2')],
    ['Participant 3', getValue('participant_3')]
  ].map(([label,value]) => `<div class="summary-row"><strong>${label}</strong><span>${escapeHtml(value)}</span></div>`).join('');
}

function escapeHtml(value){
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

// Pré-remplir le participant 1 avec le capitaine
form.elements['capitaine'].addEventListener('blur', () => {
  if (!form.elements['participant_1'].value.trim()) {
    form.elements['participant_1'].value = form.elements['capitaine'].value.trim();
  }
});

// Envoi AJAX Netlify Forms sans redirection ni page merci.html
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = document.getElementById('submitButton');
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = 'ENVOI EN COURS…';
  try {
    const formData = new FormData(form);
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, value));
    const response = await fetch('/', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: body.toString()
    });
    if (!response.ok) throw new Error(`Erreur Netlify ${response.status}`);
    registration.hidden = true;
    document.querySelector('.hero').hidden = true;
    document.getElementById('successTeam').textContent = `${getValue('nom_equipe')} — ${getValue('session')}`;
    document.getElementById('successScreen').hidden = false;
    window.scrollTo({top:0, behavior:'smooth'});
  } catch (error) {
    console.error(error);
    alert("L'inscription n'a pas pu être envoyée. Vérifie la connexion puis réessaie.");
    button.disabled = false;
    button.textContent = originalText;
  }
});
document.getElementById('newRegistration').addEventListener('click', () => {
  form.reset();
  sessionInput.value = '';
  sessionDateInput.value = '';
  document.querySelectorAll('.session-card').forEach(c => c.classList.remove('selected'));
  document.querySelector('[data-step="1"] .next').disabled = true;
  document.getElementById('successScreen').hidden = true;
  registration.hidden = false;
  showStep(1);
});