/* eslint-disable no-template-curly-in-string */
import { replaceMessage } from './replace-message';

const labels = { yes: 'Sì', no: 'No' };

describe('replaceMessage', () => {
  it('replaces text fields with their value', () => {
    expect(
      replaceMessage(
        'Hi ${name_name}',
        [{ label: 'Name', field_id: 'name', value: 'Ada' }],
        labels,
      ),
    ).toBe('Hi Ada');
  });

  it('renders true with the yes label', () => {
    expect(
      replaceMessage(
        'Consent: ${consent_consent}',
        [{ label: 'Consent', field_id: 'consent', value: true }],
        labels,
      ),
    ).toBe('Consent: Sì');
  });

  it('renders false with the no label', () => {
    expect(
      replaceMessage(
        'Consent: ${consent_consent}',
        [{ label: 'Consent', field_id: 'consent', value: false }],
        labels,
      ),
    ).toBe('Consent: No');
  });

  it('removes unknown placeholders and converts new lines', () => {
    expect(replaceMessage('A ${missing}\nB', [], labels)).toBe('A <br/>B');
  });
});
