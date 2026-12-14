import { getFieldName } from '../components/utils';

const formatValue = (value, booleanLabels) => {
  if (typeof value === 'boolean') {
    return value ? booleanLabels.yes : booleanLabels.no;
  }
  return value ?? '';
};

/**
 * Replaces the `${field_id}` placeholders of the custom thank-you message
 * with the submitted values, rendering booleans (checkboxes) as yes/no labels.
 */
export const replaceMessage = (
  text,
  sentData = [],
  booleanLabels = { yes: 'Yes', no: 'No' },
) => {
  let message = text;
  sentData.forEach(({ label, field_id, value }) => {
    message = message.replaceAll(
      '${' + getFieldName(label, field_id) + '}',
      formatValue(value, booleanLabels),
    );
  });
  message = message.replaceAll(/\$\{[^}]*\}/gm, ''); //replace empty fields with nothing
  message = message.replaceAll('\n', '<br/>');
  return message;
};
