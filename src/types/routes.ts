export const ROUTE = {
  HOME: '/',
  MY_COLLECTION: '/my-collection',
  COLLECTION_DETAIL: '/collection/detail',
  STUDIO: '/studio',
  COLLECTION: '/collection',
  PRICING: '/pricing',
  LOGIN: '/login',
  NEWS: '/news',
  TRANSACTION_HISTORY: '/transaction-history',
  PROFILE: '/profile',
  PORTFOLIO: '/portfolio',
  TOKEN_LISTING: '/token-listing',
  VERIFICATION: '/verification',
  WALLET: '/wallet',
  PASSWORD: '/password',
} as const;

export type ROUTE_KEY = keyof typeof ROUTE;

export type STUDIO_TAB = 'collection' | 'preview' | 'verify' | 'deploy';

export const MAPPING_ROUTE_TITLE: Record<ROUTE_KEY, string> = {
  HOME: 'Home',
  MY_COLLECTION: 'My Collection',
  COLLECTION_DETAIL: 'Collection Detail',
  COLLECTION: '',
  PRICING: '',
  STUDIO: '',
  LOGIN: 'Login',
  NEWS: 'News',
  TRANSACTION_HISTORY: 'Transaction History',
  PROFILE: 'Profile setting',
  PORTFOLIO: 'Portfolio',
  TOKEN_LISTING: 'Token Listing',
  VERIFICATION: 'Verification',
  WALLET: 'Wallet',
  PASSWORD: 'Password',
};
