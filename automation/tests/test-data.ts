export const TEST_CONFIG = {
  baseUrl: process.env.WC_BASE_URL || 'http://13.200.185.1/c/kingshuk-0d6041',
  password: process.env.WC_PASSWORD || 'Test@123',
  users: {
    buyer1: process.env.WC_BUYER1_USER || 'buyer1',
    buyer2: process.env.WC_BUYER2_USER || 'buyer2',
    buyer3: process.env.WC_BUYER3_USER || 'buyer3',
    seller1: process.env.WC_SELLER1_USER || 'seller1',
    seller2: process.env.WC_SELLER2_USER || 'seller2',
    operator: process.env.WC_OPERATOR_USER || 'operator',
  },
  partnerApiKey: process.env.WC_PARTNER_API_KEY || '',
  rules: {
    minOrderPerSellerInr: 2000,
    freeDeliveryThresholdInr: 3000,
    defaultCutoffTime: '10:00',
    defaultCancelWindowMin: 5,
    expiredPilotCode: 'OPS-14',
    expiredPilotDate: '31 Oct 2026',
  },
};
