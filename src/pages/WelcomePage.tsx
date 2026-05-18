import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useMirrorStore, Gender } from '@store/mirrorStore'

// ── SVG Icons ──────────────────────────────────────────────────
const MaleIcon = () => (
  <svg viewBox="0 0 80 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="18" r="14" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M14 52 L26 38 L40 44 L54 38 L66 52 L62 110 L18 110Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M26 38 L40 54 L54 38" stroke="currentColor" strokeWidth="1.2" fill="none"/>
    <path d="M18 110 L14 140 L36 140 L40 122 L44 140 L66 140 L62 110Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M14 52 L6 72 L18 76 L26 52" stroke="currentColor" strokeWidth="1.2" fill="none"/>
    <path d="M66 52 L74 72 L62 76 L54 52" stroke="currentColor" strokeWidth="1.2" fill="none"/>
  </svg>
)

const FemaleIcon = () => (
  <svg viewBox="0 0 80 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <circle cx="40" cy="16" r="13" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M28 34 L22 52 Q20 62 26 66 L54 66 Q60 62 58 52 L52 34" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M26 66 Q16 90 8 150 L36 150 L40 118 L44 150 L72 150 Q64 90 54 66Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M34 29 L34 38 M46 29 L46 38" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M22 42 L10 72 L20 76 L30 48" stroke="currentColor" strokeWidth="1.2" fill="none"/>
    <path d="M58 42 L70 72 L60 76 L50 48" stroke="currentColor" strokeWidth="1.2" fill="none"/>
  </svg>
)

// ── Category SVG Icons ──────────────────────────────────────────
const icons: Record<string, JSX.Element> = {
  suits: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 6l6 6 6-4 6 4 6-6v28H8z"/><path d="M14 12l6 8 6-8"/></svg>,
  shirts: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 10l8-4 6 5 6-5 8 4-4 6h-4v18H14V16h-4z"/></svg>,
  trousers: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 8h24v8l-6 24h-4l-2-14-2 14h-4L8 16z"/></svg>,
  outerwear: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 8l8-3 6 5 6-5 8 3-3 8h-4v18H10V16H6z"/><path d="M17 10v12"/></svg>,
  footwear: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 28c0 0 4-14 12-14h4l8 6v4H6z"/><path d="M6 28h28v4H6z"/></svg>,
  accessories: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="20" cy="20" r="10"/><circle cx="20" cy="20" r="6"/><rect x="8" y="18" width="4" height="4" rx="1"/><rect x="28" y="18" width="4" height="4" rx="1"/></svg>,
  dresses: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M16 4h8l4 10-4 4H16l-4-4z"/><path d="M12 18l-6 18h28l-6-18"/></svg>,
  tops: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M8 10l7-4 5 5 5-5 7 4-4 6h-3v18H15V16h-3z"/></svg>,
  bottoms: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M10 8h20v8l-5 22h-4l-1-12-1 12h-4L10 16z"/></svg>,
  bags: <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="8" y="14" width="24" height="20" rx="3"/><path d="M14 14v-4a6 6 0 0112 0v4"/></svg>,
}

interface CategoryItem { id: string; label: string; sub: string; iconKey: string }

const CATEGORIES: Record<Gender, CategoryItem[]> = {
  male: [
    { id: 'menswear',    label: 'SUITS',       sub: 'Formal & Business', iconKey: 'suits' },
    { id: 'tops',        label: 'SHIRTS',      sub: 'Casual & Formal',   iconKey: 'shirts' },
    { id: 'bottoms',     label: 'TROUSERS',    sub: 'Chinos & Denim',    iconKey: 'trousers' },
    { id: 'outerwear',   label: 'OUTERWEAR',   sub: 'Jackets & Coats',   iconKey: 'outerwear' },
    { id: 'shoes',       label: 'FOOTWEAR',    sub: 'Dress & Casual',    iconKey: 'footwear' },
    { id: 'accessories', label: 'ACCESSORIES', sub: 'Watches & Belts',   iconKey: 'accessories' },
  ],
  female: [
    { id: 'dresses',     label: 'DRESSES',     sub: 'Gowns & Casual',   iconKey: 'dresses' },
    { id: 'tops',        label: 'TOPS',        sub: 'Blouses & Tees',   iconKey: 'tops' },
    { id: 'bottoms',     label: 'BOTTOMS',     sub: 'Skirts & Pants',   iconKey: 'bottoms' },
    { id: 'outerwear',   label: 'OUTERWEAR',   sub: 'Jackets & Coats',  iconKey: 'outerwear' },
    { id: 'shoes',       label: 'FOOTWEAR',    sub: 'Heels & Flats',    iconKey: 'footwear' },
    { id: 'accessories', label: 'ACCESSORIES', sub: 'Bags & Jewelry',   iconKey: 'bags' },
  ],
}

