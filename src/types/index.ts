// Type definitions for the AI Smart Fashion Mirror application
import type { ReactNode } from 'react'

// ============ MIRROR & DISPLAY =============
export interface MirrorConfig {
  resolutionWidth: number;
  resolutionHeight: number;
  brightness: number;
  contrast: number;
  colorTemperature: 'cool' | 'neutral' | 'warm';
  orientationLock: 'portrait' | 'landscape' | 'auto';
}

export interface CameraStream {
  stream: MediaStream | null;
  videoTrack: MediaStreamTrack | null;
  isActive: boolean;
  fps: number;
  resolution: { width: number; height: number };
  error?: Error;
}

// ============ USER & PROFILE =============
export interface UserProfile {
  id: string;
  sessionId: string;
  preferences: UserPreferences;
  bodyMetrics: BodyMetrics | null;
  sizeProfile: SizeProfile | null;
  createdAt: Date;
  lastInteractionAt: Date;
}

export interface UserPreferences {
  favoriteColors: string[];
  favoriteStyles: StyleTag[];
  favoriteCategories: Category[];
  priceRange: { min: number; max: number };
  languagePreference: string;
  genderIdentity: 'men' | 'women' | 'non-binary' | 'prefer-not-to-say';
}

export interface BodyMetrics {
  height: number; // cm
  chest: number; // cm
  waist: number; // cm
  hips: number; // cm
  bodyType: BodyType;
  shoulderWidth: number; // cm
  inseam: number; // cm
  measurementUnit: 'cm' | 'inches';
  confidenceScore: number; // 0-100
  measurementDate: Date;
}

export type BodyType = 'pear' | 'hourglass' | 'apple' | 'rectangle' | 'inverted-triangle' | 'undefined';

export interface SizeProfile {
  tops: Size;
  bottoms: Size;
  dresses: Size;
  shoes: ShoeSize;
  preferredFit: 'slim' | 'regular' | 'relaxed' | 'oversized';
}

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL' | 'ONE_SIZE';
export type ShoeSize = 'US_6' | 'US_7' | 'US_8' | 'US_9' | 'US_10' | 'US_11' | 'US_12' | 'US_13';

// ============ FASHION ITEMS =============
export interface Item {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: Category;
  subcategory: string;
  brand: string;
  price: number;
  currency: string;
  images: Image[];
  colors: ColorOption[];
  availableSizes: Size[];
  material: string;
  careInstructions: string;
  tags: StyleTag[];
  rating: number; // 0-5
  inStock: boolean;
  recommendationScore?: number;
  recommendationReason?: string;
}

export type Category = 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'shoes' | 'accessories' | 'menswear' | 'womenswear';
export type StyleTag = 'casual' | 'formal' | 'athletic' | 'vintage' | 'minimalist' | 'bold' | 'classic' | 'trendy' | 'luxury';

export interface ColorOption {
  name: string;
  hex: string;
  imageUrl: string;
  inStock: boolean;
}

export interface Image {
  url: string;
  alt: string;
  type: 'flat-lay' | 'on-model' | 'detail' | '3d';
  isPrimary: boolean;
}

// ============ VIRTUAL TRY-ON =============
export interface VirtualTryOnState {
  selectedItem: Item | null;
  selectedSize: Size | null;
  selectedColor: string | null;
  selectedFit: 'slim' | 'regular' | 'relaxed' | 'oversized' | null;
  fitConfidence: number; // 0-100
  previewImage: string | null;
  isRendering: boolean;
  error?: Error;
}

export interface GarmentRenderer {
  itemId: string;
  bodyModel: BodyModel;
  garmentData: GarmentData;
  renderQuality: 'low' | 'medium' | 'high' | 'ultra';
  lighting: LightingCondition;
}

export interface BodyModel {
  measurements: BodyMetrics;
  bodyShape: BodyShape;
  skinTone: string;
  gender: string;
}

export interface BodyShape {
  shoulderWidth: number;
  chestWidth: number;
  waistWidth: number;
  hipWidth: number;
  torsoLength: number;
  legLength: number;
}

export interface GarmentData {
  mesh: string; // 3D model path
  material: MaterialProperties;
  fit: FitProfile;
}

export interface MaterialProperties {
  fabric: string;
  elasticity: number; // 0-1
  drape: number; // 0-1
  sheen: number; // 0-1
  color: string;
}

export interface FitProfile {
  shoulderFit: 'tight' | 'perfect' | 'loose';
  chestFit: 'tight' | 'perfect' | 'loose';
  waistFit: 'tight' | 'perfect' | 'loose';
  lengthFit: 'short' | 'perfect' | 'long';
  overallRating: number; // 0-100
}

export type LightingCondition = 'daylight' | 'warm' | 'cool' | 'retail' | 'dramatic';

