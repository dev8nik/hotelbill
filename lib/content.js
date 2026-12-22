// Shared text used on several pages. Page-specific text is in lib/services.js and lib/cities.js.

export const need = [
  "Guest name used at check-in",
  "Hotel name and city",
  "Check-in and check-out dates",
  "Amount you paid",
  "Booking confirmation or payment record",
];

export const steps = [
  { t: "Send your stay details", d: "Fill in the form or message us with the hotel, dates and the amount you paid." },
  { t: "We check the stay", d: "Our team asks for your booking confirmation or payment record." },
  { t: "We contact the hotel", d: "We ask the hotel to find the stay in its records and issue the copy." },
  { t: "You get the hotel's bill", d: "Check the name, dates and amount, then submit it with your claim." },
];

export const billIncludes = [
  "Hotel name, address and contact details",
  "Guest name as per check-in",
  "Bill or invoice number and date",
  "Check-in and check-out dates",
  "Room charge for each night",
  "GST rate and amount, if the hotel charges GST",
  "Hotel GSTIN, if it is registered",
  "Total amount and payment status",
];

export const homeFaq = [
  ["How do I get a hotel bill for claim?", "Ask the hotel where you stayed for a copy of the bill. If you cannot reach the hotel or it does not reply, send us your stay details and proof of booking or payment, and we will follow up with the hotel for you."],
  ["Can I get a duplicate hotel bill if I lost the original?", "Usually, yes. If the stay is in the hotel's records, the hotel can issue another copy. The copy shows the same stay and amount as the original, and the hotel may mark it as a duplicate."],
  ["Can I get my hotel bill in PDF?", "Many hotels can email the bill as a PDF. When we contact the hotel, we ask for a PDF copy. If the hotel only gives a printed bill, we will tell you."],
  ["Can you give a bill for a stay that did not happen?", "No. We only help guests who really stayed, for the exact amount they paid. If the hotel cannot confirm the stay, we cannot provide a bill."],
  ["Will my company accept the bill?", "Your company decides, based on its travel policy. A bill issued by the hotel, sent with your payment proof, gives your accounts team what it normally checks."],
];

// The /faq page. Questions here are different from the short FAQs on other pages.
export const faqGroups = [
  { t: "About the service", items: [
    ["What does Hotel Bill For Claim do?", "We help guests get a copy of their hotel bill from the hotel where they stayed. People come to us when a bill is lost, was never given, or has a wrong name or company detail."],
    ["Do you make the bill yourself?", "No. The bill for your stay comes from the hotel. We collect your details, check them and follow up with the hotel."],
    ["Which hotels can you contact?", "We have tie-ups with many hotels across India. If your hotel is not one of them, we can still try to reach it with your stay details."],
    ["Can you guide me through my company's claim process?", "Yes. We explain the usual steps, check that your papers match and help you write the request. Your company makes the final decision."],
    ["Can I also book a hotel through you?", "Yes. If you have an upcoming trip, call us. Your bill will be for that booking and the amount you pay."],
  ]},
  { t: "Sending a request", items: [
    ["What proof do I need?", "A booking confirmation, a UPI, card or bank payment record, or a message or email from the hotel. This helps the hotel find the right stay."],
    ["I paid in cash. Can you still help?", "Share your booking message, check-in date and the phone number you gave at the hotel. The hotel can check its guest register. If it cannot confirm the stay, we cannot get a bill."],
    ["How long does it take?", "It depends on the hotel and how old the stay is. We will tell you what the hotel says after we contact it."],
    ["What does it cost?", "Sending a request is free. We charge a consultancy fee for our work, and we tell you the amount before we start. The fee pays for our help. It is separate from the hotel's bill and is never added to it."],
  ]},
  { t: "Changes and corrections", items: [
    ["Can the hotel correct a spelling mistake in my name?", "Often, yes. The hotel may ask for the ID you used at check-in."],
    ["Can you increase the bill amount or change the dates?", "No. The bill must match your real stay and the amount you paid."],
    ["Can my company GSTIN be added after check-out?", "The hotel decides. It depends on whether it has already reported the invoice in its GST return, so ask as early as you can."],
  ]},
  { t: "Old and online bookings", items: [
    ["Can I get a bill for an old stay?", "Sometimes. Hotels keep billing records, but a recent stay is much easier to find. Send the exact dates to help the hotel search."],
    ["I booked on a travel website. Who gives the bill?", "Check your booking account first, because many websites keep a downloadable invoice there. If you paid at the hotel, the hotel gives the bill."],
    ["The hotel has closed or changed its name. What can I do?", "Send us the old name and address. If the owner still has the records we can ask, but there is no guarantee. Your payment record may then be your best proof."],
  ]},
];
