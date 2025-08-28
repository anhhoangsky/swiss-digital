import { createSelectorFunctions } from 'auto-zustand-selectors-hook';
import { create } from 'zustand';

// 1) Bước & thứ tự
export const signUpSteps = [
  'CHOOSE_TYPE',
  'PERSONAL_INFO',
  'ADDRESS',
  'ID_DETAIL',
  'KYC',
  'KYC_VERIFICATION',
  'TOKEN_WALLET',
] as const;
export type SignUpStep = (typeof signUpSteps)[number];

const stepIndex: Record<SignUpStep, number> = Object.fromEntries(signUpSteps.map((k, i) => [k, i] as const)) as Record<
  SignUpStep,
  number
>;

const clampStep = (i: number) => Math.max(0, Math.min(i, signUpSteps.length - 1));

// 2) Kiểu dữ liệu từng step (type-safe per step)
export type IInvestType = { individual: boolean; corporate: boolean };
export type IPersonalInfo = {
  firstName: string;
  lastName: string;
  phoneCode: string;
  phoneNumber: string;
  dob?: string; // ISO string nếu muốn persist an toàn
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
  issuanceDate: string; // ISO
  expDate: string; // ISO
  nationality: string;
  identificationType: string;
};

// 3) Ánh xạ step -> shape data
export type StateByStep = {
  CHOOSE_TYPE: IInvestType;
  PERSONAL_INFO: IPersonalInfo;
  ADDRESS: IAddress;
  ID_DETAIL: IDDetail;
  KYC: Record<string, unknown>;
  KYC_VERIFICATION: Record<string, unknown>;
  TOKEN_WALLET: Record<string, unknown>;
};

// 4) State + Actions
type StoreState = {
  current: SignUpStep;
  states: StateByStep;
};
type StoreActions = {
  goTo: (step: SignUpStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  // setter tổng quát theo step (type-safe theo K)
  setStepData: <K extends SignUpStep>(step: K, data: StateByStep[K]) => void;

  // sugar methods
  setInvestType: (type: 'individual' | 'corporate') => void;
  reset: () => void;
};

// 5) Initial state (đầy đủ, đúng shape)
const initialState: StoreState = {
  current: 'CHOOSE_TYPE',
  states: {
    CHOOSE_TYPE: { individual: true, corporate: false },
    PERSONAL_INFO: { firstName: '', lastName: '', phoneCode: '', phoneNumber: '' },
    ADDRESS: { address: '', city: '', zipCode: '', country: '' },
    ID_DETAIL: {
      passport: '',
      issuingCountry: '',
      issuanceDate: '',
      expDate: '',
      nationality: '',
      identificationType: '',
    },
    KYC: {},
    KYC_VERIFICATION: {},
    TOKEN_WALLET: {},
  },
} as const;

export const useSignUpStoreBase = create<StoreState & StoreActions>()((set, get) => ({
  ...initialState,

  goTo: (step) => set({ current: step }),

  nextStep: () => {
    const idx = stepIndex[get().current];
    set({ current: signUpSteps[clampStep(idx + 1)] });
  },

  prevStep: () => {
    const idx = stepIndex[get().current];
    set({ current: signUpSteps[clampStep(idx - 1)] });
  },

  setStepData: (step, data) => set((s) => ({ states: { ...s.states, [step]: data } })),

  setInvestType: (type) =>
    set((s) => ({
      states: {
        ...s.states,
        CHOOSE_TYPE: { individual: false, corporate: false, [type]: true } as IInvestType,
      },
    })),

  reset: () => set(initialState),
}));

// 6) Tạo selectors tự động để hạn chế re-render
export const useSignUpStore = createSelectorFunctions(useSignUpStoreBase);