// ============ OUTFITS =============
export interface Outfit {
  id: string;
  userId: string;
  name: string;
  description: string;
  items: Item[];
  totalPrice: number;
  occasion: string;
  tags: StyleTag[];
  previewImage: string;
  createdAt: Date;
  isSaved: boolean;
  isShared: boolean;
  viewCount: number;
}

export interface OutfitRecommendation {
  outfit: Outfit;
  confidenceScore: number; // 0-100
  reason: RecommendationReason;
  complementaryItems: Item[];
}

export type RecommendationReason = 
  | 'based_on_preferences'
  | 'trending'
  | 'completes_look'
  | 'size_recommendation'
  | 'color_match'
  | 'style_match'
  | 'price_match'
  | 'popular';

// ============ BODY ANALYSIS =============
export interface BodyAnalysisResult {
  sessionId: string;
  measurements: BodyMetrics;
  bodyTypeConfidence: number; // 0-100
  sizeRecommendations: SizeRecommendation[];
  estimatedSizeChart: SizeChart;
  warningFlags: WarningFlag[];
}

export interface SizeRecommendation {
  brand: string;
  recommendedSize: Size;
  fitType: 'slim' | 'regular' | 'relaxed';
  confidence: number;
}

export interface SizeChart {
  brand: string;
  category: Category;
  sizes: Record<Size, SizeMetrics>;
}

export interface SizeMetrics {
  chest?: number;
  waist?: number;
  hips?: number;
  length?: number;
  sleeve?: number;
}

export type WarningFlag = 'measurement_inconclusive' | 'poor_lighting' | 'movement_detected' | 'calibration_needed';

// ============ RECOMMENDATIONS & AI =============
export interface RecommendationEngine {
  userId: string;
  userProfile: UserProfile;
  contextType: 'body_measurement' | 'item_viewed' | 'outfit_saved' | 'time_of_day' | 'trending';
  recommendations: OutfitRecommendation[];
}

export interface AIAnalysis {
  confidence: number; // 0-100
  suggestions: string[];
  warnings: string[];
  metadata: Record<string, any>;
}

// ============ ANALYTICS & TRACKING =============
export interface Interaction {
  id: string;
  sessionId: string;
  timestamp: Date;
  type: InteractionType;
  duration: number; // milliseconds
  data: Record<string, any>;
}

export type InteractionType = 
  | 'screen_view'
  | 'item_viewed'
  | 'item_tried_on'
  | 'outfit_saved'
  | 'outfit_shared'
  | 'size_selected'
  | 'color_selected'
  | 'gesture_detected'
  | 'calibration_completed'
  | 'search_performed'
  | 'filter_applied'
  | 'checkout_initiated';

export interface AnalyticsEvent {
  sessionId: string;
  eventName: string;
  eventValue: any;
  timestamp: Date;
  properties: Record<string, any>;
}

export interface SessionAnalytics {
  sessionId: string;
  userId: string;
  startTime: Date;
  endTime: Date;
  duration: number; // seconds
  interactions: Interaction[];
  screenViews: ScreenView[];
  events: AnalyticsEvent[];
  conversionType?: 'purchase' | 'share' | 'email' | 'return_visit';
}

export interface ScreenView {
  screenName: string;
  timestamp: Date;
  duration: number;
  properties: Record<string, any>;
}

// ============ UI & NAVIGATION =============
export type Screen = 
  | 'welcome'
  | 'home'
  | 'tryon'
  | 'body-analysis'
  | 'recommendations'
  | 'checkout'
  | 'help';

export interface NavigationState {
  currentScreen: Screen;
  previousScreen: Screen | null;
  navigationHistory: Screen[];
  canGoBack: boolean;
  isLoading: boolean;
  error: Error | null;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
  action?: { label: string; handler: () => void };
}

export interface ModalState {
  isOpen: boolean;
  title: string;
  content: ReactNode;
  actions: ModalAction[];
}

export interface ModalAction {
  label: string;
  type: 'primary' | 'secondary' | 'danger';
  handler: () => void;
}

// ============ API RESPONSES =============
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  metadata?: Record<string, any>;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

// ============ GESTURE RECOGNITION =============
export interface GestureData {
  type: GestureType;
  confidence: number; // 0-100
  coordinates?: { x: number; y: number };
  duration?: number; // milliseconds
}

export type GestureType = 'swipe_left' | 'swipe_right' | 'swipe_up' | 'swipe_down' | 'tap' | 'double_tap' | 'long_press' | 'pinch' | 'none';

// ============ EXPORT ALL TYPES =============
export interface AppState {
  user: UserProfile | null;
  virtualTryOn: VirtualTryOnState;
  navigation: NavigationState;
  recommendations: OutfitRecommendation[];
  savedOutfits: Outfit[];
  camera: CameraStream;
  analytics: SessionAnalytics | null;
  error: Error | null;
  isLoading: boolean;
}
