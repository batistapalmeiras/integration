const DIRECT_SIGNUP_ORIGIN = 'membership_signup';

const INTEGRATION_ORIGIN = 'integration';

const MANUAL_ORIGIN = 'manual';

export const isDirectSignup = (origin: string): boolean => origin === DIRECT_SIGNUP_ORIGIN;

export const isFromIntegration = (origin: string | undefined): boolean => origin === INTEGRATION_ORIGIN;

export const isManualRegistration = (origin: string): boolean => origin === MANUAL_ORIGIN;
