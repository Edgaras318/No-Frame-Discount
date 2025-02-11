// @ts-check
import { DiscountApplicationStrategy } from "../generated/api";

/**
 * @typedef {import("../generated/api").RunInput} RunInput
 * @typedef {import("../generated/api").FunctionRunResult} FunctionRunResult
 */

/**
 * @type {FunctionRunResult}
 */
const EMPTY_DISCOUNT = {
  discountApplicationStrategy: DiscountApplicationStrategy.First,
  discounts: [],
};

/**
 * @param {RunInput} input
 * @returns {FunctionRunResult}
 */
export function run(input) {
  let eligibleCustomer = false;
  if(input.cart.buyerIdentity?.customer?.hasTags) {
    for(const customerHasTag of input.cart.buyerIdentity?.customer?.hasTags) {
      if(customerHasTag.tag === 'no_frame_discount_applicable' && customerHasTag.hasTag) {
        eligibleCustomer = true;
      } 
    }
  }
  if(!eligibleCustomer) {
    return EMPTY_DISCOUNT;
  }
  const targets = input.cart.lines.filter((line) => line.no_frame_price)
  .map((line) => {
    const currentAmount = parseFloat(line.cost.totalAmount.amount) * 100;
    const noFramePrice = parseFloat(line.no_frame_price?.value ? line.no_frame_price.value : line.cost.totalAmount.amount);
    const percent = (currentAmount - noFramePrice) / 100.0;
    return ({
      targets: [
        {
          cartLine: {
            id: line.id
          }
        }
      ],
      value: {
        fixedAmount: {
          amount: percent.toString()
        }
      }
    })
  })


  return targets.length ? {
    discounts: targets,
    discountApplicationStrategy: DiscountApplicationStrategy.All
  } : EMPTY_DISCOUNT;
};