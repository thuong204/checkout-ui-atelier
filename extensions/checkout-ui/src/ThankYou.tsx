import '@shopify/ui-extensions/preact';
import {render} from 'preact';

export default async () => {
  render(<ThankYouExtension />, document.body);
};

function ThankYouExtension() {
  const confirmation = shopify.orderConfirmation.value;
  const orderNumber = confirmation.number;
  const isFirstOrder = confirmation.isFirstOrder;

  return (
    <s-stack gap="large">
      <s-stack
        gap="base"
        padding="base"
        background="subdued"
        borderRadius="large"
        alignItems="center"
      >
        <s-icon type="check-circle-filled" tone="success" size="large-100" />
        <s-heading>{shopify.i18n.translate('thankYouTitle')}</s-heading>
        <s-text color="subdued">
          {shopify.i18n.translate('thankYouSubtitle')}
        </s-text>

        {orderNumber ? (
          <s-stack
            gap="small-100"
            padding="base"
            border="base"
            borderRadius="base"
            alignItems="center"
          >
            <s-text type="small" color="subdued">
              {shopify.i18n.translate('orderNumberLabel')}
            </s-text>
            <s-text type="emphasis">#{orderNumber}</s-text>
          </s-stack>
        ) : null}

        {isFirstOrder ? (
          <s-banner tone="success" heading={shopify.i18n.translate('firstOrderHeading')}>
            {shopify.i18n.translate('firstOrderMessage')}
          </s-banner>
        ) : null}
      </s-stack>

      <s-stack
        gap="base"
        padding="base"
        border="base"
        borderRadius="large"
      >
        <s-stack direction="inline" gap="small" alignItems="center">
          <s-icon type="email" tone="info" />
          <s-text type="emphasis">
            {shopify.i18n.translate('nextStepsHeading')}
          </s-text>
        </s-stack>
        <s-text color="subdued">
          {shopify.i18n.translate('nextStepsMessage')}
        </s-text>
      </s-stack>
    </s-stack>
  );
}
