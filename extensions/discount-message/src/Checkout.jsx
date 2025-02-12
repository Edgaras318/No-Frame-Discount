import {
  reactExtension,
  Banner,
  BlockStack,
  Checkbox,
  Text,
  useApi,
  useApplyAttributeChange,
  useInstructions,
  useTranslate,
  useSubscription,
  useDiscountAllocations,
  useDiscountCodes
} from "@shopify/ui-extensions-react/checkout";

// 1. Choose an extension target
export default reactExtension("purchase.checkout.block.render", () => (
  <Extension />
));

function Extension() {
  const translate = useTranslate();
  const { extension } = useApi();
  const instructions = useInstructions();
  const applyAttributeChange = useApplyAttributeChange();
  const { query } = useApi();
  const discountAllocations = useDiscountAllocations();
  const discountCodes = useDiscountCodes();
  console.log('debug discountAllocations', discountAllocations);
  console.log('debug discountCodes', discountCodes);

  // console.log('aaaaaaaaaaaaaaaaaa', query.discountCodes);

 // Subscribe to applied discount codes and customer email
  // const discountCodes = useSubscription(query.discountCodes);
  // const email = useSubscription(query.customerEmail);
  // const automaticDiscounts = useSubscription(query.automaticDiscounts);

  // console.log('debug discountcodes', discountCodes);
  // console.log('debug email', email);
  // console.log('debug automaticDiscounts', automaticDiscounts);


  // 2. Check instructions for feature availability, see https://shopify.dev/docs/api/checkout-ui-extensions/apis/cart-instructions for details
  if (!instructions.attributes.canUpdateAttributes) {
    // For checkouts such as draft order invoices, cart attributes may not be allowed
    // Consider rendering a fallback UI or nothing at all, if the feature is unavailable
    return (
      <Banner title="discount message" status="warning">
        {translate("attributeChangesAreNotSupported")}
      </Banner>
    );
  }

  // 3. Render a UI
  return (
    <BlockStack border={"dotted"} padding={"tight"}>
      <Banner title="discount message">
        {translate("welcome", {
          target: <Text emphasis="italic">{extension.target}</Text>,
        })}
      </Banner>
      <Checkbox onChange={onCheckboxChange}>
        {translate("iWouldLikeAFreeGiftWithMyOrder")}
      </Checkbox>
    </BlockStack>
  );

  async function onCheckboxChange(isChecked) {
    // 4. Call the API to modify checkout
    const result = await applyAttributeChange({
      key: "requestedFreeGift",
      type: "updateAttribute",
      value: isChecked ? "yes" : "no",
    });
    console.log("applyAttributeChange result", result);
  }
}