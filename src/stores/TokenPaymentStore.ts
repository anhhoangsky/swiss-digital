import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

export const tokenPaymentStep = ['ACKNOWLEDGEMENT', 'INITIATION', 'PAYMENT_MODE', 'SUCCESS'] as const;

export type IAcknowledgement = { isTicked: boolean };
export type IPaymentInitiation = {
  time: '12years' | '24years' | 'lifetime';
  currency: 'USD' | 'EUR' | 'AUD' | 'INR' | 'HKD';
};

export type ICreditCard = {
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardHolderName: string;
  isDefault: boolean;
};

export type IPaymentMode = {
  creditCards: ICreditCard[];
  onlineBanking: {
    bankName: string;
    wwwUrl: string;
  };
  wallet: {
    token: string;
    currency: string;
  };
};

export type TokenPaymentStep = (typeof tokenPaymentStep)[number];
interface ITokenPaymentStoreFn {
  nextStep: () => void;
  prevStep: () => void;
  setTicked: (isTicked: boolean) => void;
  setPaymentInitData: (data: IPaymentInitiation) => void;
  addCreditCard: (data: ICreditCard) => void;
  removeCreditCard: (cardNumber: string) => void;
  setDefaultCreditCard: (cardNumber: string) => void;
  success: () => void;
  reset: () => void;
}

interface ITokenPaymentStore {
  current: TokenPaymentStep;
  states: Record<TokenPaymentStep, IAcknowledgement | IPaymentInitiation | IPaymentMode | Object>;
}

const initialState: ITokenPaymentStore = {
  current: 'ACKNOWLEDGEMENT',
  states: {
    ACKNOWLEDGEMENT: { isTicked: false },
    INITIATION: { time: '12years', currency: 'USD' },
    PAYMENT_MODE: { creditCards: [] },
    SUCCESS: {},
  },
};

export const useTokenPaymentStoreBase = create<ITokenPaymentStore & ITokenPaymentStoreFn>((set) => ({
  ...initialState,
  success: () => {
    set((state) => ({ current: 'SUCCESS' }));
  },
  nextStep: () => {
    set((state) => ({ current: tokenPaymentStep[tokenPaymentStep.indexOf(state.current) + 1] }));
  },
  prevStep: () => {
    set((state) => ({ current: tokenPaymentStep[tokenPaymentStep.indexOf(state.current) - 1] }));
  },
  reset: () => {
    set(initialState);
  },
  setDefaultCreditCard: (cardNumber) =>
    set((state) => ({
      states: {
        ...state.states,
        PAYMENT_MODE: {
          ...state.states.PAYMENT_MODE,
          creditCards: (state.states.PAYMENT_MODE as IPaymentMode).creditCards.map((x) => {
            return x.cardNumber === cardNumber ? { ...x, isDefault: true } : { ...x, isDefault: false };
          }),
        },
      },
    })),
  removeCreditCard: (cardNumber) =>
    set((state) => ({
      states: {
        ...state.states,
        PAYMENT_MODE: {
          ...state.states.PAYMENT_MODE,
          creditCards: (state.states.PAYMENT_MODE as IPaymentMode).creditCards.filter(
            (x) => x.cardNumber !== cardNumber
          ),
        },
      },
    })),
  addCreditCard: (data: ICreditCard) =>
    set((state) => ({
      states: {
        ...state.states,
        PAYMENT_MODE: {
          ...state.states.PAYMENT_MODE,
          creditCards: [
            ...(state.states.PAYMENT_MODE as IPaymentMode).creditCards.map((x) => {
              return { ...x, isDefault: data.isDefault ? false : x.isDefault };
            }),
            data,
          ],
        },
      },
    })),
  setPaymentInitData: (data: IPaymentInitiation) => set((state) => ({ states: { ...state.states, INITIATION: data } })),
  setTicked: (isTicked) =>
    set((state) => ({ states: { ...state.states, ACKNOWLEDGEMENT: { ...state.states.ACKNOWLEDGEMENT, isTicked } } })),
}));

export const useTokenPaymentStore = createSelectorFunctions(useTokenPaymentStoreBase);
