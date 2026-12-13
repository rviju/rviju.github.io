export interface FinanceArticle {
  slug: string;
  title: string;
  description: string;
  intro: string;
  updated: string;
  audiences: ('individuals' | 'retirees' | 'families')[];
  sections: { heading: string; paragraphs?: string[]; checklist?: string[]; template?: string }[];
}

export const personalFinanceArticles: FinanceArticle[] = [
  {
    slug: 'succession-planning',
    title: 'Personal Finance and Succession Planning: A Practical Family Guide',
    description:
      'Organise ownership records, nominations, wills, family responsibilities and essential information so that your family can manage financial affairs with fewer difficulties.',
    updated: '13 December 2026',
    audiences: ['individuals', 'retirees', 'families'],
    intro:
      'Succession planning is not limited to writing a Will. It is the orderly preparation of records and instructions so that family members can identify assets and liabilities, understand ownership, locate important documents and approach the right institutions when the need arises.',
    sections: [
      {
        heading: '1. Prepare a consolidated asset and liability statement',
        paragraphs: [
          'List bank accounts, deposits, investments, insurance policies, immovable properties, loans and other material obligations. Record the institution, account or policy reference, ownership, nominee or beneficiary, branch/contact details and where the supporting document is kept.',
          'Keep the statement in a secure location. Share the location and the method to access it with a trusted family member, without writing passwords, PINs or one-time passcodes in the document.',
        ],
      },
      {
        heading: '2. Review nominations and legal ownership',
        paragraphs: [
          'A nomination helps an institution identify a person for settlement under the applicable law and process. It should not automatically be treated as a substitute for a Will or as conclusive proof of beneficial ownership. The legal effect differs across asset classes and governing laws.',
          'Review nominations for bank deposits, lockers, insurance, provident fund, pension arrears and investments separately. Check whether the nomination is consistent with your current family circumstances and estate plan.',
        ],
      },
      {
        heading: '3. Consider a properly prepared Will',
        paragraphs: [
          'A Will can record how assets owned by you are intended to devolve, subject to applicable personal law and other legal requirements. Identify assets clearly, name an executor, consider alternate arrangements and ensure the document is executed and witnessed in the manner required by applicable law.',
          'Where family circumstances, jointly owned assets, business interests, dependants, overseas assets or disputes are involved, obtain advice from a qualified succession-law professional.',
        ],
      },
      {
        heading: '4. Do not overlook practical arrangements',
        checklist: [
          'Keep the latest Will and earlier revocation or codicil details in a secure, known location.',
          'Maintain a list of all bank accounts, deposits, investments, insurance policies, pension details and loans.',
          'Check nominee / beneficiary details separately for each asset class.',
          'Record property title details, ownership shares, location of original deeds and any encumbrances.',
          'Record the names and contact details of the executor, professional advisers and key institutions.',
          'Make a secure plan for digital assets and online accounts; never list passwords, PINs or OTPs in the family information sheet.',
          'Tell the appropriate family members where the records are kept and how to contact the institutions.',
          'Review the plan after marriage, death, birth, acquisition or sale of assets, relocation or a major change in law.',
        ],
      },
      {
        heading: '5. A note on nominations, joint ownership and Wills',
        paragraphs: [
          'The consequences of a nomination or joint holding vary with the type of asset and the applicable statute, scheme rules and account mandate. A bank-account nominee, insurance nominee, securities nominee and pension-arrears nominee do not necessarily have identical rights or functions. Avoid relying on a general social-media message for an individual case.',
          'For bank retirees, keep Form A / pension-arrears nomination distinct from the nomination registered in the pension savings account and from the family-pension authorisation recorded in the PPO.',
        ],
      },
    ],
  },
  {
    slug: 'personal-finance-records',
    title: 'How to Organise Your Personal Finance Information: Ready-to-Use Templates',
    description:
      'A practical record-keeping system with copy-ready templates for assets, liabilities, income, expenses, insurance, nominees, maturity dates and emergency contacts.',
    updated: '13 December 2026',
    audiences: ['individuals', 'retirees', 'families'],
    intro:
      'A well-maintained personal finance file helps an individual review financial position and enables the family to locate important records when required. The templates below are deliberately simple: copy them into Word, fill in the particulars and print or save them securely.',
    sections: [
      {
        heading: 'Before you start',
        checklist: [
          'Use one master file and update it at least once or twice a year.',
          'Record only the information needed to identify an account or document; avoid storing full passwords, PINs, CVVs, OTPs or internet-banking credentials.',
          'Keep copies of statements, policies, deeds and tax records in a separate secure folder.',
          'Tell a trusted family member where the file is kept and how to access it in an emergency.',
          'Use a date on every update so the family can identify the latest version.',
        ],
      },
      {
        heading: 'Template 1 — Personal and emergency information',
        template:
          'PERSONAL FINANCE INFORMATION SHEET\n\nName: ______________________________________________\nDate of birth: ________________________________________\nAddress: _____________________________________________\nMobile / Email: _______________________________________\nSpouse / family contact: _______________________________\nEmergency contact (name and phone): ____________________\nPension / employer reference, if applicable: ______________\nWill executed? Yes / No     Date of latest Will: ___________\nExecutor / trusted contact: _____________________________\nLocation of original documents: _________________________\nLast updated on: ______________________________________',
      },
      {
        heading: 'Template 2 — Bank accounts and deposits',
        template:
          'BANK ACCOUNTS AND DEPOSITS REGISTER\n\nBank / Institution | Branch | Account / Deposit reference (masked) | Holder(s) | Nominee recorded? | Maturity / Review date | Document location\n__________________ | ______ | _________________________________ | _________ | ___________________ | ______________________ | ________________\n__________________ | ______ | _________________________________ | _________ | ___________________ | ______________________ | ________________\n__________________ | ______ | _________________________________ | _________ | ___________________ | ______________________ | ________________\n\nDo not record PINs, passwords, CVV or OTP details in this register.',
      },
      {
        heading: 'Template 3 — Investments, insurance and retirement benefits',
        template:
          'INVESTMENTS / INSURANCE / RETIREMENT BENEFITS\n\nAsset / Policy type: ___________________________________\nInstitution / insurer / fund: ____________________________\nPolicy / folio / reference (masked): _____________________\nOwner / policyholder: __________________________________\nNominee / beneficiary recorded: ________________________\nSum assured / current value (optional): __________________\nPremium / contribution: _______________________________\nMaturity / renewal date: _______________________________\nClaim / service contact: _______________________________\nDocument location: ____________________________________\n\nRepeat this block for each policy, investment or benefit.',
      },
      {
        heading: 'Template 4 — Property and liabilities',
        template:
          'PROPERTY AND LIABILITY REGISTER\n\nProperty / Loan: ______________________________________\nAddress / lender: ______________________________________\nOwner(s) and ownership share: __________________________\nTitle deed / loan reference (masked): ____________________\nPurchase / sanction date: ______________________________\nOutstanding loan / liability (if any): ____________________\nInsurance / security details: ____________________________\nOriginal document location: ____________________________\nContact person / institution: ___________________________\n\nRepeat this block for each property or liability.',
      },
      {
        heading: 'Template 5 — Monthly income and expenses',
        template:
          'MONTHLY HOUSEHOLD CASH-FLOW SUMMARY\n\nINCOME                                      AMOUNT (₹)\nPension / salary                         _____________\nInterest / dividends                     _____________\nRent / other income                      _____________\nOther income                             _____________\nTOTAL MONTHLY INCOME                     _____________\n\nEXPENSES                                    AMOUNT (₹)\nHousehold and groceries                  _____________\nUtilities / communication                _____________\nMedical / insurance                      _____________\nTravel / transport                       _____________\nFamily support                           _____________\nLoan instalments                         _____________\nOther expenses                           _____________\nTOTAL MONTHLY EXPENSES                   _____________\n\nMONTHLY SURPLUS / (DEFICIT)               _____________',
      },
      {
        heading: 'Template 6 — Nomination and review tracker',
        template:
          'NOMINATION AND DOCUMENT REVIEW TRACKER\n\nAsset / Account | Nomination / beneficiary last checked | Name recorded | Change required? | Action taken / date\n_______________ | _________________________________ | _____________ | ________________ | ____________________\n_______________ | _________________________________ | _____________ | ________________ | ____________________\n_______________ | _________________________________ | _____________ | ________________ | ____________________\n\nAnnual review date: ___________________________________\nPerson responsible for next review: _____________________',
      },
      {
        heading: 'A simple annual review routine',
        checklist: [
          'Reconcile balances and outstanding loans with recent statements.',
          'Check deposit maturity dates, insurance renewals and investment reviews.',
          'Review nominees and beneficiaries after any family change.',
          'Update pension, PPO and family-pension particulars when amended.',
          'Check that the Will and property records reflect current ownership.',
          'Replace outdated pages in the master file and mark the new review date.',
        ],
      },
    ],
  },
];

export const personalFinanceArticleBySlug = (slug: string) =>
  personalFinanceArticles.find((article) => article.slug === slug);
