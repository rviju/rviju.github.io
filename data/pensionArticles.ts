export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'ul' | 'ol' | 'checklist'; items: string[] }
  | { type: 'note'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface PensionArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  updated: string;
  icon:
    | 'book'
    | 'calculator'
    | 'users'
    | 'file'
    | 'shield'
    | 'wallet'
    | 'calendar'
    | 'scale'
    | 'heart'
    | 'clock'
    | 'check';
  audiences?: ('serving' | 'retirees' | 'families')[];
  intro: string;
  sections: { heading: string; blocks: ArticleBlock[] }[];
  faqs?: { q: string; a: string }[];
}

export const pensionArticles: PensionArticle[] = [
  {
    slug: 'bank-pension-framework',
    title: 'Bank Employees’ Pension: A Practical Guide',
    description:
      'Understand the pension framework for public sector bank employees, the Pension Regulations, PPO, basic pension, dearness relief and key records to preserve.',
    category: 'Banking Pension',
    readTime: '7 min read',
    updated: '13 December 2026',
    icon: 'book',
    audiences: ['serving', 'retirees'],
    intro:
      'Bank employees’ pension is governed by the applicable bank’s Employees’ Pension Regulations, 1995, together with amendments, settlements, joint notes and official implementation instructions. The rules are not identical in every detail to Central Government pension rules.',
    sections: [
      {
        heading: '1. Identify the pension rules that apply to you',
        blocks: [
          {
            type: 'p',
            text:
              'Start with the pension regulations of the bank from which you retired. For an Indian Overseas Bank retiree, the relevant instrument is the Indian Overseas Bank (Employees’) Pension Regulations, 1995, as amended. Other banks have their own corresponding regulations.',
          },
          {
            type: 'p',
            text:
              'The date of retirement, category of employee, qualifying service, pay history and amendments applicable to the relevant period can affect the amount and conditions of pension.',
          },
        ],
      },
      {
        heading: '2. Understand the main pension components',
        blocks: [
          {
            type: 'ul',
            items: [
              'Basic pension: the amount authorised under the applicable pension formula.',
              'Dearness Relief (DR): a periodic inflation-linked addition calculated under the applicable pension provisions.',
              'Commutation: where opted and permitted, a portion of pension exchanged for a lump sum, with restoration governed by the applicable rules.',
              'Family pension: a separate entitlement payable to eligible family members after the death of an employee or pensioner, subject to the regulations.',
            ],
          },
        ],
      },
      {
        heading: '3. The PPO is a key family record',
        blocks: [
          {
            type: 'p',
            text:
              'The Pension Payment Order (PPO) records the pension authorisation and important particulars relevant to future family pension. Keep the original safely and retain a legible digital copy. Check names, dates of birth, last pay, average emoluments and family details for accuracy.',
          },
          {
            type: 'note',
            title: 'Practical precaution',
            text:
              'Do not rely only on an old pension slip or a remembered percentage. Keep the latest PPO and subsequent revision orders together, because later wage revisions may change the pension-related figures.',
          },
        ],
      },
      {
        heading: '4. Keep a pension information sheet',
        blocks: [
          {
            type: 'ul',
            items: [
              'Pensioner’s name, PPO number, retirement date and pension-paying branch.',
              'Pension account details and current contact details of the bank/branch.',
              'Name and particulars of the person authorised for family pension in the PPO.',
              'Last drawn pay, average emoluments, basic pension and family-pension particulars as per the latest records.',
              'Commutation details and the date on which restoration is due, where applicable.',
              'Separate nomination details for arrears and for the bank account.',
            ],
          },
        ],
      },
      {
        heading: '5. Official references and scope',
        blocks: [
          {
            type: 'p',
            text:
              'The IOB website publishes its Employees’ Pension Regulations and related service settlements. RBI’s Directions on pension disbursement by agency banks address operational matters such as account continuation and grievance handling. Always check the latest bank circular and the exact regulation applicable to your case.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Are bank pension rules the same as Central Government pension rules?',
        a:
          'No. Similar operational practices may exist, but the entitlement and eligibility provisions must be checked under the relevant bank’s Pension Regulations and amendments.',
      },
      {
        q: 'Is the PPO important after retirement?',
        a:
          'Yes. It is a key record for pension authorisation and family pension processing. Keep it updated with later revision orders and family particulars.',
      },
    ],
  },
  {
    slug: 'family-pension-guide',
    title: 'Family Pension for Bank Retirees: A Complete Guide',
    description:
      'A clear introduction to eligibility, ordinary and enhanced family pension, family members, commencement and important safeguards for bank retirees.',
    category: 'Family Pension',
    readTime: '9 min read',
    updated: '13 December 2026',
    icon: 'users',
    audiences: ['retirees', 'families'],
    intro:
      'Family pension is intended to provide continuing financial support to eligible family members after the death of an employee or pensioner. For bank employees covered by the 1995 Pension Regulations, the entitlement is determined by the relevant bank regulations and amendments.',
    sections: [
      {
        heading: 'Who may become eligible?',
        blocks: [
          {
            type: 'p',
            text:
              'The regulations define eligible family members and prescribe the order and duration of payment. The spouse is generally the first eligible recipient, followed by eligible children and, in specified circumstances, dependent parents. Eligibility is subject to the exact wording of the applicable bank’s regulations.',
          },
          {
            type: 'note',
            title: 'Do not confuse nomination with eligibility',
            text:
              'A nomination or entry in the PPO helps the bank identify and process the claim. It does not override the substantive eligibility conditions in the Pension Regulations.',
          },
        ],
      },
      {
        heading: 'Ordinary and enhanced family pension',
        blocks: [
          {
            type: 'p',
            text:
              'Ordinary family pension is the continuing rate determined under the applicable regulation and Appendix. Enhanced family pension is a higher rate available for a limited period when the prescribed conditions are met. The conditions and calculation can differ depending on whether death occurred in service or after retirement.',
          },
          {
            type: 'p',
            text:
              'For IOB cases, refer to Regulations 39 and 40 and the amendments applicable to the employee’s service and retirement dates. Do not assume that one percentage or one shortcut calculation applies to every retiree.',
          },
        ],
      },
      {
        heading: 'When does family pension begin?',
        blocks: [
          {
            type: 'p',
            text:
              'The claim should be lodged with the pension-paying branch or the designated pension authority promptly after the death. The bank verifies the PPO, death certificate, identity and other documents required under its current process before authorising payment.',
          },
        ],
      },
      {
        heading: 'Prepare before the need arises',
        blocks: [
          {
            type: 'ol',
            items: [
              'Check that the spouse and other potentially eligible family members are correctly recorded in the pension records.',
              'Keep the latest PPO and pension revision orders accessible.',
              'Review the separate nomination for pension arrears (Form A, where applicable).',
              'Review the nomination in the pension savings account separately.',
              'Keep a written checklist of the pension-paying branch, contact details and claim documents.',
              'Explain the process to the family and tell them where the records are kept.',
            ],
          },
        ],
      },
      {
        heading: 'Important distinction for families',
        blocks: [
          {
            type: 'p',
            text:
              'The nominee for arrears, the nominee in a savings account and the person eligible for family pension may be different people. Each serves a different legal or operational purpose. This is one of the most important points for a retiree to explain to family members.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is family pension automatically credited after the pensioner’s death?',
        a:
          'The bank must be informed and the prescribed claim process completed. The family should not assume that payment will automatically switch without intimation and verification.',
      },
      {
        q: 'Can the family pensioner be different from the bank account nominee?',
        a:
          'Yes. Family pension eligibility, nomination for pension arrears and nomination for a deposit account are distinct matters.',
      },
    ],
  },
  {
    slug: 'prepare-family-pension',
    title: 'How to Prepare for Family Pension: A Retiree’s Checklist',
    description:
      'A step-by-step checklist for bank employees to arrange family pension records, PPO details, nominations and documents before retirement or during retirement.',
    category: 'Planning Checklist',
    readTime: '8 min read',
    updated: '13 December 2026',
    icon: 'check',
    audiences: ['serving', 'retirees', 'families'],
    intro:
      'A little preparation by the pensioner can save the family considerable difficulty at a stressful time. The following checklist is based on practical questions raised by bank retirees and the family-pension guidance you have published.',
    sections: [
      {
        heading: 'Step 1 — Check the PPO and family particulars',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Verify the spelling of the spouse’s name and date of birth.',
              'Check the names and dates of birth of children who may be relevant under the rules, including the order in which they may become eligible.',
              'Submit the prescribed family details / family-pension nomination form to HR or the Pension Cell and confirm that the relevant particulars are reflected in the PPO.',
              'Check whether any potentially eligible disabled dependent is properly documented and brought to the notice of the Pension Cell.',
              'Request an update whenever family particulars change and retain the PPO and every amended PPO or pension revision authorisation.',
            ],
          },
        ],
      },
      {
        heading: 'Step 2 — Keep nominations separate and current',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Confirm the nomination for payment of pension arrears under the applicable Arrears of Pension (Nomination) Rules / Form A process.',
              'Check the nomination registered for the savings bank account.',
              'If a nominee has predeceased the pensioner, submit a fresh nomination to the relevant authority.',
              'Do not assume that the family-pension beneficiary and arrears nominee must be the same person.',
            ],
          },
        ],
      },
      {
        heading: 'Step 3 — Prepare a family pension folder',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Latest PPO and amended PPOs.',
              'Latest pension slip and bank statement showing pension credits.',
              'Retirement date, last drawn pay and average emoluments as recorded by the bank.',
              'Family pension details, including ordinary and enhanced rate/period as authorised.',
              'Commutation details and restoration date, if applicable.',
              'Copies of the current family-pension claim form and funeral-expense claim form, where available.',
              'Bank branch, Pension Cell and HR contact details.',
            ],
          },
        ],
      },
      {
        heading: 'Step 4 — Explain the first steps to the family',
        blocks: [
          {
            type: 'ol',
            items: [
              'Inform the pension-paying branch promptly and provide the death certificate.',
              'Ask the branch for the current family-pension application and document checklist.',
              'Submit the claim with the PPO particulars, claimant’s KYC and proof of age/date of birth as applicable.',
              'Obtain acknowledgement and keep copies of the application and documents.',
              'Follow up with the pension-paying branch or the bank’s Pension Cell if authorisation is delayed.',
            ],
          },
        ],
      },
      {
        heading: 'Step 5 — Record the family’s banking arrangements',
        blocks: [
          {
            type: 'p',
            text:
              'Record whether the pension account is joint with the spouse, the mode of operation, and whether the spouse is authorised for family pension in the PPO. RBI directions for agency banks say banks should not insist on a new account for a Central Government family pensioner who opts to continue an existing joint account. For bank employees’ own pension, confirm the applicable bank’s process and account title requirements.',
          },
          {
            type: 'note',
            title: 'Keep this checklist current',
            text:
              'Forms, document requirements and bank procedures may change. Obtain the latest version from the pension-paying bank before submitting a claim.',
          },
        ],
      },
    ],
  },
  {
    slug: 'family-pension-calculation',
    title: 'How Is Bank Family Pension Calculated?',
    description:
      'Understand the role of last drawn pay, average emoluments, ordinary family pension, enhanced family pension and dearness relief.',
    category: 'Calculation Guide',
    readTime: '8 min read',
    updated: '13 December 2026',
    icon: 'calculator',
    audiences: ['retirees', 'families'],
    intro:
      'Family pension calculations can look confusing because the applicable formula depends on the pension regulations, amendments and the employee’s retirement or death-in-service circumstances. The PPO is the starting point for checking the authorised figures.',
    sections: [
      {
        heading: 'Ordinary family pension',
        blocks: [
          {
            type: 'p',
            text:
              'For IOB, Appendix III to the Pension Regulations sets out the ordinary family-pension rates. For the retirement-date groups from 1 November 2012 onwards, the formula is 30% of “Pay” as basic family pension plus 30% of allowances counted for Provident Fund contribution but not for Dearness Allowance as additional family pension, subject to the minimum applicable to the retirement-date group and pay band.',
          },
          {
            type: 'table',
            headers: [
              'Retirement date',
              'Pay band at retirement',
              'Minimum monthly family pension',
            ],
            rows: [
              ['01.11.2012 to 31.10.2017', 'Up to ₹11,100', '₹2,785'],
              ['01.11.2012 to 31.10.2017', '₹11,101 to ₹22,200', '₹3,422'],
              ['01.11.2012 to 31.10.2017', 'Above ₹22,200', '₹4,448'],
              ['01.11.2017 to 31.10.2022', 'Up to ₹15,880', '₹3,985'],
              ['01.11.2017 to 31.10.2022', '₹15,881 to ₹31,760', '₹4,900'],
              ['01.11.2017 to 31.10.2022', 'Above ₹31,760', '₹6,365'],
              ['On or after 01.11.2022', 'Up to ₹20,220', '₹5,075'],
              ['On or after 01.11.2022', '₹20,221 to ₹40,440', '₹6,240'],
              ['On or after 01.11.2022', 'Above ₹40,440', '₹8,105'],
            ],
          },
          {
            type: 'note',
            title: 'These are minimums, not the calculated pension in every case',
            text:
              'The actual amount is calculated under Appendix III using Pay and the qualifying allowances. The table shows the minimum aggregate amount for the stated retirement-date group and pay band. Part-time employees and earlier retirement cohorts have separate provisions.',
          },
          {
            type: 'note',
            title: 'Avoid an unsafe shortcut',
            text:
              'Your earlier FAQ explains a rough 60% shortcut for some existing pensioners and a 30% of last pay illustration. Treat that only as a quick indicative check in cases where the underlying pay and pension particulars fit. It is not a substitute for the PPO and the applicable regulation.',
          },
        ],
      },
      {
        heading: 'Enhanced family pension',
        blocks: [
          {
            type: 'p',
            text:
              'Enhanced family pension is a higher rate payable for a limited period when the conditions are satisfied. The relevant provision distinguishes death while in service from death after retirement and may cap the amount by reference to pension authorised on retirement. Check the exact sub-regulation and the applicable amendment before calculating.',
          },
        ],
      },
      {
        heading: 'Dearness Relief on family pension',
        blocks: [
          {
            type: 'p',
            text:
              'Dearness Relief is applied according to the rate and formula applicable to the family pension category and the relevant pension rules. Do not simply copy the DR rate of another retiree: the applicable rate can depend on the pensioner’s retirement date / pension category and subsequent instructions.',
          },
        ],
      },
      {
        heading: 'A practical verification method',
        blocks: [
          {
            type: 'ol',
            items: [
              'Locate the latest PPO and note the ordinary and enhanced family-pension particulars.',
              'Check whether a later wage revision or pension revision changed last pay or average emoluments.',
              'Identify the employee’s bank, category, retirement date and applicable amendment.',
              'Apply the correct Appendix / formula and any minimum or maximum limits.',
              'Add the applicable Dearness Relief only after confirming the current rate for that category.',
              'Compare the result with the pension-paying bank’s authorisation and seek written clarification if figures differ.',
            ],
          },
        ],
      },
      {
        heading: 'Worked example: why records matter',
        blocks: [
          {
            type: 'p',
            text:
              'Suppose an old PPO records last drawn pay and average emoluments, but a later bipartite settlement revises the pay for the retirement period. The family-pension figure in the original PPO may no longer be the latest figure. The retiree should retain the subsequent pay-revision statement and amended pension authorisation, or ask the Pension Cell to confirm the revised family-pension amount.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I estimate family pension as 60% of the current basic pension?',
        a:
          'Only as a rough cross-check in certain cases. It can be misleading where pay history, ceilings, minimum rates or later revisions affect the calculation. Use the PPO and applicable regulations for the actual entitlement.',
      },
      {
        q: 'Is DR always the same as the retiree’s current DR?',
        a:
          'The applicable DR must be checked under the rules for the family pension category and relevant retirement particulars. Do not assume another pensioner’s rate applies.',
      },
    ],
  },
  {
    slug: 'enhanced-family-pension',
    title: 'Enhanced Family Pension: Period, Rate and Conditions',
    description:
      'A practical explanation of the higher family-pension rate, qualifying conditions and the difference between death in service and death after retirement.',
    category: 'Family Pension',
    readTime: '6 min read',
    updated: '13 December 2026',
    icon: 'clock',
    audiences: ['retirees', 'families'],
    intro:
      'Enhanced family pension is a higher rate payable for a prescribed period in cases covered by the Pension Regulations. It is not a permanent replacement for ordinary family pension.',
    sections: [
      {
        heading: 'When can enhanced family pension apply?',
        blocks: [
          {
            type: 'p',
            text:
              'Under Regulation 39, the higher rate for an employee who dies in service after at least seven years of continuous service is determined by reference to 50% of pay last drawn and a multiple of ordinary family pension, whichever is less. The multiple differs for the employee categories specified in the regulation: twice the ordinary rate in one category and one-and-a-half times in the other. The exact clause applicable to the employee must be checked.',
          },
          {
            type: 'p',
            text:
              'Where death occurs after retirement, the higher family-pension rate is governed by the relevant clause and is subject to the regulatory ceiling linked to the pension authorised on retirement. The explanation in the regulation includes the portion of pension that the retired employee may have commuted.',
          },
        ],
      },
      {
        heading: 'How long is it payable?',
        blocks: [
          {
            type: 'p',
            text:
              'The general framework in Regulation 39 refers to a period of seven years or the period up to the date the deceased employee or retired pensioner would have attained age 65, whichever is less, subject to the precise clause applicable to the case.',
          },
          {
            type: 'note',
            title: 'Read the exact sub-clause',
            text:
              'Do not apply the “seven years or age 65” summary without checking the employee category and whether death occurred during service or after retirement. The regulation contains distinctions and limits.',
          },
        ],
      },
      {
        heading: 'What should the family verify?',
        blocks: [
          {
            type: 'ul',
            items: [
              'Date of death and date of birth of the deceased.',
              'Date of retirement, where applicable.',
              'Qualifying service and employee category.',
              'Last drawn pay and pension authorised on retirement.',
              'Enhanced family-pension rate and end date shown in the PPO / pension authorisation.',
              'The ordinary family-pension rate that becomes payable after the enhanced period ends.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'form-a-and-nominations',
    title: 'Form A, Pension Arrears and Bank Account Nomination: Know the Difference',
    description:
      'Why nomination for pension arrears, family pension authorisation and savings-account nomination serve different purposes.',
    category: 'Nomination and Records',
    readTime: '7 min read',
    updated: '13 December 2026',
    icon: 'shield',
    audiences: ['serving', 'retirees', 'families'],
    intro:
      'One of the most common misunderstandings among retirees is the belief that the nominee in the pension savings account automatically receives all pension arrears after the pensioner’s death. The nominations are separate and serve different purposes.',
    sections: [
      {
        heading: '1. Nomination for pension arrears (Form A)',
        blocks: [
          {
            type: 'p',
            text:
              'Your FAQ describes Form A as the nomination under the Arrears of Pension (Nomination) Rules for receiving specified arrears payable after the pensioner’s death, such as lifetime pension arrears. The current form and procedure should be confirmed with the bank / pension authority.',
          },
        ],
      },
      {
        heading: '2. Nomination in a savings bank account',
        blocks: [
          {
            type: 'p',
            text:
              'A bank-account nomination relates to the balance standing to the credit of that deposit account and is governed by the applicable banking nomination framework. For a joint account, the effect of the nomination depends on the account mandate and the death of the account holders.',
          },
        ],
      },
      {
        heading: '3. Family pension authorisation',
        blocks: [
          {
            type: 'p',
            text:
              'Family pension is payable to the person who meets the eligibility requirements under the Pension Regulations. The spouse or eligible family member’s details should be accurately recorded in the pension records / PPO. A bank-account nominee does not become eligible for family pension merely because they are a nominee.',
          },
        ],
      },
      {
        heading: 'Comparison at a glance',
        blocks: [
          {
            type: 'table',
            headers: ['Record / nomination', 'What it is for', 'Where to check'],
            rows: [
              [
                'Form A / pension arrears nomination',
                'Specified pension arrears payable after death',
                'Pension Cell / pension records',
              ],
              [
                'SB account nomination',
                'Balance in the bank deposit account',
                'Savings account mandate and bank records',
              ],
              [
                'Family pension authorisation',
                'Identifies family details for pension processing; eligibility is governed by regulations',
                'PPO and Pension Regulations',
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Precautions',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Keep each nomination copy separately.',
              'Review the arrears nominee if that person predeceases you.',
              'Do not assume that a spouse who is a joint account holder is automatically the arrears nominee.',
              'Ask the Pension Cell for acknowledgement of any revised Form A or family details submitted.',
              'Explain to family members which record serves which purpose.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'family-pension-claim-documents',
    title: 'Family Pension Claim: Documents and Step-by-Step Procedure',
    description:
      'What a spouse or eligible family member should do after a bank pensioner’s death, including documents, branch follow-up and practical precautions.',
    category: 'Claim Procedure',
    readTime: '7 min read',
    updated: '13 December 2026',
    icon: 'file',
    audiences: ['families'],
    intro:
      'The family should inform the pension-paying branch promptly after the death of the pensioner. The exact application and supporting documents vary by bank and may be updated from time to time.',
    sections: [
      {
        heading: 'First actions',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Inform the pension-paying branch / bank Pension Cell and provide the death certificate.',
              'Obtain the latest prescribed application for commencement of family pension.',
              'Check the PPO to confirm the family member authorised / recorded for family pension.',
              'Ask the branch for its current document checklist and account instructions.',
              'Submit the claim and obtain acknowledgement. Retain copies of all papers.',
            ],
          },
        ],
      },
      {
        heading: 'Commonly requested documents',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Application requesting commencement of family pension.',
              'Death certificate of the pensioner.',
              'PPO or PPO number and available pension records.',
              'Proof of age / date of birth and KYC documents of the claimant.',
              'Specimen signatures and photographs, if required by the bank.',
              'Proof of age / date of birth of eligible children, where relevant.',
              'Prescribed declarations or undertakings required by the bank in that case.',
            ],
          },
        ],
      },
      {
        heading: 'Is a legal-heir certificate always required?',
        blocks: [
          {
            type: 'p',
            text:
              'Your FAQ notes that a legal-heir certificate is not ordinarily required when a family pension beneficiary is already authorised in the PPO. However, where there is no valid family-pension nomination / authorisation, a death-in-service case, a dispute, or an unusual family situation, the bank may require additional documents. Ask the Pension Cell to specify the rule and reason in writing.',
          },
        ],
      },
      {
        heading: 'Follow up if payment is delayed',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep the acknowledgement number and date of submission.',
              'Ask whether the claim is pending at the branch, central pension processing centre or Pension Cell.',
              'Submit any additional document against acknowledgement.',
              'Escalate through the bank’s grievance mechanism if the delay is not explained.',
            ],
          },
        ],
      },
      {
        heading: 'A note for IOB families',
        blocks: [
          {
            type: 'p',
            text:
              'IOB retirees should use the latest family-pension and funeral-expense claim forms issued by the bank and verify the current contact details of the Staff Pension Cell / pension-paying branch. Contact details printed in older articles or handbooks may change.',
          },
        ],
      },
    ],
  },
  {
    slug: 'eligible-family-members',
    title: 'Who Can Receive Bank Family Pension? Children, Parents and Disabled Dependants',
    description:
      'Understand the order of family pension, age limits, dependent parents, disabled children and the need to follow the applicable bank regulation.',
    category: 'Eligibility',
    readTime: '8 min read',
    updated: '13 December 2026',
    icon: 'heart',
    audiences: ['serving', 'retirees', 'families'],
    intro:
      'The definition of family and the conditions for payment are set out in the bank’s Pension Regulations. Central Government rules should not be substituted for bank rules unless the bank’s regulations or a specific instruction provide for it.',
    sections: [
      {
        heading: 'Order of payment',
        blocks: [
          {
            type: 'p',
            text:
              'Under the IOB Pension Regulations, family pension is generally payable first to the widow or widower, failing which to an eligible child. The regulations also prescribe the order among children and special provisions for twins and cases where both spouses were bank employees.',
          },
        ],
      },
      {
        heading: 'Children',
        blocks: [
          {
            type: 'p',
            text:
              'For IOB, the general rule for a son or daughter (including widowed or divorced daughters) is payment up to age 25 or marriage / remarriage, whichever is earlier, subject to the other regulatory conditions. Under the IOB amendment dated 21 November 2025, family pension is discontinued or not admissible when an eligible son or daughter starts earning more than ₹18,000 per month from employment or self-employment. This is an IOB-specific threshold; check the corresponding amendment for another bank.',
          },
        ],
      },
      {
        heading: 'Disabled son or daughter',
        blocks: [
          {
            type: 'p',
            text:
              'The IOB regulation provides for lifetime family pension to a son or daughter with a qualifying mental or physical disability that prevents earning a livelihood beyond the prescribed age, subject to the conditions and medical certification requirements in the regulation.',
          },
          {
            type: 'ul',
            items: [
              'The disability must meet the regulatory test; a diagnosis or disability percentage alone may not answer the pension eligibility question.',
              'The regulation refers to certification by a medical officer approved by the Bank.',
              'The medical certificate is to be produced every three years under the regulation.',
              'The guardian / beneficiary must furnish the prescribed periodic declaration that the beneficiary has not started earning a livelihood and, in the case of a daughter, has not married.',
              'Payment ceases if the beneficiary starts earning a livelihood; the required declarations must be furnished.',
              'The bank should be approached well before the need arises to ensure the relevant family details and documents are on record.',
            ],
          },
        ],
      },
      {
        heading: 'Dependent parents',
        blocks: [
          {
            type: 'p',
            text:
              'The IOB regulations include provisions for dependent parents in specified circumstances, generally where the deceased employee leaves neither a widow / widower nor an eligible child. Under the IOB amendment dated 21 November 2025, family pension is discontinued or not admissible if either parent’s income, or the parents’ combined income, from employment or self-employment exceeds ₹18,000 per month.',
          },
        ],
      },
      {
        heading: 'Important caution',
        blocks: [
          {
            type: 'note',
            title: 'Do not use outdated thresholds',
            text:
              'Older versions and FAQs may show ₹2,550, ₹10,000 or ₹12,000 income limits. For IOB, the 21 November 2025 Gazette amendment raised the relevant Regulation 40 threshold to ₹18,000 per month. Check the latest amendment for the bank concerned before relying on any figure.',
          },
        ],
      },
    ],
  },
  {
    slug: 'joint-pension-account',
    title: 'Can the Spouse Continue the Existing Joint Pension Account?',
    description:
      'Understand RBI directions on continuation of a joint pension account, family pension credit and the importance of PPO authorisation.',
    category: 'Bank Account and Family Pension',
    readTime: '6 min read',
    updated: '13 December 2026',
    icon: 'wallet',
    audiences: ['retirees', 'families'],
    intro:
      'Many bank retirees maintain a joint savings account with their spouse for receiving pension. Families should understand what happens to the account and what is required before family pension can be credited after the pensioner’s death.',
    sections: [
      {
        heading: 'RBI guidance for Central Government pensioners',
        blocks: [
          {
            type: 'p',
            text:
              'RBI’s current directions for agency banks state that banks should not insist on opening a new account for credit of family pension after the pensioner’s death if the spouse (family pensioner) opts for the existing joint account. The RBI FAQ also explains the position where the spouse is authorised for family pension in the PPO.',
          },
        ],
      },
      {
        heading: 'How to apply this to bank employee pension',
        blocks: [
          {
            type: 'p',
            text:
              'The RBI instruction is specifically framed in the context of Central Government pension disbursement. For a bank’s own employee pension scheme, the family should check the bank’s pension regulations, pension payment arrangements and operational instructions. Your published guidance notes that the existing account may be continued after the deceased pensioner’s name is removed, so that the account stands in the eligible family pensioner’s name.',
          },
          {
            type: 'note',
            title: 'Avoid a blanket statement',
            text:
              'Do not tell every family that a new account is always required—or that every existing joint account must automatically continue. Ask the pension-paying branch to apply the current rule to the PPO and account mandate.',
          },
        ],
      },
      {
        heading: 'Before retirement',
        blocks: [
          {
            type: 'ul',
            items: [
              'Check whether the spouse is recorded as the family pension beneficiary in the PPO.',
              'Check the joint account mode of operation and the bank’s pension-account procedure.',
              'Keep the account nomination current, but remember it is separate from pension arrears nomination.',
              'Ask the branch what steps will be needed to convert or continue the account after death.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the joint account nomination decide who receives family pension?',
        a:
          'No. Family pension is determined by the Pension Regulations and authorisation in the pension records. A savings-account nomination serves a different purpose.',
      },
      {
        q: 'Can the bank insist on a new account?',
        a:
          'For Central Government pension, RBI directions say not to insist on a new account in the specified situation. For bank employee pension, confirm the bank-specific rule and process.',
      },
    ],
  },
  {
    slug: 'commutation-after-death',
    title: 'What Happens to Commuted Pension Recovery After the Pensioner’s Death?',
    description:
      'A practical explanation of the question often asked by families when a pensioner dies before the commuted portion is fully restored.',
    category: 'Pension FAQs',
    readTime: '4 min read',
    updated: '13 December 2026',
    icon: 'scale',
    audiences: ['retirees', 'families'],
    intro:
      'A common concern raised by family members is whether the balance of the commuted portion will be deducted from family pension if the pensioner dies before the commuted pension is restored.',
    sections: [
      {
        heading: 'The practical answer in your published FAQ',
        blocks: [
          {
            type: 'p',
            text:
              'Your family-pension FAQ dated 7 March 2025 answers this question as follows: on the pensioner’s death, recovery towards the commuted portion stops and no deduction towards the commuted portion is made from the family pension.',
          },
        ],
      },
      {
        heading: 'What the family should verify',
        blocks: [
          {
            type: 'ul',
            items: [
              'Check the PPO for the commuted portion and restoration particulars.',
              'Check the family-pension authorisation and the first family-pension credit.',
              'If a deduction appears, ask the pension-paying branch / Pension Cell for the exact rule and calculation in writing.',
              'Do not confuse commutation recovery with recovery of any separate excess pension payment or other lawful bank dues.',
            ],
          },
        ],
      },
      {
        heading: 'Keep the records',
        blocks: [
          {
            type: 'p',
            text:
              'The pensioner should retain the commutation authorisation, date of lump-sum payment, commuted portion, and restoration date with the PPO. This helps the family and the bank reconcile the pension account.',
          },
        ],
      },
    ],
  },
  {
    slug: 'iob-pension-amendments-2024-2025',
    title: 'IOB Pension Regulations: Important Amendments in 2024 and 2025',
    description:
      'A practical summary of important IOB pension changes, including family-pension income limits, resigned former employees and revised pension provisions.',
    category: 'Regulation Updates',
    readTime: '8 min read',
    updated: '13 December 2026',
    icon: 'file',
    audiences: ['serving', 'retirees'],
    intro:
      'The Indian Overseas Bank (Employees’) Pension Regulations, 1995 have been amended from time to time. Two important Gazette notifications in 2024 and 2025 affect pension calculations and family-pension eligibility. This summary highlights selected changes and is not a substitute for reading the full notifications.',
    sections: [
      {
        heading: '1. Amendment dated 10 September 2024',
        blocks: [
          {
            type: 'p',
            text:
              'The IOB (Employees’) Pension (Amendment) Regulations, 2024, Notification No. HRMD/PEN/001/2024, amended provisions relating to the definition of pay, qualifying service, minimum pension, family-pension eligibility and amounts, and the dearness-relief formula.',
          },
          {
            type: 'p',
            text:
              'Among the family-pension changes, the monthly income threshold for eligible sons or daughters (including widowed or divorced daughters) and for dependent parents was raised to ₹12,000. The notification also updated minimum family-pension provisions and Appendix III rates.',
          },
        ],
      },
      {
        heading: '2. Amendment dated 21 November 2025',
        blocks: [
          {
            type: 'p',
            text:
              'The IOB (Employees’) Pension (Amendment) Regulations, 2025, Notification No. HRMD/PEN/001/2025 (E), made further changes. It raised the income threshold under Regulation 40 for eligible sons or daughters (including widowed or divorced daughters) and for parents from ₹12,000 to ₹18,000 per month.',
          },
          {
            type: 'p',
            text:
              'The 2025 amendment also introduced a defined category of “resigned former employee”. In broad terms, it covers a person who was in bank service on or after 1 January 1986, joined before 1 April 2010, resigned on or before 26 April 2010, and was otherwise eligible to join the pension scheme, subject to the prescribed conditions.',
          },
          {
            type: 'ul',
            items: [
              'The former employee must satisfy the qualifying-service requirement under the regulations.',
              'The employee or, in the relevant case, the family must agree to refund the entire Bank’s contribution to Provident Fund with accumulated interest and furnish the prescribed undertaking within the Bank’s stipulated time.',
              'The amendment provides for family pension to the family of a deceased resigned former employee if the specified conditions are met.',
              'A resigned former employee covered by this special provision is not eligible for commutation of pension or the specified benefit of increase in qualifying service.',
            ],
          },
        ],
      },
      {
        heading: '3. What should a retiree or family member do?',
        blocks: [
          {
            type: 'ol',
            items: [
              'Use the IOB Pension Regulations together with the relevant Gazette amendments, not an unamended 1995 copy alone.',
              'For a family-pension claim, check the current eligibility and income conditions under Regulation 40.',
              'If the case concerns a resigned former employee, obtain the Bank’s written guidance on eligibility, qualifying service, PF refund and undertaking requirements.',
              'Ask the Pension Cell to confirm the exact rate and effective date applicable to the individual PPO.',
              'Keep the Gazette notification and the Bank’s implementation circular with the pension records.',
            ],
          },
        ],
      },
      {
        heading: '4. Important caution',
        blocks: [
          {
            type: 'note',
            title: 'IOB-specific provisions',
            text:
              'The ₹18,000 monthly income threshold and the resigned-former-employee provisions described here are from IOB’s 2025 amendment. Do not assume that the same amendment or threshold applies to another bank. Other banks may have separate Gazette notifications.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tax-treatment-pension-updation-arrears',
    title: 'Pension Updation Arrears: Tax Treatment and Whether Earlier Returns Need Revision',
    description:
      'A practical guide to the tax year, earlier income-tax returns and relief where pension-updation arrears are paid as a lump sum. Forward-looking guidance subject to the law and instructions in force at payment.',
    category: 'Taxation of Pension',
    readTime: '8 min read',
    updated: '13 December 2026',
    icon: 'scale',
    audiences: ['retirees'],
    intro:
      'Pension-updation arrears are a future possibility and the amount, period, calculation and payment date remain subject to the final implementation orders and the position prevailing when payment is made. A retiree should not treat an estimate or provisional arrears calculation as income already received. The following is a guide to the present legal framework; it must be rechecked when the Bank actually sanctions and pays the arrears.',
    sections: [
      {
        heading: '1. The short answer',
        blocks: [
          {
            type: 'table',
            headers: ['Question', 'Practical answer'],
            rows: [
              [
                'Do I have to revise all earlier income-tax returns merely because pension-updation arrears are later paid?',
                'NO — not merely for that reason. Earlier returns are generally used to calculate the relief; they are not automatically reopened or revised.',
              ],
              [
                'Will the arrears always be taxable only in the year in which the money is credited?',
                'NOT NECESSARILY. Pension is included in salary income. The law generally considers salary when it becomes due or when it is received, whichever is earlier. The date on which the right to the revised pension actually becomes due must therefore be examined.',
              ],
              [
                'Can relief be available if a lump-sum payment increases the tax rate?',
                'YES, where the payment and taxpayer qualify under the applicable arrears-relief provision and the prescribed form is correctly filed.',
              ],
            ],
          },
          {
            type: 'note',
            title: 'Important distinction',
            text:
              'Do not assume that every future pension-updation payment will automatically be taxed in the year of credit, or that earlier returns must be revised. The legal date on which the revised pension becomes due, the final Bank order, the payment details and the tax law then in force will determine the correct treatment.',
          },
        ],
      },
      {
        heading: '2. Why the date on which arrears become due matters',
        blocks: [
          {
            type: 'p',
            text:
              'Under the Income-tax Act, 2025, pension is included in the definition of salary in Section 16. Section 15 deals with salary due from an employer (including a former employer), salary paid during the tax year and arrears not already taxed. Consequently, the tax point cannot be decided only by looking at the date on which the bank credit appears.',
          },
          {
            type: 'p',
            text:
              'For pension-updation arrears, the final implementation decision may clarify the revised rate, eligible period, calculation and effective date. The taxpayer should retain that order and the Bank’s year-wise arrears statement. If the right to the revised amount becomes legally due only on a later order, that may affect the tax year. If an amount had already become due in an earlier tax year, the due-basis rule may need to be considered.',
          },
        ],
      },
      {
        heading: '3. Do earlier returns have to be revised?',
        blocks: [
          {
            type: 'p',
            text:
              'Ordinarily, NO — a pensioner does not revise each earlier return simply to distribute a lump-sum arrears payment across those years. The arrears-relief calculation compares the tax on the income of the year of receipt with the additional tax that would have arisen had the relevant arrears been considered in the years to which they relate.',
          },
          {
            type: 'p',
            text:
              'The Income Tax Department’s Form 39 guidance asks for earlier-year income-tax returns and tax computations as supporting information for the relief calculation. This is not, by itself, an instruction to refile those earlier returns. If a tax professional finds that an amount was already legally due and taxable in an earlier year, or that a return contains a separate error, the position should be examined individually before deciding whether any revised or updated return is legally available or required.',
          },
        ],
      },
      {
        heading: '4. Relief for the additional tax burden',
        blocks: [
          {
            type: 'p',
            text:
              'For tax years governed by the Income-tax Act, 2025, Section 157 provides relief where eligible arrears of salary or family pension result in a higher rate of tax. Pension is included in salary under Section 16. The Income Tax Department’s current Form 39 guidance provides the prescribed computation route for additional salary arrears and other specified receipts. The precise eligibility and calculation for a particular bank pension-updation payment should be confirmed when the payment is sanctioned, using the then-current Act, Rules, form and Department guidance.',
          },
          {
            type: 'p',
            text:
              'For receipts governed by the Income-tax Act, 1961, the corresponding relief provision was Section 89 and the prescribed form was Form 10E. For tax years beginning on or after 1 April 2026, the Income Tax Department identifies Form 39 under Section 157 of the 2025 Act. Do not select a form based only on the date of the original pension period; check the tax year and law applicable to the actual receipt and entitlement.',
          },
          {
            type: 'note',
            title: 'Relief is not automatic',
            text:
              'A taxpayer who wants to claim arrears relief must complete the prescribed form and claim the relief in the return for the relevant tax year. The current Department guidance says Form 39 is filed electronically and requires details for the receipt year and the earlier years to which the arrears relate.',
          },
        ],
      },
      {
        heading: '5. What should a retiree do when arrears are actually sanctioned and paid?',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Obtain the final Bank / competent-authority order showing the effective date and the revised pension entitlement.',
              'Obtain a year-wise break-up of arrears, including the period covered, gross amount, deductions and date of payment.',
              'Check the pension credit, TDS certificate and Annual Information Statement for the relevant tax year.',
              'Keep copies of earlier income-tax returns and tax computations for the years to which the arrears relate.',
              'Ask a tax professional to determine when the revised pension became due and in which tax year it is chargeable.',
              'If eligible, file the applicable arrears-relief form (currently Form 39 for tax years under the 2025 Act) and claim the relief in the relevant return.',
              'Recheck the latest Income Tax Department instructions and form version at the time of payment; do not rely on a provisional calculation or an old article.',
            ],
          },
        ],
      },
      {
        heading: '6. What retirees need not do now',
        blocks: [
          {
            type: 'ul',
            items: [
              'Do not include a merely expected or provisional pension-updation arrears amount in a return before it becomes taxable under the applicable law.',
              'Do not revise earlier returns now merely because a future arrears payment is anticipated.',
              'Do not assume that a particular tax rate, relief amount, form number or payment-year treatment is guaranteed for a future payout.',
            ],
          },
        ],
      },
      {
        heading: '7. Forward-looking caution',
        blocks: [
          {
            type: 'p',
            text:
              'This article is based on the law and official guidance available as at 13 December 2026. Pension-updation arrears have not been treated here as a presently received or finally quantified amount. The final Bank / IBA implementation instructions, the date on which the entitlement becomes due, the actual payment date, amendments to tax law and revised Income Tax Department forms or guidance may change the outcome. This article should therefore be reviewed and updated when the arrears are sanctioned or paid.',
          },
        ],
      },
    ],
    faqs: [
      {
        q:
          'Should I revise my earlier income-tax returns now because pension-updation arrears may be paid?',
        a:
          'No. A possible future payment is not a reason to revise earlier returns now. Reassess the tax position only after the entitlement and payment details are formally established.',
      },
      {
        q: 'Are pension arrears always taxable in the year the bank credits them?',
        a:
          'Not necessarily. Pension is included in salary income, and salary is generally chargeable when due or received, whichever is earlier. The date on which the revised pension entitlement legally becomes due is important.',
      },
      {
        q: 'Will I need the earlier years’ tax returns?',
        a:
          'Yes, they may be needed to calculate arrears relief. The Income Tax Department’s Form 39 guidance asks for earlier-year returns and tax computations. This does not mean those returns must automatically be revised.',
      },
      {
        q: 'Which form should I use?',
        a:
          'For tax years governed by the Income-tax Act, 2025, the current prescribed relief form is Form 39 under Section 157. For periods governed by the Income-tax Act, 1961, Section 89 and Form 10E applied. Confirm the applicable law and form when the arrears are sanctioned or paid.',
      },
      {
        q: 'Can I calculate the tax impact using a provisional arrears chart?',
        a:
          'A provisional chart may help estimate the gross arrears, but it cannot establish the tax year, final taxable amount or relief. Use the Bank’s final year-wise statement and the law in force when the entitlement and payment are finalised.',
      },
    ],
  },
  {
    slug: 'family-pension-faqs',
    title: 'Bank Retirees’ Family Pension: Frequently Asked Questions',
    description:
      'Answers to common questions on family pension claims, legal-heir documents, nominations, joint accounts, disabled children and arrears.',
    category: 'FAQs',
    readTime: '10 min read',
    updated: '13 December 2026',
    icon: 'file',
    audiences: ['serving', 'retirees', 'families'],
    intro:
      'These FAQs are adapted from the practical questions and answers you published in March 2025. They are presented as general guidance for bank retirees; the current bank circular and Pension Regulations must be checked for each claim.',
    sections: [
      {
        heading: 'Claim and documents',
        blocks: [
          {
            type: 'p',
            text:
              'After the pensioner’s death, the family should notify the pension-paying branch, obtain the latest application and submit the death certificate, PPO particulars, claimant’s KYC and proof of age/date of birth, along with any additional documents required by the bank.',
          },
          {
            type: 'p',
            text:
              'A legal-heir certificate is not automatically required in every case where the family pensioner is already authorised in the PPO. If the bank asks for one, request the specific reason and rule applicable to the case.',
          },
        ],
      },
      {
        heading: 'Nominations',
        blocks: [
          {
            type: 'p',
            text:
              'Form A / arrears nomination and the nomination in the pension savings account are different. The former relates to specified arrears payable after death; the latter relates to the account balance. Family-pension eligibility is governed by the Pension Regulations.',
          },
        ],
      },
      {
        heading: 'Joint account',
        blocks: [
          {
            type: 'p',
            text:
              'RBI has directions for continuation of an existing joint account for Central Government family pension in the specified circumstances. For a bank employee pension account, the surviving spouse should confirm the bank’s own procedure and ensure that the family-pension credit is made to an account accepted by the bank.',
          },
        ],
      },
      {
        heading: 'Eligible children and dependants',
        blocks: [
          {
            type: 'p',
            text:
              'The regulations prescribe the order of payment, age limits, marital status and conditions for disabled children and dependent parents. The income thresholds in older versions may be obsolete; check the latest amended bank regulations.',
          },
        ],
      },
      {
        heading: 'Commuted pension',
        blocks: [
          {
            type: 'p',
            text:
              'Your March 2025 FAQ states that the commuted portion is not recovered from the family pension after the pensioner’s death. If a family member sees a deduction, the bank should be asked to identify the legal basis and calculation.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the nominee in the SB account claim wage-revision arrears?',
        a:
          'Not merely by being the SB account nominee. Specified pension arrears are dealt with under the applicable pension arrears nomination rules / Form A process.',
      },
      {
        q: 'Should a retiree include disabled children in the pension records?',
        a:
          'Where a child may qualify under the disability provisions, contact the Pension Cell and provide the prescribed information and medical certification so that the bank can record and assess the case.',
      },
      {
        q: 'Can two family pensions be payable where both parents were bank employees?',
        a:
          'The IOB Pension Regulations contain a provision for cases where both spouses were bank employees and governed by the regulations, subject to the limits specified in the applicable regulation.',
      },
      {
        q: 'Are the income limits in older FAQs still current?',
        a:
          'Do not assume so. For IOB, the 21 November 2025 amendment raised the Regulation 40 income threshold for eligible children and parents to ₹18,000 per month. Other banks may have different amendments.',
      },
      {
        q: 'Can a widowed or divorced daughter receive IOB family pension irrespective of age?',
        a:
          'The IOB Pension Regulations generally provide for a son or daughter, including widowed or divorced daughters, up to age 25 or marriage / remarriage, whichever is earlier, subject to the applicable conditions. This differs from certain Central Government pension provisions.',
      },
      {
        q: 'Can a disabled son or daughter receive family pension after age 25?',
        a:
          'The IOB Regulations provide for family pension for life to a qualifying son or daughter whose specified disability prevents earning a livelihood, subject to the Bank-approved medical certification and continuing conditions in the regulations.',
      },
      {
        q: 'Can a child receive two family pensions if both parents were bank employees?',
        a:
          'The IOB Regulations contain a provision for a child to receive family pensions in respect of both parents where both were employees governed by the regulations, subject to the prescribed limits and conditions.',
      },
      {
        q: 'Is a new savings account compulsory for the surviving spouse?',
        a:
          'RBI directions protect continuation of an existing joint account in specified Central Government pension cases. For IOB employee pension, ask the pension-paying branch to apply the Bank’s current procedure to the PPO and account mandate.',
      },
    ],
  },
];

export const pensionArticleBySlug = (slug: string) =>
  pensionArticles.find((article) => article.slug === slug);
