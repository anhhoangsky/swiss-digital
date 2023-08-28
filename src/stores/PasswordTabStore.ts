import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

export const passwordSteps = ['PASSWORD_FORM', 'OTP'] as const;

export type IInvestType = { individual: boolean; corporate: boolean };

export type PasswordStep = (typeof passwordSteps)[number];
interface IPasswordTabStore {
  current: PasswordStep;
  states: Record<PasswordStep, string | Object>;
  setStep: (step: PasswordStep) => void;
  setOtp: (otp: string) => void;
}

export const usePasswordTabStoreBase = create<IPasswordTabStore>((set) => ({
  current: 'PASSWORD_FORM',
  states: {
    OTP: '',
    PASSWORD_FORM: {},
  },
  setOtp: (otp) => set((state) => ({ states: { ...state.states, OTP: otp } })),
  setStep: (step) => set((state) => ({ current: step })),
}));

export const usePasswordTabStore = createSelectorFunctions(usePasswordTabStoreBase);
