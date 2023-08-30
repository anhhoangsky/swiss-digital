export const KYCStep = {
  Eligibility: 'Eligibility',
  ComplianceAcceptance: 'ComplianceAcceptance',
  VerificationSuccessful: 'VerificationSuccessful',
};

export const TextProceedContinue = {
  Eligibility: 'Proceed to Compliance',
  ComplianceAcceptance: 'Proceed to Verification',
  VerificationSuccessful: 'Continue',
};

export const listCardEligibility = [
  {
    title: 'Accredited Investors (US)',
    content: 'I herby confirm that I’m an Accredited Investor in accordance with US laws',
  },
  {
    title: 'Professional Investors (EU)',
    content: 'I herby confirm that I’m a Professional Investor in accordance with EU laws',
  },
  {
    title: 'Non-Blacklisted Countries',
    content: 'I herby confirm that I’m not a resident or entity of any blacklisted countries*.',
  },
];

export const listCardCompliance = [
  {
    title: 'Know Your Costumer (KYC)',
    content: 'I accept video identification to comply with KYC.',
  },
  {
    title: 'Anti money Laundering (AML)',
    content: 'I accept data verification to comply with AML.',
  },
  {
    title: 'Politically Exposed Person (PEP)',
    content: 'I accept data verification to comply with PEP.',
  },
];
