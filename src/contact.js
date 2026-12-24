import { buildLabBrief } from './brief.js';

const plannerForm = document.querySelector('#planner-form');
const formView = document.querySelector('#planner-form-view');
const successView = document.querySelector('#planner-success');
const schoolInput = plannerForm.elements.namedItem('school');
const interestInput = plannerForm.elements.namedItem('interest');
const requestedInterest = new URLSearchParams(location.search).get('interest');

if (requestedInterest) {
  if ([...interestInput.options].some((option) => option.value === requestedInterest)) {
    interestInput.value = requestedInterest;
    interestInput.querySelector('option:checked').defaultSelected = true;
  } else {
    const notice = document.querySelector('#interest-note');
    notice.textContent = 'The requested topic is not listed. Please choose an option under “Interested in” or add your question below.';
    notice.hidden = false;
  }
}

document.querySelector('#plan-another').addEventListener('click', () => {
  plannerForm.reset();
  schoolInput.setCustomValidity('');
  formView.hidden = false;
  successView.hidden = true;
  schoolInput.focus();
});

plannerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  schoolInput.setCustomValidity(schoolInput.value.trim() ? '' : 'Please enter your school’s name.');
  if (!plannerForm.reportValidity()) return;

  const brief = buildLabBrief(Object.fromEntries(new FormData(plannerForm)));
  const url = URL.createObjectURL(new Blob([brief.text], { type: 'text/plain;charset=utf-8' }));
  const download = document.createElement('a');
  download.href = url;
  download.download = brief.filename;
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  formView.hidden = true;
  successView.hidden = false;
  document.querySelector('#planner-status').textContent = `Your brief for ${schoolInput.value.trim()} has been prepared. Check your browser's downloads to find the file.`;
  document.querySelector('#planner-success-title').focus();
});
schoolInput.addEventListener('input', () => schoolInput.setCustomValidity(''));
