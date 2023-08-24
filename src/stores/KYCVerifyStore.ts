import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

export type IKYCStep = 'Eligibility' | 'ComplianceAcceptance' | 'VerificationSuccessful';

interface IKYCState {
  stepKyc: IKYCStep;
  setStepKyc: (step: IKYCStep) => void;
  cardEligibility: string;
  setCardEligibility: (card: string) => void;
  cardCompliance: string;
  setCardCompliance: (card: string) => void;
}

const useKYCVerifyBase = create<IKYCState>((set) => ({
  stepKyc: 'Eligibility',
  cardEligibility: '',
  cardCompliance: '',
  setStepKyc: (step) => set((state) => ({ ...state, stepKyc: step })),
  setCardEligibility: (card) => set((state) => ({ ...state, cardEligibility: card })),
  setCardCompliance: (card) => set((state) => ({ ...state, cardCompliance: card })),
}));

export const useKYCVerify = createSelectorFunctions(useKYCVerifyBase);

export type { IKYCState };
