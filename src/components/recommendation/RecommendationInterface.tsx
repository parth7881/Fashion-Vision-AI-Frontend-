import React, { useState } from 'react';
import './recommendation-interface.module.css';

export interface OutfitRecommendation {
  id: string;
  name: string;
  pieces: ClothingPiece[];
  colors: string[];
  sizes: string[];
  matchScore: number;
  image: string;
  thumbnail: string;
}

export interface ClothingPiece {
  id: string;
  name: string;
  category: string;
  color: string;
  size: string;
  image: string;
}

export interface UserProfile {
  height: string;
  bodyType: string;
  recommendedSize: string;
  fitScore: number;
  measurements?: {
    chest: string;
    waist: string;
    hips: string;
  };
}

export interface RecommendationInterfaceProps {
  userImage?: string;
  userProfile?: UserProfile;
  recommendations?: OutfitRecommendation[];
  onCompare?: (outfitIds: string[]) => void;
  onSaveLook?: (outfitId: string) => void;
  onTryNext?: () => void;
}

// Mock data
const MOCK_RECOMMENDATIONS: OutfitRecommendation[] = [
  {
    id: 'outfit-1',
    name: 'Executive Meeting',
    pieces: [
      { id: 'p1', name: 'Blazer', category: 'Jacket', color: 'Navy', size: 'M', image: '' },
      { id: 'p2', name: 'Trousers', category: 'Bottoms', color: 'Navy', size: 'M', image: '' },
      { id: 'p3', name: 'White Shirt', category: 'Top', color: 'White', size: 'M', image: '' },
    ],
    colors: ['Navy', 'White'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    matchScore: 98,
    image: '/images/outfit-1.jpg',
    thumbnail: '👔',
  },
  {
    id: 'outfit-2',
    name: 'Weekend Casual',
    pieces: [
      { id: 'p4', name: 'Denim Jacket', category: 'Jacket', color: 'Light Blue', size: 'M', image: '' },
      { id: 'p5', name: 'Jeans', category: 'Bottoms', color: 'Blue', size: 'M', image: '' },
      { id: 'p6', name: 'T-Shirt', category: 'Top', color: 'Cream', size: 'M', image: '' },
    ],
    colors: ['Blue', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    matchScore: 95,
    image: '/images/outfit-2.jpg',
    thumbnail: '👕',
  },
  {
    id: 'outfit-3',
    name: 'Elegant Evening',
    pieces: [
      { id: 'p7', name: 'Dress', category: 'Dress', color: 'Black', size: 'M', image: '' },
      { id: 'p8', name: 'Heels', category: 'Shoes', color: 'Black', size: 'M', image: '' },
    ],
    colors: ['Black'],
    sizes: ['XS', 'S', 'M', 'L'],
    matchScore: 96,
    image: '/images/outfit-3.jpg',
    thumbnail: '👗',
  },
  {
    id: 'outfit-4',
    name: 'Smart Casual',
    pieces: [
      { id: 'p9', name: 'Polo', category: 'Top', color: 'Gray', size: 'M', image: '' },
      { id: 'p10', name: 'Chinos', category: 'Bottoms', color: 'Khaki', size: 'M', image: '' },
    ],
    colors: ['Gray', 'Khaki'],
    sizes: ['S', 'M', 'L', 'XL'],
    matchScore: 92,
    image: '/images/outfit-4.jpg',
    thumbnail: '👔',
  },
  {
    id: 'outfit-5',
    name: 'Athleisure Vibes',
    pieces: [
      { id: 'p11', name: 'Joggers', category: 'Bottoms', color: 'Black', size: 'M', image: '' },
      { id: 'p12', name: 'Hoodie', category: 'Top', color: 'Charcoal', size: 'M', image: '' },
    ],
    colors: ['Black', 'Charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    matchScore: 91,
    image: '/images/outfit-5.jpg',
    thumbnail: '🏃',
  },
  {
    id: 'outfit-6',
    name: 'Summer Breeze',
    pieces: [
      { id: 'p13', name: 'Linen Shirt', category: 'Top', color: 'Beige', size: 'M', image: '' },
      { id: 'p14', name: 'Shorts', category: 'Bottoms', color: 'Beige', size: 'M', image: '' },
    ],
    colors: ['Beige', 'Cream'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    matchScore: 89,
    image: '/images/outfit-6.jpg',
    thumbnail: '☀️',
  },
  {
    id: 'outfit-7',
    name: 'Date Night Chic',
    pieces: [
      { id: 'p15', name: 'Blazer', category: 'Jacket', color: 'Burgundy', size: 'M', image: '' },
      { id: 'p16', name: 'Silk Blouse', category: 'Top', color: 'Gold', size: 'M', image: '' },
      { id: 'p17', name: 'Trousers', category: 'Bottoms', color: 'Burgundy', size: 'M', image: '' },
    ],
    colors: ['Burgundy', 'Gold'],
    sizes: ['XS', 'S', 'M', 'L'],
    matchScore: 94,
    image: '/images/outfit-7.jpg',
    thumbnail: '💃',
  },
  {
    id: 'outfit-8',
    name: 'Business Professional',
    pieces: [
      { id: 'p18', name: 'Blazer', category: 'Jacket', color: 'Charcoal', size: 'M', image: '' },
      { id: 'p19', name: 'Skirt', category: 'Bottoms', color: 'Charcoal', size: 'M', image: '' },
      { id: 'p20', name: 'Blouse', category: 'Top', color: 'Ivory', size: 'M', image: '' },
    ],
    colors: ['Charcoal', 'Ivory'],
    sizes: ['XS', 'S', 'M', 'L'],
    matchScore: 97,
    image: '/images/outfit-8.jpg',
    thumbnail: '💼',
  },
  {
    id: 'outfit-9',
    name: 'Minimalist Modern',
    pieces: [
      { id: 'p21', name: 'Turtleneck', category: 'Top', color: 'White', size: 'M', image: '' },
      { id: 'p22', name: 'Wide Leg Pants', category: 'Bottoms', color: 'Black', size: 'M', image: '' },
    ],
    colors: ['White', 'Black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    matchScore: 93,
    image: '/images/outfit-9.jpg',
    thumbnail: '◻️',
  },
  {
    id: 'outfit-10',
    name: 'Festival Ready',
    pieces: [
      { id: 'p23', name: 'Crop Top', category: 'Top', color: 'Multi', size: 'M', image: '' },
      { id: 'p24', name: 'High Waist Jeans', category: 'Bottoms', color: 'Blue', size: 'M', image: '' },
    ],
    colors: ['Multi', 'Blue'],
    sizes: ['XS', 'S', 'M', 'L'],
    matchScore: 88,
    image: '/images/outfit-10.jpg',
    thumbnail: '🎉',
  },
];

const MOCK_USER_PROFILE: UserProfile = {
  height: "5'10\"",
  bodyType: 'Athletic',
  recommendedSize: 'M',
  fitScore: 94,
  measurements: {
    chest: '38 in',
    waist: '32 in',
    hips: '40 in',
  },
};

export const RecommendationInterface: React.FC<RecommendationInterfaceProps> = ({
  userImage = 'https://images.unsplash.com/photo-1595777707802-41d339d4bda3?w=400&h=600&fit=crop',
  userProfile = MOCK_USER_PROFILE,
  recommendations = MOCK_RECOMMENDATIONS,
  onCompare,
  onSaveLook,
  onTryNext,
}) => {
  const [selectedOutfit, setSelectedOutfit] = useState(recommendations[0]);
  const [selectedSize, setSelectedSize] = useState(userProfile.recommendedSize);
  const [comparedOutfits, setComparedOutfits] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleOutfitSelect = (outfit: OutfitRecommendation) => {
    setSelectedOutfit(outfit);
    setSelectedSize(userProfile.recommendedSize);
  };

  const handleCompare = (outfitId: string) => {
    setComparedOutfits((prev) =>
      prev.includes(outfitId) ? prev.filter((id) => id !== outfitId) : [...prev, outfitId]
    );
  };

  return (
    <div className="recommendation-interface">
      {/* Header */}
      <header className="interface-header">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">👗</span>
            <span className="logo-text">Mirror</span>
          </div>
        </div>

        <div className="header-center">
          <h1 className="header-title">Your Perfect Fit</h1>
        </div>

        <div className="header-right">
          <button className="header-button settings-button" title="Settings">
            ⚙️
          </button>
          <button className="header-button help-button" title="Help">
            ❓
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="content-grid">
        {/* LEFT PANEL - User Details */}
        <aside className="left-panel">
          <div className="panel-section user-profile-section">
            <h3 className="section-title">Your Profile</h3>

            <div className="profile-card">
              <div className="profile-item">
                <span className="profile-label">Height</span>
                <span className="profile-value">{userProfile.height}</span>
              </div>

              <div className="profile-item">
                <span className="profile-label">Body Type</span>
                <span className="profile-value">{userProfile.bodyType}</span>
              </div>

              <div className="profile-item">
                <span className="profile-label">Recommended Size</span>
                <span className="profile-value profile-size">{userProfile.recommendedSize}</span>
              </div>

              {userProfile.measurements && (
                <>
                  <div className="divider"></div>

                  <div className="profile-item">
                    <span className="profile-label">Chest</span>
                    <span className="profile-value">{userProfile.measurements.chest}</span>
                  </div>

                  <div className="profile-item">
                    <span className="profile-label">Waist</span>
                    <span className="profile-value">{userProfile.measurements.waist}</span>
                  </div>

                  <div className="profile-item">
                    <span className="profile-label">Hips</span>
                    <span className="profile-value">{userProfile.measurements.hips}</span>
                  </div>
                </>
              )}
            </div>

            {/* Fit Score */}
            <div className="fit-score-section">
              <div className="fit-score-header">
                <span className="fit-score-label">Overall Fit Score</span>
                <span className="fit-score-value">{userProfile.fitScore}%</span>
              </div>
              <div className="fit-score-bar">
                <div className="fit-score-fill" style={{ width: `${userProfile.fitScore}%` }}></div>
              </div>
            </div>
          </div>

          {/* Current Outfit Details */}
          <div className="panel-section outfit-details-section">
            <h3 className="section-title">Selected Outfit</h3>

            <div className="outfit-details-card">
              <div className="outfit-details-name">{selectedOutfit.name}</div>

              <div className="match-badge" style={{ color: selectedOutfit.matchScore > 90 ? '#22c55e' : '#f59e0b' }}>
                {selectedOutfit.matchScore}% Match
              </div>

              <div className="size-selector">
                <label className="size-label">Select Size:</label>
                <div className="size-options">
                  {selectedOutfit.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-button ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pieces-list">
                <div className="pieces-label">Clothing Pieces:</div>
                {selectedOutfit.pieces.map((piece) => (
                  <div key={piece.id} className="piece-item">
                    <span className="piece-name">{piece.name}</span>
                    <span className="piece-color">{piece.color}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* CENTER - Mirror Display */}
        <main className="center-mirror">
          <div className="mirror-frame">
            <div className="mirror-viewport">
              {/* User Image */}
              <img src={userImage} alt="User in mirror" className="mirror-image" />

              {/* Clothing Overlay */}
              <div className="clothing-overlay">
                <div className="outfit-display">
                  <div className="clothing-thumbnail">{selectedOutfit.thumbnail}</div>
                  <div className="clothing-info-overlay">
                    <div className="clothing-name-overlay">{selectedOutfit.name}</div>
                    <div className="clothing-size-overlay">Size: {selectedSize}</div>
                  </div>
                </div>
              </div>

              {/* Mirror Status Indicator */}
              <div className="mirror-status">
                <div className="status-dot"></div>
                <span>Live Analysis</span>
              </div>
            </div>

            {/* Mirror Frame Decorations */}
            <div className="mirror-corner mirror-corner-tl"></div>
            <div className="mirror-corner mirror-corner-tr"></div>
            <div className="mirror-corner mirror-corner-bl"></div>
            <div className="mirror-corner mirror-corner-br"></div>
          </div>
        </main>

        {/* RIGHT PANEL - Recommendations */}
        <aside className="right-panel">
          <div className="recommendations-header">
            <h3 className="section-title">AI Recommendations</h3>
            <span className="rec-count">{recommendations.length}</span>
          </div>

          <div className="recommendations-list">
            {recommendations.map((outfit) => (
              <div
                key={outfit.id}
                className={`recommendation-card ${selectedOutfit.id === outfit.id ? 'selected' : ''} ${
                  comparedOutfits.includes(outfit.id) ? 'compared' : ''
                }`}
                onClick={() => handleOutfitSelect(outfit)}
              >
                {/* Card Header */}
                <div className="card-header">
                  <span className="outfit-icon">{outfit.thumbnail}</span>
                  <span className="outfit-title">{outfit.name}</span>
                </div>

                {/* Match Badge */}
                <div className="card-match-badge">{outfit.matchScore}%</div>

                {/* Color Palette */}
                <div className="color-palette">
                  {outfit.colors.slice(0, 3).map((color, idx) => (
                    <div
                      key={idx}
                      className="color-dot"
                      title={color}
                      style={{
                        backgroundColor: color === 'Navy' ? '#001f3f' : 
                                       color === 'White' ? '#ffffff' : 
                                       color === 'Light Blue' ? '#87ceeb' :
                                       color === 'Blue' ? '#0066cc' :
                                       color === 'Cream' ? '#fffdd0' :
                                       color === 'Black' ? '#000000' :
                                       color === 'Gray' ? '#808080' :
                                       color === 'Khaki' ? '#f0e68c' :
                                       color === 'Charcoal' ? '#36454f' :
                                       color === 'Beige' ? '#f5f5dc' :
                                       color === 'Burgundy' ? '#800020' :
                                       color === 'Gold' ? '#ffd700' :
                                       color === 'Ivory' ? '#fffff0' :
                                       color === 'Multi' ? '#ff69b4' :
                                       '#c9a876',
                      }}
                    ></div>
                  ))}
                </div>

                {/* Sizes */}
                <div className="sizes-info">
                  <span className="sizes-label">Sizes:</span>
                  <span className="sizes-text">{outfit.sizes.slice(0, 3).join(', ')}</span>
                </div>

                {/* Card Footer - Actions */}
                <div className="card-footer">
                  <button
                    className="compare-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCompare(outfit.id);
                    }}
                    title="Compare outfit"
                  >
                    ↔️
                  </button>
                  <button
                    className="save-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSaveLook?.(outfit.id);
                    }}
                    title="Save outfit"
                  >
                    ❤️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Bottom Action Bar */}
      <footer className="interface-footer">
        <div className="footer-left">
          <button className="action-button secondary" onClick={() => setShowComparison(!showComparison)}>
            Compare ({comparedOutfits.length})
          </button>
        </div>

        <div className="footer-center">
          <div className="outfit-info">
            <span className="current-outfit">{selectedOutfit.name}</span>
            <span className="divider">•</span>
            <span className="current-size">Size {selectedSize}</span>
          </div>
        </div>

        <div className="footer-right">
          <button className="action-button secondary" onClick={onTryNext}>
            Try Next →
          </button>
          <button className="action-button primary" onClick={() => onSaveLook?.(selectedOutfit.id)}>
            Save Look
          </button>
        </div>
      </footer>
    </div>
  );
};

export default RecommendationInterface;