// ── Animation Variants ─────────────────────────────────────────
const pageVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:  (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }),
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  show:   { y: 0,  opacity: 1, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
}

// ── Gender Card ────────────────────────────────────────────────
interface GenderCardProps {
  gender: Gender
  onClick: () => void
}

function GenderCard({ gender, onClick }: GenderCardProps) {
  const isMale = gender === 'male'

  const glowColor   = isMale ? 'rgba(99,179,237,0.55)'  : 'rgba(212,175,55,0.55)'
  const borderColor = isMale ? 'rgba(99,179,237,0.35)'  : 'rgba(212,175,55,0.35)'
  const bgGradient  = isMale
    ? 'linear-gradient(160deg,#0d1117 0%,#111827 50%,#0f1f40 100%)'
    : 'linear-gradient(160deg,#110d1a 0%,#1e1228 50%,#2a1040 100%)'
  const iconColor   = isMale ? '#93c5fd' : '#fbbf24'
  const labelColor  = isMale ? '#bfdbfe' : '#fde68a'

  return (
    <motion.button
      id={`gender-card-${gender}`}
      variants={itemVariants}
      onClick={onClick}
      whileHover="hover"
      initial="rest"
      animate="rest"
      style={{ background: bgGradient, border: `1.5px solid ${borderColor}` }}
      className="relative flex-1 max-w-[42vw] h-[62vh] rounded-3xl cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-6 group select-none"
    >
      {/* Glow layer */}
      <motion.div
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.35 }}
        style={{ boxShadow: `0 0 80px 20px ${glowColor}`, position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none' }}
      />

      {/* Scale on hover */}
      <motion.div
        variants={{ rest: { scale: 1 }, hover: { scale: 1.035 } }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        className="flex flex-col items-center gap-6 z-10 w-full px-8"
      >
        {/* Silhouette */}
        <div style={{ color: iconColor, width: 140, height: 200 }}>
          {isMale ? <MaleIcon /> : <FemaleIcon />}
        </div>

        {/* Divider line */}
        <motion.div
          variants={{ rest: { width: '40%', opacity: 0.3 }, hover: { width: '70%', opacity: 0.8 } }}
          transition={{ duration: 0.4 }}
          style={{ height: 1, background: `linear-gradient(90deg, transparent, ${iconColor}, transparent)` }}
        />

        {/* Label */}
        <div className="text-center">
          <p style={{ color: labelColor, fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.35em', fontSize: 28, fontWeight: 600 }}>
            {isMale ? 'MALE' : 'FEMALE'}
          </p>
          <p style={{ color: 'rgba(255,255,255,0.45)', letterSpacing: '0.15em', fontSize: 13, marginTop: 8 }}>
            {isMale ? "Men's Collection" : "Women's Collection"}
          </p>
        </div>

        {/* Touch hint */}
        <motion.p
          variants={{ rest: { opacity: 0, y: 6 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3 }}
          style={{ color: iconColor, fontSize: 12, letterSpacing: '0.2em', fontFamily: 'Montserrat, sans-serif' }}
        >
          TOUCH TO ENTER →
        </motion.p>
      </motion.div>

      {/* Corner accent */}
      <div style={{ position: 'absolute', top: 20, right: 20, width: 6, height: 6, borderRadius: '50%', background: iconColor, opacity: 0.6 }} />
      <div style={{ position: 'absolute', top: 20, left: 20, width: 6, height: 6, borderRadius: '50%', background: iconColor, opacity: 0.6 }} />
    </motion.button>
  )
}

// ── Category Card ──────────────────────────────────────────────
interface CategoryCardProps {
  item: CategoryItem
  gender: Gender
  onClick: () => void
  index: number
}

function CategoryCard({ item, gender, onClick, index }: CategoryCardProps) {
  const isMale      = gender === 'male'
  const accentColor = isMale ? '#93c5fd' : '#fbbf24'
  const glowColor   = isMale ? 'rgba(99,179,237,0.4)' : 'rgba(212,175,55,0.4)'

  return (
    <motion.button
      id={`category-card-${item.id}`}
      key={item.id}
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover="hover"
      onClick={onClick}
      style={{
        background: 'linear-gradient(145deg,rgba(255,255,255,0.04) 0%,rgba(255,255,255,0.02) 100%)',
        border: `1px solid rgba(255,255,255,0.1)`,
        backdropFilter: 'blur(12px)',
      }}
      className="relative rounded-2xl cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-3 p-6 group select-none"
    >
      {/* hover glow */}
      <motion.div
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        style={{ boxShadow: `0 0 40px 10px ${glowColor}`, position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none' }}
      />
      <motion.div
        variants={{ rest: { borderColor: 'rgba(255,255,255,0.1)' }, hover: { borderColor: accentColor } }}
        transition={{ duration: 0.3 }}
        style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', border: '1.5px solid transparent', pointerEvents: 'none' }}
        className="group-hover:border-current"
      />

      <motion.div
        variants={{ rest: { scale: 1 }, hover: { scale: 1.1 } }}
        transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ color: accentColor, width: 48, height: 48 }}
      >
        {icons[item.iconKey]}
      </motion.div>

      <div className="text-center z-10">
        <p style={{ color: '#e5e7eb', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.18em', fontSize: 13, fontWeight: 600 }}>
          {item.label}
        </p>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, marginTop: 4, letterSpacing: '0.08em' }}>
          {item.sub}
        </p>
      </div>
    </motion.button>
  )
}

// ── Main Page ──────────────────────────────────────────────────
export default function WelcomePage() {
  const navigate = useNavigate()
  const { setGender, setCategory } = useMirrorStore()

  const [step,      setStep]      = useState<'gender' | 'category'>('gender')
  const [gender,    setLocalGender] = useState<Gender | null>(null)
  const [direction, setDirection] = useState(1)

  function handleGenderSelect(g: Gender) {
    setGender(g)
    setLocalGender(g)
    setDirection(1)
    setStep('category')
  }

  function handleCategorySelect(categoryId: string) {
    setCategory(categoryId)
    navigate(`/tryon/${categoryId}`)
  }

  function handleBack() {
    setDirection(-1)
    setStep('gender')
  }

  const categories = gender ? CATEGORIES[gender] : []
  const isMale     = gender === 'male'
  const accentColor = isMale ? '#93c5fd' : '#fbbf24'

  return (
    <div
      id="welcome-page"
      style={{
        width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative',
        background: 'radial-gradient(ellipse 120% 90% at 50% 0%, #0d1020 0%, #050508 60%, #000 100%)',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '15%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(99,179,237,0.06) 0%,transparent 70%)', filter: 'blur(40px)' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '15%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(212,175,55,0.06) 0%,transparent 70%)', filter: 'blur(40px)' }} />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 flex items-center justify-between px-12 pt-8 pb-4"
      >
        <div>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: '0.4em', fontFamily: 'Montserrat, sans-serif' }}>
            POWERED BY AI
          </p>
          <h1 style={{ color: '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: 20, fontWeight: 600, letterSpacing: '0.15em', margin: 0 }}>
            SMART FASHION MIRROR
          </h1>
        </div>

        {/* Thin gold accent line */}
        <div style={{ flex: 1, height: 1, margin: '0 32px', background: 'linear-gradient(90deg, rgba(255,255,255,0.08), rgba(212,175,55,0.3), rgba(255,255,255,0.08))' }} />

        <div style={{ textAlign: 'right' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: '0.4em', fontFamily: 'Montserrat, sans-serif', margin: 0 }}>
            LUXURY RETAIL EXPERIENCE
          </p>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="relative z-10 overflow-hidden" style={{ height: 'calc(100vh - 100px)' }}>
        <AnimatePresence mode="wait" custom={direction}>
          {/* ── GENDER STEP ── */}
          {step === 'gender' && (
            <motion.div
              key="gender"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 flex flex-col items-center justify-center px-12"
            >
              {/* Title */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="text-center mb-12"
              >
                <motion.p variants={itemVariants} style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, letterSpacing: '0.5em', fontFamily: 'Montserrat, sans-serif', marginBottom: 12 }}>
                  STEP 01 / 02
                </motion.p>
                <motion.h2 variants={itemVariants} style={{ color: '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: 38, fontWeight: 600, letterSpacing: '0.05em', margin: 0 }}>
                  Select Your Style
                </motion.h2>
                <motion.p variants={itemVariants} style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15, marginTop: 10, letterSpacing: '0.1em' }}>
                  Choose your preference to begin the experience
                </motion.p>
              </motion.div>

              {/* Cards */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex gap-8 w-full justify-center"
              >
                <GenderCard gender="male"   onClick={() => handleGenderSelect('male')} />
                <GenderCard gender="female" onClick={() => handleGenderSelect('female')} />
              </motion.div>

              {/* Footer hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12, letterSpacing: '0.25em', marginTop: 32, fontFamily: 'Montserrat, sans-serif' }}
              >
                TOUCH A PANEL TO BEGIN YOUR JOURNEY
              </motion.p>
            </motion.div>
          )}

          {/* ── CATEGORY STEP ── */}
          {step === 'category' && gender && (
            <motion.div
              key="category"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 flex flex-col px-12 pt-6"
            >
              {/* Step header */}
              <div className="flex items-center gap-6 mb-8">
                <motion.button
                  id="back-to-gender"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  onClick={handleBack}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px 20px', fontSize: 13, letterSpacing: '0.15em', fontFamily: 'Montserrat, sans-serif', cursor: 'pointer' }}
                >
                  ← BACK
                </motion.button>

                <div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, letterSpacing: '0.4em', fontFamily: 'Montserrat, sans-serif', marginBottom: 4 }}
                  >
                    STEP 02 / 02  ·  {isMale ? 'MALE' : 'FEMALE'}
                  </motion.p>
                  <motion.h2
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.5 }}
                    style={{ color: '#fff', fontFamily: 'Montserrat, sans-serif', fontSize: 32, fontWeight: 600, letterSpacing: '0.05em', margin: 0 }}
                  >
                    What are you looking for?
                  </motion.h2>
                </div>

                {/* Gender badge */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  style={{ marginLeft: 'auto', background: `linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))`, border: `1px solid ${accentColor}40`, borderRadius: 16, padding: '12px 24px', textAlign: 'center' }}
                >
                  <p style={{ color: accentColor, fontFamily: 'Montserrat, sans-serif', fontSize: 13, letterSpacing: '0.25em', fontWeight: 600 }}>
                    {isMale ? '♂ MENSWEAR' : '♀ WOMENSWEAR'}
                  </p>
                </motion.div>
              </div>

              {/* Category grid */}
              <div
                className="grid gap-5 flex-1"
                style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 1fr)', maxHeight: 'calc(100vh - 280px)' }}
              >
                {categories.map((cat, i) => (
                  <CategoryCard
                    key={cat.id}
                    item={cat}
                    gender={gender}
                    index={i}
                    onClick={() => handleCategorySelect(cat.id)}
                  />
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, letterSpacing: '0.25em', textAlign: 'center', padding: '16px 0', fontFamily: 'Montserrat, sans-serif' }}
              >
                TOUCH A CATEGORY TO EXPLORE THE COLLECTION
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
