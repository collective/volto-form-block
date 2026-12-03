import React from 'react';
import { useIntl, defineMessages } from 'react-intl';
import { Message, Button } from 'semantic-ui-react';
import { replaceMessage } from 'volto-form-block/helpers/replace-message';

const messages = defineMessages({
  success: {
    id: 'form_submit_success',
    defaultMessage: 'Sent!',
  },
  reset: {
    id: 'form_reset',
    defaultMessage: 'Clear',
  },
  formValueYes: {
    id: 'form_formValueYes',
    defaultMessage: 'Yes',
  },
  formValueNo: {
    id: 'form_formValueNo',
    defaultMessage: 'No',
  },
});

const FormResult = ({ formState, data, resetFormState }) => {
  const intl = useIntl();
  return (
    <Message positive role="alert">
      {/* Custom message */}
      {data.send_message ? (
        <p
          dangerouslySetInnerHTML={{
            __html: replaceMessage(
              data.send_message,
              formState.result.data,
              data.subblocks,
              {
                yes: intl.formatMessage(messages.formValueYes),
                no: intl.formatMessage(messages.formValueNo),
              },
            ),
          }}
        />
      ) : (
        <>
          {/* Default message */}
          <Message.Header as="h4">
            {intl.formatMessage(messages.success)}
          </Message.Header>
          <p>{formState.result.message}</p>
        </>
      )}
      {/* Back button */}
      <Button
        secondary
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          resetFormState();
        }}
      >
        {intl.formatMessage(messages.reset)}
      </Button>
    </Message>
  );
};
export default FormResult;
