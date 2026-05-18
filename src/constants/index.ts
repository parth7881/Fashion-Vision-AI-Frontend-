// Global constants for the application

// ============ API CONFIGURATION =============
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  TIMEOUT: 30000, // ms
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // ms
} as const;

// ============ MIRROR SPECIFICATIONS =============
export const MIRROR_SPECS = {
  RESOLUTIONS: {
    MIRROR_55: { width: 1920, height: 2160, diagonal: 55, dpi: 81 },
    MIRROR_65: { width: 2160, height: 2560, diagonal: 65, dpi: 81 },
    MIRROR_75: { width: 2560, height: 3000, diagonal: 75, dpi: 81 },
    MIRROR_85: { width: 3840, height: 4320, diagonal: 85, dpi: 50 },
  },
  SAFE_AREA_PADDING: 32, // px
  MIN_TOUCH_TARGET: 56, // px
  BEZEL_WIDTH: 12, // px
} as const;

// ============ CAMERA SETTINGS =============
export const CAMERA_CONFIG = {
  TARGET_FPS: 30,
  VIDEO_CONSTRAINTS: {
    width: { ideal: 1920 },
    height: { ideal: 2160 },
    facingMode: 'user',
  } as MediaStreamConstraints,
  PERMISSION_ERROR_MSG: 'Camera permission denied. Please enable camera access.',
} as const;

// ============ BODY ANALYSIS =============
export const BODY_ANALYSIS = {
  MIN_HEIGHT_CM: 140,
  MAX_HEIGHT_CM: 220,
  CALIBRATION_TIME_MS: 5000,
  MEASUREMENT_ACCURACY_THRESHOLD: 85, // 0-100
  BODY_TYPES: [
    'pear',
    'hourglass',
    'apple',
    'rectangle',
    'inverted-triangle',
  ] as const,
  SIZE_RECOMMENDATIONS_COUNT: 5,
} as const;

// ============ CLOTHING SIZES =============
export const SIZES = {
  TOPS: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const,
  BOTTOMS: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'] as const,
  DRESSES: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const,
  SHOES: [
    'US_6', 'US_7', 'US_8', 'US_9', 'US_10', 'US_11', 'US_12', 'US_13',
  ] as const,
  ONE_SIZE: 'ONE_SIZE',
} as const;

// ============ CATEGORIES =============
export const CATEGORIES = {
  WOMENS: 'womenswear',
  MENS: 'menswear',
  ACCESSORIES: 'accessories',
  TOPS: 'tops',
  BOTTOMS: 'bottoms',
  DRESSES: 'dresses',
  OUTERWEAR: 'outerwear',
  SHOES: 'shoes',
} as const;

// ============ STYLE TAGS =============
export const STYLE_TAGS = [
  'casual',
  'formal',
  'athletic',
  'vintage',
  'minimalist',
  'bold',
  'classic',
  'trendy',
  'luxury',
] as const;

// ============ COLOR PALETTE =============
export const COLORS = {
  PRIMARY: '#0EA5E9',
  PRIMARY_DARK: '#0284C7',
  PRIMARY_LIGHT: '#BAE6FD',
  SECONDARY: '#FFCC80',
  SUCCESS: '#10B981',
  ERROR: '#EF4444',
  WARNING: '#F59E0B',
  INFO: '#3B82F6',
  NEUTRAL_50: '#FAFAFA',
  NEUTRAL_100: '#F5F5F5',
  NEUTRAL_200: '#EEEEEE',
  NEUTRAL_300: '#E0E0E0',
  NEUTRAL_400: '#BDBDBD',
  NEUTRAL_500: '#9E9E9E',
  NEUTRAL_600: '#757575',
  NEUTRAL_700: '#616161',
  NEUTRAL_800: '#424242',
  NEUTRAL_900: '#212121',
} as const;

// ============ SPACING =============
export const SPACING = {
  XS: '4px',
  SM: '8px',
  MD: '16px',
  LG: '24px',
  XL: '32px',
  '2XL': '48px',
  '3XL': '64px',
  '4XL': '80px',
} as const;

// ============ BORDER RADIUS =============
export const BORDER_RADIUS = {
  XS: '4px',
  SM: '8px',
  MD: '12px',
  LG: '16px',
  XL: '20px',
  '2XL': '24px',
  '3XL': '32px',
  FULL: '50%',
} as const;

// ============ TYPOGRAPHY =============
export const TYPOGRAPHY = {
  FONT_FAMILIES: {
    BODY: "'Inter', 'Segoe UI', system-ui, sans-serif",
    DISPLAY: "'Montserrat', 'Segoe UI', system-ui, sans-serif",
  },
  SIZES: {
    DISPLAY_1: '40px',
    DISPLAY_2: '32px',
    DISPLAY_3: '24px',
    HEADING_1: '20px',
    HEADING_2: '18px',
    BODY_LARGE: '16px',
    BODY_REGULAR: '14px',
    BODY_SMALL: '12px',
    CAPTION: '11px',
  },
  WEIGHTS: {
    LIGHT: 300,
    REGULAR: 400,
    MEDIUM: 500,
    SEMIBOLD: 600,
    BOLD: 700,
  },
} as const;

