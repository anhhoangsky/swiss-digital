import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

export const tokenPaymentStep = ['ACKNOWLEDGEMENT', 'INITIATION', 'PAYMENT_MODE', 'SUCCESS'] as const;

export type IAcknowledgement = { isTicked: boolean };
export type IPaymentInitiation = {
  time: '12years' | '24years' | 'lifetime';
  currency: 'USD' | 'EUR' | 'AUD' | 'INR' | 'HKD';
};

export type TokenPaymentStep = (typeof tokenPaymentStep)[number];
interface ITokenPaymentStore {
  current: TokenPaymentStep;
  states: Record<TokenPaymentStep, IAcknowledgement | IPaymentInitiation | Object>;
  nextStep: () => void;
  prevStep: () => void;
  setTicked: (isTicked: boolean) => void;
  setPaymentInitData: (data: IPaymentInitiation) => void;
}

export const useTokenPaymentStoreBase = create<ITokenPaymentStore>((set) => ({
  current: 'ACKNOWLEDGEMENT',
  states: {
    ACKNOWLEDGEMENT: { isTicked: false },
    INITIATION: { time: '12years', currency: 'USD' },
    PAYMENT_MODE: {},
    SUCCESS: {},
  },
  nextStep: () => {
    set((state) => ({ current: tokenPaymentStep[tokenPaymentStep.indexOf(state.current) + 1] }));
  },
  prevStep: () => {
    set((state) => ({ current: tokenPaymentStep[tokenPaymentStep.indexOf(state.current) - 1] }));
  },
  setPaymentInitData: (data: IPaymentInitiation) => set((state) => ({ states: { ...state.states, INITIATION: data } })),
  setTicked: (isTicked) =>
    set((state) => ({ states: { ...state.states, ACKNOWLEDGEMENT: { ...state.states.ACKNOWLEDGEMENT, isTicked } } })),
}));

export const useTokenPaymentStore = createSelectorFunctions(useTokenPaymentStoreBase);
