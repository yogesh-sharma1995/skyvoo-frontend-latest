import React from 'react';
import { Receipt, Check } from 'lucide-react';

const PaymentDetails = ({
  // Legacy string props
  fare,
  taxesAndFees,
  totalAmount,

  // Rich structured props matching BookingDetails
  isRoundTripBooking = false,
  amountToPay,
  baseFare,
  taxes,
  subTotal,

  onwardBaseFareFormatted,
  returnBaseFareFormatted,

  onwardTaxesAndFeeFormatted,
  returnTaxesAndFeeFormatted,

  onwardSubTotalFormatted,
  returnSubTotalFormatted,

  airlineGst = 0,
  managementFee = 0,
  managementFeeTax = 0,
  otherTaxes = 0,
  fuelSurcharge = 0,
  carrierMiscFee = 0,

  totalBaggageMealSeatAmount = 0,
  baggageTotal = 0,
  mealTotal = 0,
  seatTotal = 0,
}) => {
  const parseNum = (val) => {
    if (val === undefined || val === null) return 0;
    if (typeof val === 'number') return isNaN(val) ? 0 : val;
    const str = String(val).trim();
    const num = parseFloat(str.replace(/[^0-9.-]+/g, ''));
    return isNaN(num) ? 0 : num;
  };

  const resolvedAmountToPay = amountToPay !== undefined && amountToPay !== null ? amountToPay : parseNum(totalAmount);
  const resolvedBaseFare = baseFare !== undefined && baseFare !== null ? baseFare : parseNum(fare);
  const resolvedTaxes = taxes !== undefined && taxes !== null ? taxes : parseNum(taxesAndFees);
  const resolvedSubTotal = subTotal !== undefined && subTotal !== null ? subTotal : (resolvedBaseFare + resolvedTaxes);

  return (
    <div
      className="w-full overflow-hidden border border-[#ecd2d4] shadow-xs bg-white text-left text-slate-800 payment-details"
      style={{ breakInside: 'avoid', pageBreakInside: 'avoid' }}
    >
      {/* Header Bar matching ticket sections (Flight Details, Passenger Details) */}
      <div className="bg-[#85161a]/15 text-[#85161a] px-2.5 py-1 sm:px-3 sm:py-1 flex items-center justify-between border-b border-[#ecd2d4]">
        <div className="flex items-center gap-1.5">
          <Receipt className="w-3.5 h-3.5 text-[#85161a]" />
          <h2 className="text-[10px] sm:text-[10.5px] font-bold tracking-wide text-[#85161a]">
            Fare Summary
          </h2>
        </div>
        <span className="text-[9.5px] sm:text-[10px] font-bold text-[#85161a]">
          Total: ₹ {Math.ceil(resolvedAmountToPay).toLocaleString('en-IN')}
        </span>
      </div>

      {/* Fare Table Body - Compact with ticket font sizes to prevent page breaking */}
      <div className="p-2 sm:p-2.5 space-y-1.5 bg-white text-[9.5px] sm:text-[10px]">
        {/* Multi-trip Onward/Return Column Header */}
        {isRoundTripBooking && (
          <div className="grid grid-cols-12 gap-1 font-bold text-slate-500 pb-1 border-b border-[#ecd2d4] text-[9px] sm:text-[9.5px]">
            <div className="col-span-4">&nbsp;</div>
            <div className="col-span-4 text-right text-slate-700 font-bold uppercase tracking-wider">ONWARD</div>
            <div className="col-span-4 text-right text-slate-700 font-bold uppercase tracking-wider">RETURN</div>
          </div>
        )}

        {/* Base Fare */}
        <div className="py-0.5">
          {isRoundTripBooking ? (
            <div className="grid grid-cols-12 gap-1 items-center">
              <div className="col-span-4 font-semibold text-blue-700">Base fare</div>
              <div className="col-span-4 text-right font-bold text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(onwardBaseFareFormatted || 0).toLocaleString('en-IN')}
              </div>
              <div className="col-span-4 text-right font-bold text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(returnBaseFareFormatted || 0).toLocaleString('en-IN')}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span className="font-semibold text-blue-700">Base fare</span>
              <span className="font-bold text-slate-800 whitespace-nowrap tabular-nums">
                ₹ {Math.ceil(resolvedBaseFare).toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        {/* Taxes & Fees */}
        <div className="py-1 border-t border-[#ecd2d4]">
          {isRoundTripBooking ? (
            <div className="grid grid-cols-12 gap-1 items-center mb-1">
              <div className="col-span-4 font-semibold text-blue-700">Taxes and fees</div>
              <div className="col-span-4 text-right font-bold text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(onwardTaxesAndFeeFormatted || 0).toLocaleString('en-IN')}
              </div>
              <div className="col-span-4 text-right font-bold text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(returnTaxesAndFeeFormatted || 0).toLocaleString('en-IN')}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-blue-700">Taxes and fees</span>
              <span className="font-bold text-slate-800">
                ₹ {Math.ceil(resolvedTaxes).toLocaleString('en-IN')}
              </span>
            </div>
          )}

          {/* Tax Breakdown */}
          <div className="space-y-0.5 pl-2 text-[9px] sm:text-[9.5px] text-slate-600">
            {airlineGst > 0 && (
              <div className="flex items-center justify-between">
                <span>Airline GST</span>
                <span>₹ {Math.ceil(airlineGst).toLocaleString('en-IN')}</span>
              </div>
            )}
            {managementFee > 0 && (
              <div className="flex items-center justify-between">
                <span>Management Fee</span>
                <span>₹ {Math.ceil(managementFee).toLocaleString('en-IN')}</span>
              </div>
            )}
            {managementFeeTax > 0 && (
              <div className="flex items-center justify-between">
                <span>Management Fee Tax</span>
                <span>₹ {Math.ceil(managementFeeTax).toLocaleString('en-IN')}</span>
              </div>
            )}
            {otherTaxes > 0 && (
              <div className="flex items-center justify-between">
                <span>Other Taxes</span>
                <span>₹ {Math.ceil(otherTaxes).toLocaleString('en-IN')}</span>
              </div>
            )}
            {fuelSurcharge > 0 && (
              <div className="flex items-center justify-between">
                <span>Fuel Surcharge (YQ)</span>
                <span>₹ {Math.ceil(fuelSurcharge).toLocaleString('en-IN')}</span>
              </div>
            )}
            {carrierMiscFee > 0 && (
              <div className="flex items-center justify-between">
                <span>Carrier Misc Fee (YR)</span>
                <span>₹ {Math.ceil(carrierMiscFee).toLocaleString('en-IN')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Sub Total */}
        <div className="py-1 border-t border-[#ecd2d4]">
          {isRoundTripBooking ? (
            <div className="grid grid-cols-12 gap-1 items-center font-semibold">
              <div className="col-span-4 text-slate-700">Sub Total</div>
              <div className="col-span-4 text-right text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(onwardSubTotalFormatted || 0).toLocaleString('en-IN')}
              </div>
              <div className="col-span-4 text-right text-slate-800 whitespace-nowrap tabular-nums">
                ₹{Math.ceil(returnSubTotalFormatted || 0).toLocaleString('en-IN')}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between font-semibold text-slate-700">
              <span>Sub Total</span>
              <span className="text-slate-800">
                ₹ {Math.ceil(resolvedSubTotal).toLocaleString('en-IN')}
              </span>
            </div>
          )}
        </div>

        {/* Meal, Baggage & Seat (if any) */}
        {totalBaggageMealSeatAmount > 0 && (
          <div className="py-1 border-t border-[#ecd2d4]">
            <div className="flex items-center justify-between font-semibold text-slate-800 mb-0.5">
              <span>Meal, Baggage & Seat</span>
              <span>₹ {Math.ceil(totalBaggageMealSeatAmount).toLocaleString('en-IN')}</span>
            </div>
            <div className="space-y-0.5 pl-2 text-[9px] sm:text-[9.5px] text-slate-600">
              {baggageTotal > 0 && (
                <div className="flex items-center justify-between">
                  <span>Baggage</span>
                  <span>₹ {Math.ceil(baggageTotal).toLocaleString('en-IN')}</span>
                </div>
              )}
              {mealTotal > 0 && (
                <div className="flex items-center justify-between">
                  <span>Meal</span>
                  <span>₹ {Math.ceil(mealTotal).toLocaleString('en-IN')}</span>
                </div>
              )}
              {seatTotal > 0 && (
                <div className="flex items-center justify-between">
                  <span>Seat</span>
                  <span>₹ {Math.ceil(seatTotal).toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Amount to Pay */}
        <div className="border-t border-[#ecd2d4] pt-1.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {/* <span className="text-[10px] sm:text-[10.5px] font-bold text-blue-700">Amount to Pay</span>
            <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 text-[8.5px] sm:text-[9px] px-1.5 py-0.5 rounded-full">
              <Check className="w-2.5 h-2.5" /> Paid & Confirmed
            </span> */}
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#85161a]">
            ₹ {Math.ceil(resolvedAmountToPay).toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetails;
