export function buildLabBrief(values) {
  const school = values.school.trim();
  const classes = values.classes.trim();
  const space = values.space.trim();
  const students = Number(values.students);
  if (!school || !classes || !space) {
    throw new TypeError('School, classes, and available space are required.');
  }
  if (!Number.isInteger(students) || students < 1 || students > 200) {
    throw new RangeError('Students per session must be a whole number between 1 and 200.');
  }

  const text = [
    'WEBSTER ROBOTICS & AI',
    'Your school robotics lab brief',
    '=============================',
    '',
    `School: ${school}`,
    `Classes: ${classes}`,
    `Students per session: ${students}`,
    `Available space: ${space}`,
    ...(values.interest?.trim() ? [`Interested in: ${values.interest.trim()}`] : []),
    ...(values.contactName?.trim() ? [`Contact name: ${values.contactName.trim()}`] : []),
    ...(values.email?.trim() ? [`School email: ${values.email.trim()}`] : []),
    '',
    'OUR IDEAS & QUESTIONS',
    values.goals?.trim() || 'To explore together with the school team.',
    '',
    'DISCUSSION CHECKLIST',
    '- Available room size and layout',
    '- Budget, equipment quantities, and setup timeline',
    '- Age-appropriate activities and supervised tool use',
    '- Teacher preparation and agreed support',
    '- Project schedule and opportunities to share learning',
    '',
    'NEXT STEP',
    'Call the Webster team: +91 63876 02828 or +91 88817 07285',
    'Website: https://websterai.in/',
    '',
    'This is a planning brief, not a quotation, booking, or submitted enquiry.',
    'No information has been stored or sent by the website.',
    '',
    'Small sparks. Lifelong learners.',
  ].join('\r\n');
  const slug = school.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'school';
  return { text, filename: `${slug}-robotics-lab-brief.txt` };
}
