import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useState} from 'preact/hooks';

const GIFT_WRAP_KEY = 'gift_wrap';
const GIFT_MESSAGE_KEY = 'gift_message';
const HIDE_PRICES_KEY = 'hide_prices';
const CALL_BEFORE_DELIVERY_KEY = 'call_before_delivery';
const DELIVERY_NOTE_KEY = 'delivery_note';

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const canUpdateAttributes =
    shopify.instructions.value.attributes.canUpdateAttributes;

  const attributes = shopify.attributes.value;

  const giftWrapEnabled = getAttr(attributes, GIFT_WRAP_KEY) === 'true';
  const hidePricesEnabled = getAttr(attributes, HIDE_PRICES_KEY) === 'true';
  const callBeforeDelivery =
    getAttr(attributes, CALL_BEFORE_DELIVERY_KEY) === 'true';

  const [giftMessage, setGiftMessage] = useState(
    getAttr(attributes, GIFT_MESSAGE_KEY) ?? '',
  );
  const [deliveryNote, setDeliveryNote] = useState(
    getAttr(attributes, DELIVERY_NOTE_KEY) ?? '',
  );

  if (!canUpdateAttributes) {
    return (
      <s-banner heading={shopify.i18n.translate('giftOptions')} tone="warning">
        {shopify.i18n.translate('attributeChangesNotSupported')}
      </s-banner>
    );
  }

  return (
    <s-stack gap="large">
      <s-stack
        gap="small"
        padding="base"
        background="subdued"
        borderRadius="large"
      >
        <s-stack direction="inline" gap="small" alignItems="center">
          <s-icon type="gift-card" tone="info" />
          <s-heading>{shopify.i18n.translate('giftOptions')}</s-heading>
        </s-stack>
        <s-text color="subdued">
          {shopify.i18n.translate('giftOptionsDescription')}
        </s-text>

        <s-divider />

        <s-stack gap="base">
          <s-checkbox
            checked={giftWrapEnabled}
            onChange={(event) => onToggleAttribute(event, GIFT_WRAP_KEY)}
            label={shopify.i18n.translate('giftWrapLabel')}
          />
          <s-checkbox
            checked={hidePricesEnabled}
            onChange={(event) => onToggleAttribute(event, HIDE_PRICES_KEY)}
            label={shopify.i18n.translate('hidePricesLabel')}
          />
          <s-text-area
            label={shopify.i18n.translate('giftMessageLabel')}
            value={giftMessage}
            rows={3}
            maxLength={200}
            onChange={(event) =>
              setGiftMessage((event.target as HTMLTextAreaElement).value)
            }
            onBlur={(event) => onTextAttributeBlur(event, GIFT_MESSAGE_KEY)}
          />
          <s-text type="small" color="subdued">
            {shopify.i18n.translate('giftMessageHint', {
              count: String(giftMessage.length),
            })}
          </s-text>
        </s-stack>
      </s-stack>

      <s-stack
        gap="small"
        padding="base"
        background="subdued"
        borderRadius="large"
      >
        <s-stack direction="inline" gap="small" alignItems="center">
          <s-icon type="delivery" tone="info" />
          <s-heading>{shopify.i18n.translate('deliveryOptions')}</s-heading>
        </s-stack>
        <s-text color="subdued">
          {shopify.i18n.translate('deliveryOptionsDescription')}
        </s-text>

        <s-divider />

        <s-stack gap="base">
          <s-checkbox
            checked={callBeforeDelivery}
            onChange={(event) =>
              onToggleAttribute(event, CALL_BEFORE_DELIVERY_KEY)
            }
            label={shopify.i18n.translate('callBeforeDeliveryLabel')}
          />
          <s-text-area
            label={shopify.i18n.translate('deliveryNoteLabel')}
            value={deliveryNote}
            rows={2}
            maxLength={200}
            onChange={(event) =>
              setDeliveryNote((event.target as HTMLTextAreaElement).value)
            }
            onBlur={(event) => onTextAttributeBlur(event, DELIVERY_NOTE_KEY)}
          />
          <s-text type="small" color="subdued">
            {shopify.i18n.translate('deliveryNoteHint')}
          </s-text>
        </s-stack>
      </s-stack>

      <s-stack
        gap="base"
        padding="base"
        border="base"
        borderRadius="large"
      >
        <s-stack direction="inline" gap="small" alignItems="center">
          <s-icon type="lock" tone="success" />
          <s-text type="emphasis">
            {shopify.i18n.translate('trustHeading')}
          </s-text>
        </s-stack>

        <s-grid
          gridTemplateColumns="1fr 1fr 1fr"
          gap="base"
        >
          <TrustItem
            icon="return"
            label={shopify.i18n.translate('trustReturn')}
          />
          <TrustItem
            icon="delivered"
            label={shopify.i18n.translate('trustPackaging')}
          />
          <TrustItem
            icon="email"
            label={shopify.i18n.translate('trustSupport')}
          />
        </s-grid>
      </s-stack>
    </s-stack>
  );
}

function TrustItem({
  icon,
  label,
}: {
  icon: 'return' | 'delivered' | 'email';
  label: string;
}) {
  return (
    <s-stack gap="small-100" alignItems="center">
      <s-icon type={icon} tone="success" size="large" />
      <s-text type="small" color="subdued">
        {label}
      </s-text>
    </s-stack>
  );
}

function getAttr(
  attributes: {key: string; value: string}[],
  key: string,
): string | undefined {
  return attributes.find((attr) => attr.key === key)?.value;
}

async function onToggleAttribute(event: Event, key: string) {
  const isChecked = (event.target as HTMLInputElement).checked;

  await shopify.applyAttributeChange(
    isChecked
      ? {type: 'updateAttribute', key, value: 'true'}
      : {type: 'removeAttribute', key},
  );
}

async function onTextAttributeBlur(event: Event, key: string) {
  const value = (event.target as HTMLTextAreaElement).value.trim();

  if (!value) {
    await shopify.applyAttributeChange({type: 'removeAttribute', key});
    return;
  }

  await shopify.applyAttributeChange({
    type: 'updateAttribute',
    key,
    value,
  });
}
