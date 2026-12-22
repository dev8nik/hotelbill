// One entry = one page. Each page has its own keyword so pages do not compete with each other.
// Section types: p (paragraphs), list (bullets), steps (numbered), table, links
export const services = {
  "hotel-claim-help": {
    keyword: "hotel claim process help",
    nav: "Claim Process Help",
    title: "Hotel Claim Help: Guidance on Reimbursement Steps",
    description: "Not sure how to claim your hotel bill from your company? Our consultants explain the steps, check your papers and help you write the request.",
    h1: "Help with your hotel claim process",
    intro: "If this is your first hotel claim, or your last one was sent back, we can guide you. We explain what to submit, check your papers and help you write to your company.",
    sections: [
      { h: "What we do for you", list: ["Go through your company's travel policy with you", "List the papers your claim needs", "Check that names, dates and amounts match", "Follow up with the hotel if a bill is missing", "Help you write the claim email or letter", "Help you reply if accounts asks a question"] },
      { h: "How the consultation works", steps: [
        { t: "Tell us about your claim", d: "Share your trip dates, the papers you have and what your company has asked for." },
        { t: "We tell you our fee", d: "You decide after you know the amount. There is no charge for asking." },
        { t: "We review and guide", d: "You get a clear list of what is ready, what is missing and what to do next." },
        { t: "You submit the claim", d: "The claim goes from you to your company, using your own login or email." },
      ]},
      { h: "What our fee covers", p: [
        "Our consultancy fee pays for our time and follow-up. It is not part of your hotel cost, so please do not add it to your hotel claim.",
        "We cannot promise that your company will approve the claim. That decision depends on its policy and your papers.",
      ]},
      { h: "What to send us", list: ["Your company's travel policy or claim form", "Hotel bill, if you have it", "Booking confirmation", "Payment proof", "Any reply from your accounts team"] },
    ],
    faq: [
      ["Can you submit the claim for me?", "No. You submit it yourself, because your company needs the claim to come from you. We help you prepare it."],
      ["Do you help HR and accounts teams?", "Yes. We can help a team collect missing hotel bills for its employees' trips. Call us to discuss it."],
      ["Do you give tax advice?", "No. We help with hotel bills and company claims. For tax questions, please speak to a chartered accountant."],
    ],
    related: ["hotel-bill-for-reimbursement", "lost-hotel-bill", "hotel-bill-format"],
  },
  "lost-hotel-bill": {
    keyword: "lost / duplicate hotel bill",
    nav: "Lost or Duplicate Hotel Bill",
    title: "Lost Hotel Bill? Get a Duplicate Copy for Your Claim",
    description: "Lost your hotel bill after check-out? See how to get a duplicate copy from the hotel, what proof to keep ready and how we can follow up for you.",
    h1: "Lost your hotel bill? Get a duplicate copy",
    intro: "If you stayed at a hotel and lost the bill, the hotel can usually give you a duplicate from its records. We contact the hotel for you and ask for the copy.",
    sections: [
      { h: "How to get a duplicate hotel bill", steps: [
        { t: "Search your phone first", d: "Look for the hotel name in your email, WhatsApp and SMS. Many hotels send the bill at check-out." },
        { t: "Check the booking website", d: "If you booked online, open your trip details and look for an invoice." },
        { t: "Ask the hotel", d: "Give the front desk your name, stay dates and the phone number used at check-in." },
        { t: "Send it to us if you are stuck", d: "If the hotel does not reply or you have lost its contact details, we will follow up." },
      ]},
      { h: "Original bill and duplicate bill: what is the difference?", p: [
        "A duplicate is a second copy of the same bill. It has the same bill number, stay dates and amount. The hotel may print \"Duplicate\" or \"Copy\" on it, and that is normal.",
        "A new bill with different dates or a different amount is not a duplicate. We do not provide that.",
      ]},
      { h: "Details that help the hotel find your stay", list: ["Guest name exactly as given at check-in", "Phone number given to the hotel", "Check-in and check-out dates", "Room number, if you remember it", "UPI, card or bank reference", "Booking ID, if booked online"] },
      { h: "If the hotel cannot find the bill", p: [
        "Ask your accounts team if it accepts a payment record with a signed lost-bill declaration. Many companies have a form for this. It is better to declare a lost bill than to submit a paper that does not match your stay.",
      ]},
    ],
    faq: [
      ["Is a duplicate hotel bill valid for claim?", "Many companies accept a duplicate issued by the hotel, but the final decision is with your company. Tell your accounts team that the original was lost."],
      ["Will the duplicate bill have today's date?", "It should carry the original bill date. The hotel may also show the date on which it printed the copy."],
      ["Can someone else collect my bill?", "Hotels protect guest details, so the hotel may ask for your permission or ID before it shares the bill with anyone else."],
    ],
    related: ["hotel-bill-pdf", "hotel-bill-for-reimbursement", "hotel-bill-format"],
  },
  "hotel-bill-for-reimbursement": {
    keyword: "hotel bill for reimbursement",
    nav: "Hotel Bill for Reimbursement",
    title: "Hotel Bill for Reimbursement: What Your Company Needs",
    description: "Need a hotel bill for reimbursement? Check what your accounts team looks for, which papers to attach and how to get a missing bill from the hotel.",
    h1: "Hotel bill for reimbursement",
    intro: "To get your hotel expense reimbursed, your company usually needs the hotel's bill and proof that you paid it. If the bill is missing, we can help you get it from the hotel.",
    sections: [
      { h: "What accounts teams usually check", list: ["Your name is on the bill", "Dates match your approved trip", "Amount matches your payment record", "The bill has a number and date", "Room, food and other charges are shown separately", "Company name and GSTIN, if your company asks for them"] },
      { h: "Papers to attach with your claim", p: ["Most companies ask for some or all of these. Check your travel policy for the exact list."], list: ["Hotel bill or tax invoice", "UPI, card or bank payment proof", "Trip approval email", "Travel tickets", "Claim form"] },
      { h: "Why hotel claims are sent back", table: { head: ["Problem", "What to do"], rows: [
        ["Bill is missing", "Ask the hotel for a duplicate copy"],
        ["Only a booking voucher is attached", "Ask for the final bill. A voucher shows a booking, not a completed stay"],
        ["Name does not match", "Ask the hotel to correct the spelling using your ID"],
        ["Bill and payment differ", "Ask the hotel for the itemised bill and explain any advance or refund"],
        ["Company GSTIN is missing", "Ask the hotel quickly if it can correct the invoice"],
      ]}},
      { h: "Claim only what you paid", p: [
        "Your claim should match your real stay and payment. We do not add nights, raise amounts or change dates. This protects you if your company checks the bill with the hotel.",
      ]},
    ],
    faq: [
      ["Can I claim food and laundry on the hotel bill?", "It depends on your company policy. An itemised bill makes it easy for your accounts team to separate room, food and other charges."],
      ["What if my hotel cost more than the company limit?", "Your company will usually pay only up to its limit, unless your manager approved more. Submit the real bill and mention the approval."],
      ["Is a payment screenshot enough for reimbursement?", "It proves that you paid, but not what you paid for. Most companies ask for the hotel bill as well."],
    ],
    related: ["lost-hotel-bill", "hotel-gst-bill", "hotel-bill-format"],
  },
  "hotel-bill-pdf": {
    keyword: "hotel bill in PDF",
    nav: "Hotel Bill in PDF",
    title: "Hotel Bill in PDF: How to Get a Copy From Your Hotel",
    description: "Need your hotel bill in PDF for an expense claim? Learn where to find it, how to ask the hotel for it and what to check before you upload it.",
    h1: "Get your hotel bill in PDF",
    intro: "Most expense apps ask you to upload a file, so a PDF from the hotel is the easiest copy to use. If you do not have one, we can ask the hotel to email it.",
    sections: [
      { h: "Where to find your hotel bill PDF", list: ["Email from the hotel, sent around check-out", "WhatsApp or SMS link from the front desk", "\"My trips\" or \"Bookings\" on the website you used", "The hotel chain's app or guest login"] },
      { h: "What to write to the hotel", p: [
        "You can copy this message:",
        "\"Hello, I stayed at your hotel from [check-in date] to [check-out date]. The booking was in the name of [guest name], phone [number]. Please email me a PDF copy of my final bill. Thank you.\"",
      ]},
      { h: "You only have a paper bill?", p: [
        "Scan it with your phone in good light and save it as a PDF. Keep all four corners, the bill number and the total clearly visible. Do not edit any text. Keep the paper copy until your claim is paid.",
      ]},
      { h: "Check the PDF before you upload it", list: ["It is the final bill, not a booking voucher", "Every page is included", "Name, dates and total are readable", "The file size is within your expense app's limit"] },
    ],
    faq: [
      ["Is a PDF hotel bill valid without a stamp?", "Many hotels send computer-generated bills without a stamp. Whether that is enough depends on your company, so ask your accounts team if you are not sure."],
      ["The hotel sent a photo instead of a PDF. Can I use it?", "If it is clear and complete, you can save it as a PDF. Ask your accounts team if it accepts a photo, or ask the hotel for the computer copy."],
      ["Can I download a hotel bill PDF from this website?", "No. A bill has to come from the hotel where you stayed. We help you request it."],
    ],
    related: ["lost-hotel-bill", "hotel-bill-format", "hotel-bill-for-reimbursement"],
  },
  "hotel-gst-bill": {
    keyword: "hotel GST bill",
    nav: "Hotel GST Bill",
    title: "Hotel GST Bill for Company Claim: Rates and Details",
    description: "Hotel GST bill explained in simple words: 5% and 18% rates, CGST and SGST, company GSTIN, and how to ask the hotel for a missing GST invoice.",
    h1: "Hotel GST bill for company claims",
    intro: "If your company asks for a GST bill, it needs the hotel's tax invoice with the hotel's GSTIN. Here is what to check, and how we can help if you did not get one.",
    sections: [
      { h: "GST rate on hotel rooms", table: { head: ["Room value per day", "GST rate"], rows: [["Up to ₹7,500", "5%"], ["Above ₹7,500", "18%"]] }, p: ["These rates apply from 22 September 2025. The rate depends on the amount actually charged for one room for one day. Older stays may show a different rate. This is general information, so check with your accountant for tax decisions."] },
      { h: "Why the bill shows CGST and SGST", p: [
        "For a hotel stay, GST depends on where the hotel is, not where your company is. So a Delhi company normally sees CGST and SGST on a bill from a Mumbai hotel. This is not a mistake.",
        "The first two digits of the hotel's GSTIN show its state. For example, 27 is Maharashtra and 29 is Karnataka.",
      ]},
      { h: "How to ask for a GST bill", steps: [
        { t: "Tell the hotel at check-in", d: "Give your company's legal name, address and GSTIN before the bill is made." },
        { t: "Check the invoice at check-out", d: "Match the GSTIN digit by digit. One wrong digit can cause a problem later." },
        { t: "Report mistakes quickly", d: "Corrections are easier before the hotel files its GST return." },
      ]},
      { h: "When a hotel may not charge GST", p: [
        "Some small hotels are not registered for GST. They can give a normal bill, but they cannot charge GST or show a GSTIN. A hotel should never add a GST number it does not have.",
      ]},
    ],
    links: [
      { t: "Search a GSTIN on the official GST portal", href: "https://services.gst.gov.in/services/searchtp" },
      { t: "Read Rule 46 on tax invoices (CBIC)", href: "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html" },
    ],
    faq: [
      ["Can I get a GST bill after check-out?", "If the hotel is registered for GST, it can share a copy of the invoice for your stay. Adding a company GSTIN later depends on the hotel and its GST filing."],
      ["Can one bill have both 5% and 18% GST?", "Yes. If one night costs up to ₹7,500 and another costs more, each night can have its own rate."],
      ["How do I know if a hotel's GSTIN is real?", "Search the number on the official GST portal. The business name and state should match the hotel."],
    ],
    related: ["hotel-bill-format", "hotel-bill-for-reimbursement", "lost-hotel-bill"],
  },
  "hotel-bill-format": {
    keyword: "hotel bill format",
    nav: "Hotel Bill Format Guide",
    title: "Hotel Bill Format: What a Correct Hotel Bill Shows",
    description: "Hotel bill format explained: the details a correct hotel bill should show, how a GST invoice differs, and a simple check before you submit your claim.",
    h1: "Hotel bill format: what a correct bill should show",
    intro: "Hotels use different designs, but a correct bill gives the same basic information. Use this guide to check the bill you received before you submit your claim.",
    article: true,
    sections: [
      { h: "Details to look for on a hotel bill", table: { head: ["Detail", "Why it matters"], rows: [
        ["Hotel name and address", "Shows who issued the bill"],
        ["Bill number and date", "Lets the hotel find the bill again"],
        ["Guest name", "Connects the bill to you"],
        ["Check-in and check-out dates", "Must match your trip"],
        ["Charge for each night", "Shows how the total was reached"],
        ["Food, laundry and other charges", "Your company may treat these separately"],
        ["Taxes", "Shown separately if the hotel charges GST"],
        ["Advance, balance and total", "Must match your payment record"],
      ]}},
      { h: "Extra details on a GST invoice", p: ["GST rules do not fix one design, but they list what a tax invoice must contain. For a hotel stay, look for these."], list: ["Hotel GSTIN", "Unique invoice number", "Your company name, address and GSTIN, if you gave them", "Service code (SAC) for accommodation", "Taxable value, GST rate and GST amount", "Signature or digital signature, where needed"] },
      { h: "Bill, invoice, receipt and voucher", table: { head: ["Paper", "What it shows"], rows: [
        ["Hotel bill or folio", "All charges during your stay"],
        ["Tax invoice", "The charges with GST details"],
        ["Payment receipt", "That you paid"],
        ["Booking voucher", "That you booked, not that you stayed"],
      ]}},
      { h: "A two-minute check before you claim", list: ["Name and dates are correct", "Nights × room rate matches the room total", "Total matches your payment", "Bill number is visible", "GSTIN is correct, if there is one"] },
      { h: "Found a mistake?", p: ["Ask the hotel to correct it. Do not edit the bill yourself, even for a small spelling mistake. If the hotel is not replying, we can follow up for you."] },
    ],
    links: [
      { t: "Rule 46: details required on a tax invoice (CBIC)", href: "https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/rules/cgst_rules/active/chapter6/rule46_v1.00.html" },
    ],
    faq: [
      ["Do you give a blank hotel bill format to fill in?", "No. Only the hotel should fill in and issue a bill for a stay. This guide helps you check the bill you received."],
      ["Is a hotel folio the same as a bill?", "Mostly, yes. A folio is the hotel's running list of your charges. The final bill is made from it at check-out."],
      ["Is a handwritten hotel bill valid?", "Some small hotels still use printed bill books. Check that it has the hotel's details, a bill number, your name, dates and the total, and ask your company if it accepts it."],
    ],
    related: ["hotel-gst-bill", "hotel-bill-pdf", "hotel-bill-for-reimbursement"],
  },
};
