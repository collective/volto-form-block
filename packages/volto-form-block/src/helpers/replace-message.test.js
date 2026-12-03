/* eslint-disable no-template-curly-in-string */
import { replaceMessage } from './replace-message';

const labels = { yes: 'Sì', no: 'No' };

const subblocks = [
  { id: 'a1', field_id: 'name', label: 'Name', field_type: 'text' },
  { id: 'b2', field_id: 'consent', label: 'Consent', field_type: 'checkbox' },
];

describe('replaceMessage', () => {
  it('replaces text fields with their value', () => {
    expect(
      replaceMessage(
        'Hi ${name_name}',
        [{ label: 'Name', field_id: 'name', value: 'Ada' }],
        subblocks,
        labels,
      ),
    ).toBe('Hi Ada');
  });

  it('renders a checked checkbox with the yes label', () => {
    expect(
      replaceMessage(
        'Consent: ${consent_consent}',
        [{ label: 'Consent', field_id: 'consent', value: true }],
        subblocks,
        labels,
      ),
    ).toBe('Consent: Sì');
  });

  it('renders an unchecked checkbox, sent with the block id, with the no label', () => {
    expect(
      replaceMessage(
        'Consent: ${consent_consent}',
        [{ label: 'Consent', field_id: 'b2', value: false }],
        subblocks,
        labels,
      ),
    ).toBe('Consent: No');
  });

  it('renders a checkbox that was not sent with the no label', () => {
    expect(
      replaceMessage('Consent: ${consent_consent}', [], subblocks, labels),
    ).toBe('Consent: No');
  });

  it('falls back to the block id for checkboxes without field_id', () => {
    expect(
      replaceMessage(
        'Consent: ${consent_b2}',
        [{ label: 'Consent', field_id: 'b2', value: true }],
        [{ id: 'b2', label: 'Consent', field_type: 'checkbox' }],
        labels,
      ),
    ).toBe('Consent: Sì');
  });

  it('removes unknown placeholders and converts new lines', () => {
    expect(replaceMessage('A ${missing}\nB', [], subblocks, labels)).toBe(
      'A <br/>B',
    );
  });
});
