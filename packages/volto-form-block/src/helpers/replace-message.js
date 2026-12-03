import { getFieldName } from 'volto-form-block/components/utils';

const placeholder = (label, id) => '${' + getFieldName(label, id) + '}';

const isChecked = (value) =>
  value === true || value === 'true' || value === 'True';

/**
 * Replaces the `${field_id}` placeholders of the custom thank-you message
 * with the submitted values, rendering checkbox fields as yes/no labels.
 */
export const replaceMessage = (
  text,
  sentData = [],
  subblocks = [],
  checkboxLabels = { yes: 'Yes', no: 'No' },
) => {
  let message = text;
  const checkboxEntries = [];

  subblocks
    .filter((subblock) => subblock.field_type === 'checkbox')
    .forEach((subblock) => {
      // An unchecked checkbox is sent with the block id instead of the custom
      // field_id, and one never touched is not sent at all.
      const entry = sentData.find(
        (item) =>
          item.field_id === subblock.field_id || item.field_id === subblock.id,
      );
      if (entry) checkboxEntries.push(entry);
      message = message.replaceAll(
        placeholder(subblock.label, subblock.field_id ?? subblock.id),
        isChecked(entry?.value) ? checkboxLabels.yes : checkboxLabels.no,
      );
    });

  sentData
    .filter((item) => !checkboxEntries.includes(item))
    .forEach((item) => {
      message = message.replaceAll(
        placeholder(item.label, item.field_id),
        item.value ?? '',
      );
    });

  message = message.replaceAll(/\$\{[^}]*\}/gm, ''); //replace empty fields with nothing
  message = message.replaceAll('\n', '<br/>');
  return message;
};
