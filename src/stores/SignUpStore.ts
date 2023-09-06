import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

export const signUpSteps = [
  'CHOOSE_TYPE',
  'PERSONAL_INFO',
  'ADDRESS',
  'ID_DETAIL',
  'KYC',
  'KYC_VERIFICATION',
  'TOKEN_WALLET',
] as const;

type IInvestorsType = {
  individual: boolean;
  corporate: boolean;
};

export type IPersonalInfo = {
  firstName: string;
  lastName: string;
  phoneCode: string;
  phoneNumber: string;
  dob?: Date;
};

export type IAddress = {
  address: string;
  city: string;
  zipCode: string;
  country: string;
};
export type IDDetail = {
  passport: string;
  issuingCountry: string;
  issuanceDate: Date;
  expDate: Date;
  nationality: string;
  identificationType: string;
};

export type IInvestType = { individual: boolean; corporate: boolean };

export type SignUpStep = (typeof signUpSteps)[number];
interface ISignUpStore {
  current: SignUpStep;
  states: Record<SignUpStep, IInvestorsType | IPersonalInfo | IInvestType | Object>;
}

interface ISignUpStoreFn {
  nextStep: () => void;
  prevStep: () => void;
  setPersonalInfo: (personalInfo: IPersonalInfo) => void;
  setAddress: (address: IAddress) => void;
  setIDDetail: (idDetail: IDDetail) => void;
  setInvestType: (type: 'individual' | 'corporate') => void;
  reset: () => void;
}

const initialState: ISignUpStore = {
  current: 'CHOOSE_TYPE',
  states: {
    ADDRESS: {},
    CHOOSE_TYPE: { individual: true, corporate: false },
    ID_DETAIL: {},
    KYC: {},
    PERSONAL_INFO: { firstName: '', lastName: '', phoneCode: '', phoneNumber: '' },
    TOKEN_WALLET: {},
    KYC_VERIFICATION: {},
  },
};

export const useSignUpStoreBase = create<ISignUpStore & ISignUpStoreFn>((set) => ({
  ...initialState,
  nextStep: () => {
    set((state) => ({ current: signUpSteps[signUpSteps.indexOf(state.current) + 1] }));
  },
  prevStep: () => {
    set((state) => ({ current: signUpSteps[signUpSteps.indexOf(state.current) - 1] }));
  },
  setPersonalInfo: (personalInfo: IPersonalInfo) => {
    set((state) => ({ states: { ...state.states, PERSONAL_INFO: personalInfo } }));
  },
  setAddress: (address: IAddress) => {
    set((state) => ({ states: { ...state.states, ADDRESS: address } }));
  },
  setIDDetail: (idDetail: IDDetail) => {
    set((state) => ({ states: { ...state.states, ID_DETAIL: idDetail } }));
  },
  reset: () => set(initialState),
  setInvestType: (type: 'individual' | 'corporate') => {
    set((state) => ({
      states: { ...state.states, CHOOSE_TYPE: { individual: false, corporate: false, [type]: true } },
    }));
  },
}));

export const useSignUpStore = createSelectorFunctions(useSignUpStoreBase);