// ============ ANIMATIONS =============
export const ANIMATIONS = {
  TIMING: {
    MICRO: 150, // ms
    FAST: 300,
    NORMAL: 500,
    SLOW: 800,
  },
  EASING: {
    EASE_IN_OUT: 'cubic-bezier(0.4, 0, 0.2, 1)',
    EASE_OUT: 'cubic-bezier(0, 0, 0.2, 1)',
    EASE_IN: 'cubic-bezier(0.4, 0, 1, 1)',
    BOUNCE: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    SMOOTH: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  },
  MAX_DURATION: 3000, // ms - never exceed
} as const;

// ============ GESTURES =============
export const GESTURE_CONFIG = {
  SWIPE_DISTANCE_MIN: 80, // px
  SWIPE_DURATION_MAX: 1000, // ms
  DOUBLE_TAP_DELAY: 300, // ms
  LONG_PRESS_DURATION: 500, // ms
  PINCH_THRESHOLD: 0.1, // scale change
} as const;

// ============ SESSION =============
export const SESSION_CONFIG = {
  IDLE_TIMEOUT: 5 * 60 * 1000, // 5 minutes in ms
  SESSION_DURATION_MAX: 30 * 60 * 1000, // 30 minutes
  AUTO_RESET_TIMER: true,
  SHOW_IDLE_WARNING: true,
  IDLE_WARNING_TIME: 1 * 60 * 1000, // 1 minute before timeout
} as const;

// ============ ANALYTICS =============
export const ANALYTICS_CONFIG = {
  ENABLED: import.meta.env.VITE_ENABLE_ANALYTICS !== 'false',
  TRACK_TIMINGS: true,
  TRACK_GESTURES: true,
  TRACK_ERRORS: true,
  SAMPLE_RATE: 1.0, // Track 100% of events
  BATCH_SIZE: 10, // Events to batch before sending
  BATCH_INTERVAL: 30000, // ms
} as const;

// ============ ERROR MESSAGES =============
export const ERROR_MESSAGES = {
  CAMERA_NOT_AVAILABLE: 'Camera is not available on this device.',
  CAMERA_PERMISSION_DENIED: 'Camera permission was denied. Please enable it in settings.',
  CALIBRATION_FAILED: 'Body calibration failed. Please try again.',
  MEASUREMENT_FAILED: 'Body measurement failed. Ensure you are standing in view.',
  NO_RECOMMENDATIONS: 'No recommendations available at this time.',
  NETWORK_ERROR: 'Network connection error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
} as const;

// ============ STORAGE KEYS =============
export const STORAGE_KEYS = {
  USER_PROFILE: 'mirror_user_profile',
  SESSION_ID: 'mirror_session_id',
  PREFERENCES: 'mirror_user_preferences',
  SAVED_OUTFITS: 'mirror_saved_outfits',
  ANALYTICS: 'mirror_analytics_events',
  LAST_MEASUREMENTS: 'mirror_last_measurements',
  CACHE_VERSION: 'mirror_cache_v1',
} as const;

// ============ FEATURE FLAGS =============
export const FEATURES = {
  ENABLE_VIRTUAL_TRYON: true,
  ENABLE_BODY_ANALYSIS: true,
  ENABLE_RECOMMENDATIONS: true,
  ENABLE_GESTURE_CONTROL: true,
  ENABLE_OFFLINE_MODE: false,
  ENABLE_VOICE_CONTROL: false, // Future
  ENABLE_SOCIAL_SHARING: false, // Future
  ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS !== 'false',
  ENABLE_DEBUG: import.meta.env.VITE_ENABLE_DEBUG === 'true',
} as const;

// ============ SCREEN NAMES (for analytics) =============
export const SCREEN_NAMES = {
  WELCOME: 'welcome',
  HOME: 'home',
  TRYON: 'virtual_tryon',
  BODY_ANALYSIS: 'body_analysis',
  RECOMMENDATIONS: 'recommendations',
  CHECKOUT: 'checkout',
  HELP: 'help',
  SETTINGS: 'settings',
  ERROR: 'error',
} as const;

// ============ HTTP STATUS CODES =============
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// ============ ENVIRONMENT =============
export const ENV = {
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,
  MIRROR_RESOLUTION: import.meta.env.VITE_MIRROR_RESOLUTION || '1920x2160',
} as const;

// ============ DATES & TIMES =============
export const TIMING = {
  ONE_MINUTE: 60 * 1000,
  FIVE_MINUTES: 5 * 60 * 1000,
  TEN_MINUTES: 10 * 60 * 1000,
  ONE_HOUR: 60 * 60 * 1000,
  ONE_DAY: 24 * 60 * 60 * 1000,
} as const;
