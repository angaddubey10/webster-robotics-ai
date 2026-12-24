import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLabBrief } from '../src/brief.js';

const required = {
  school: ' Curiosity Public School ',
  classes: 'All classes (3–8)',
  students: '25',
  space: 'A dedicated classroom',
};

test('creates a school-specific brief with contact details, goals, and an honest next step', () => {
  const brief = buildLabBrief({
    ...required,
    interest: 'Teacher training',
    contactName: ' School Coordinator ',
    email: ' coordinator@example.edu ',
    goals: 'Build a sensor-powered garden.',
  });
  assert.equal(brief.filename, 'curiosity-public-school-robotics-lab-brief.txt');
  for (const text of [
    'School: Curiosity Public School',
    'Classes: All classes (3–8)',
    'Students per session: 25',
    'Available space: A dedicated classroom',
    'Interested in: Teacher training',
    'Contact name: School Coordinator',
    'School email: coordinator@example.edu',
    'Build a sensor-powered garden.',
    'Call the Webster team:',
    'not a quotation, booking, or submitted enquiry',
    'No information has been stored or sent',
  ]) assert.ok(brief.text.includes(text), text);
});

test('omits empty optional contact fields and keeps a safe filename for a non-Latin school name', () => {
  const brief = buildLabBrief({ ...required, school: 'विद्यालय', contactName: '  ', email: '', goals: '' });
  assert.equal(brief.filename, 'school-robotics-lab-brief.txt');
  assert.ok(brief.text.includes('School: विद्यालय'));
  assert.ok(brief.text.includes('To explore together with the school team.'));
  assert.ok(!brief.text.includes('Contact name:'));
  assert.ok(!brief.text.includes('School email:'));
  assert.ok(!brief.text.includes('undefined'));
});

test('rejects whitespace-only required fields', () => {
  for (const field of ['school', 'classes', 'space']) {
    assert.throws(() => buildLabBrief({ ...required, [field]: '  ' }), TypeError);
  }
});

test('rejects invalid group sizes and accepts both supported boundaries', () => {
  for (const students of ['', '0', '-1', '2.5', '201', 'abc']) {
    assert.throws(() => buildLabBrief({ ...required, students }), RangeError);
  }
  for (const students of ['1', '200']) {
    assert.ok(buildLabBrief({ ...required, students }).text.includes(`Students per session: ${students}`));
  }
});
