import { useState, useEffect, useRef, useCallback } from 'react'
import { ShinkansenTrain } from './components/ShinkansenTrain'
import { playDeparture, startRunning, playArrival } from './audio'

// ----------------------------------------------------------------
// 定数
// ----------------------------------------------------------------
const SCREENS = {
  START: 'start',
  RUNNING: 'running',
  FINISH: 'finish',
}

const TIME_OPTIONS = [
  { minutes: 1,  label: '1ぷん',  color: 'from-emerald-400 to-emerald-500' },
  { minutes: 3,  label: '3ぷん',  color: 'from-sky-400 to-sky-500' },
  { minutes: 5,  label: '5ぷん',  color: 'from-amber-400 to-amber-500' },
  { minutes: 10, label: '10ぷん', color: 'from-rose-400 to-rose-500' },
]

// ----------------------------------------------------------------
// StartScreen
// ----------------------------------------------------------------
function StartScreen({ onSelect }) {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-gradient-to-b from-sky-light to-sky-medium p-4 sm:p-6">
      {/* タイトル＆新幹線 */}
      <div className="text-center mb-6 sm:mb-10">
        <h1 className="text-3xl sm:text-5xl font-bold text-train-blue mb-2 tracking-tight">
          ミッション・ライナー
        </h1>
        <div className="flex justify-center mb-4">
          <ShinkansenTrain className="w-40 sm:w-56 h-auto" />
        </div>
        <p className="text-xl sm:text-3xl font-bold text-foreground">
          なんぷんに する？
        </p>
      </div>

      {/* 時間選択ボタン */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 w-full max-w-md px-2">
        {TIME_OPTIONS.map(({ minutes, label, color }) => (
          <button
            key={minutes}
            onClick={() => onSelect(minutes)}
            aria-label={`${minutes}分のタイマーを開始`}
            className={`
              relative overflow-hidden
              bg-gradient-to-br ${color}
              text-white font-bold
              text-2xl sm:text-4xl
              py-6 sm:py-10 px-4 sm:px-6
              rounded-2xl sm:rounded-3xl
              shadow-lg hover:shadow-xl
              transform hover:scale-105 active:scale-95
              transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-white/50
              select-none
            `}
          >
            <span className="relative z-10">{label}</span>
            {/* シャイン効果 */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-white/40 opacity-50 pointer-events-none" />
          </button>
        ))}
      </div>

      <p className="mt-6 sm:mt-10 text-sm sm:text-base text-muted-foreground text-center">
        ボタンをおして しゅっぱつ！
      </p>
    </div>
  )
}

// ----------------------------------------------------------------
// RunningScreen
// ----------------------------------------------------------------
function RunningScreen({ durationMs, startTime, onFinish }) {
  const [progress, setProgress] = useState(0) // 0.0 〜 1.0
  const rafRef = useRef(null)
  const finishedRef = useRef(false)

  // Dateベースのタイマー（バックグラウンド対応）
  const tick = useCallback(() => {
    const elapsed = Date.now() - startTime
    const p = Math.min(elapsed / durationMs, 1)
    setProgress(p)
    if (p < 1) {
      rafRef.current = requestAnimationFrame(tick)
    } else if (!finishedRef.current) {
      finishedRef.current = true
      onFinish()
    }
  }, [startTime, durationMs, onFinish])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick])

  // visibilitychange で復帰時に即再チェック
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [tick])

  // 残り時間の計算（表示用）
  const remainingMs = Math.max(0, durationMs - progress * durationMs)
  const remainingMin = Math.floor(remainingMs / 60000)
  const remainingSec = Math.floor((remainingMs % 60000) / 1000)

  return (
    <div className="min-h-dvh flex flex-col bg-gradient-to-b from-sky-300 via-sky-400 to-sky-500 overflow-hidden relative">
      {/* 雲（浮遊アニメーション） */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[10%]"
          style={{
            left: `${10 + progress * 30}%`,
            animation: 'float 20s ease-in-out infinite',
          }}
        >
          <Cloud size="lg" />
        </div>
        <div
          className="absolute top-[25%]"
          style={{
            left: `${60 - progress * 20}%`,
            animation: 'float 15s ease-in-out infinite reverse',
          }}
        >
          <Cloud size="md" />
        </div>
        <div
          className="absolute top-[5%]"
          style={{
            left: `${80 - progress * 40}%`,
            animation: 'float 25s ease-in-out infinite',
          }}
        >
          <Cloud size="sm" />
        </div>
      </div>

      {/* ステータス表示 */}
      <div className="relative z-10 text-center pt-8 sm:pt-12 px-4">
        <h2 className="text-2xl sm:text-4xl font-bold text-white drop-shadow-lg mb-2">
          うんこうちゅう...
        </h2>
        <p className="text-lg sm:text-2xl text-white/90 drop-shadow">
          あと {remainingMin > 0 ? `${remainingMin}ふん` : ''}
          {remainingSec}びょう
        </p>
      </div>

      {/* メインアニメーションエリア */}
      <div className="flex-1 flex flex-col justify-end relative">
        {/* 山のシルエット */}
        <div className="absolute bottom-[25%] left-0 right-0">
          <svg viewBox="0 0 400 100" className="w-full h-auto" preserveAspectRatio="none">
            <path d="M0 100 L50 40 L100 80 L150 30 L200 70 L250 20 L300 60 L350 35 L400 100 Z" fill="#6ee7b7" opacity="0.6" />
            <path d="M0 100 L80 50 L150 90 L200 55 L280 85 L350 45 L400 100 Z" fill="#34d399" opacity="0.8" />
          </svg>
        </div>

        {/* 線路エリア */}
        <div className="relative h-36 sm:h-48">
          {/* 草 */}
          <div className="absolute bottom-12 sm:bottom-16 left-0 right-0 h-8 sm:h-12 bg-gradient-to-t from-grass-green to-emerald-400" />
          {/* 砂利 */}
          <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 h-6 sm:h-8 bg-gradient-to-t from-stone-400 to-stone-300" />
          {/* レール */}
          <div className="absolute bottom-8 sm:bottom-12 left-0 right-0 h-[3px] bg-gray-600" />
          <div className="absolute bottom-5 sm:bottom-8  left-0 right-0 h-[3px] bg-gray-600" />
          {/* 枕木 */}
          <div className="absolute bottom-5 sm:bottom-8 left-0 right-0 flex justify-between px-2">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="w-1 h-4 sm:h-5 bg-track-brown" />
            ))}
          </div>

          {/* 新幹線（進捗に応じて移動） */}
          <div
            className="absolute bottom-10 sm:bottom-14"
            style={{
              left: `${-10 + progress * 100}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <ShinkansenTrain className="w-32 sm:w-48 h-auto drop-shadow-xl" />
          </div>

          {/* スタートポール */}
          <div className="absolute bottom-0 left-4 flex flex-col items-center">
            <div className="w-2 h-12 sm:h-16 bg-red-500 rounded-full" />
            <span className="text-xs sm:text-sm font-bold text-white bg-red-500 px-2 py-1 rounded mt-1">
              スタート
            </span>
          </div>
          {/* ゴールポール */}
          <div className="absolute bottom-0 right-4 flex flex-col items-center">
            <div className="w-2 h-12 sm:h-16 bg-green-500 rounded-full" />
            <span className="text-xs sm:text-sm font-bold text-white bg-green-500 px-2 py-1 rounded mt-1">
              ゴール
            </span>
          </div>
        </div>
      </div>

      {/* 進捗バー */}
      <div className="relative z-10 p-4 sm:p-6">
        <div className="h-3 sm:h-4 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
            style={{ width: `${progress * 100}%`, transition: 'none' }}
          />
        </div>
      </div>
    </div>
  )
}

// 雲コンポーネント
function Cloud({ size }) {
  const sizeClasses = { sm: 'w-16 h-8', md: 'w-24 h-12', lg: 'w-32 h-16' }
  return (
    <svg viewBox="0 0 100 50" className={`${sizeClasses[size]} text-white/80`}>
      <ellipse cx="30" cy="35" rx="25" ry="15" fill="currentColor" />
      <ellipse cx="55" cy="30" rx="20" ry="18" fill="currentColor" />
      <ellipse cx="75" cy="35" rx="22" ry="14" fill="currentColor" />
      <ellipse cx="45" cy="22" rx="18" ry="14" fill="currentColor" />
    </svg>
  )
}

// ----------------------------------------------------------------
// FinishScreen
// ----------------------------------------------------------------
function FinishScreen({ onReset }) {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-gradient-to-b from-success-gold via-amber-400 to-orange-400 p-4 sm:p-6 relative overflow-hidden">
      {/* 紙吹雪 */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 50 }).map((_, i) => (
            <ConfettiPiece key={i} index={i} />
          ))}
        </div>
      )}

      <div className="relative z-10 text-center">
        {/* 星 */}
        <div className="relative mb-4 sm:mb-6">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-40 h-40 sm:w-56 sm:h-56 bg-white/30 rounded-full animate-ping" />
          </div>
          <span className="relative text-6xl sm:text-8xl animate-bounce inline-block">⭐</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 drop-shadow-lg animate-pulse">
          とうちゃく！
        </h1>
        <p className="text-2xl sm:text-4xl font-bold text-white mb-2 drop-shadow">
          おめでとう！
        </p>

        <div className="flex justify-center my-6 sm:my-8">
          <ShinkansenTrain className="w-48 sm:w-72 h-auto drop-shadow-2xl" />
        </div>

        <p className="text-lg sm:text-2xl text-white/90 mb-8 sm:mb-12 drop-shadow">
          つぎの ミッションへ しゅっぱつ！
        </p>

        <button
          onClick={onReset}
          aria-label="もう一度タイマーを開始"
          className="
            bg-white text-amber-600
            font-bold text-2xl sm:text-4xl
            py-5 sm:py-8 px-10 sm:px-16
            rounded-full
            shadow-2xl
            transform hover:scale-105 active:scale-95
            transition-all duration-200
            focus:outline-none focus:ring-4 focus:ring-white/50
            select-none
          "
        >
          もういちど
        </button>
      </div>
    </div>
  )
}

// 紙吹雪ピース
function ConfettiPiece({ index }) {
  const colors = ['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899']
  const color = colors[index % colors.length]
  const left = (index * 2.1) % 100      // Math.random()をやめてindex由来の決定的な値に
  const delay = (index * 0.07) % 2
  const duration = 2 + (index * 0.06) % 3
  const size = 8 + (index % 12)
  const round = index % 2 === 0

  return (
    <div
      className="absolute"
      style={{
        left: `${left}%`,
        top: '-20px',
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: round ? '50%' : '2px',
        animation: `fall ${duration}s linear ${delay}s forwards`,
      }}
    />
  )
}

// ----------------------------------------------------------------
// Wake Lock Hook
// ----------------------------------------------------------------
function useWakeLock(active) {
  const wakeLockRef = useRef(null)

  useEffect(() => {
    if (!active) {
      wakeLockRef.current?.release().catch(() => {})
      wakeLockRef.current = null
      return
    }

    const acquire = async () => {
      if (!('wakeLock' in navigator)) return
      try {
        wakeLockRef.current = await navigator.wakeLock.request('screen')
      } catch {
        // フォールバック: 取得失敗時もタイマーは正常動作
      }
    }

    acquire()

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') acquire()
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      wakeLockRef.current?.release().catch(() => {})
      wakeLockRef.current = null
    }
  }, [active])
}

// ----------------------------------------------------------------
// App（画面状態管理）
// ----------------------------------------------------------------
export default function App() {
  const [screen, setScreen] = useState(SCREENS.START)
  const [durationMs, setDurationMs] = useState(0)
  const [startTime, setStartTime] = useState(0)
  // 走行音の停止関数を保持（多重再生防止）
  const stopRunningRef = useRef(null)

  useWakeLock(screen === SCREENS.RUNNING)

  const handleSelect = (minutes) => {
    // 念のため前の走行音を停止してから開始
    stopRunningRef.current?.()
    playDeparture()
    stopRunningRef.current = startRunning()
    setDurationMs(minutes * 60 * 1000)
    setStartTime(Date.now())
    setScreen(SCREENS.RUNNING)
  }

  const handleFinish = useCallback(() => {
    stopRunningRef.current?.()
    stopRunningRef.current = null
    playArrival()
    setScreen(SCREENS.FINISH)
  }, [])

  const handleReset = () => {
    // 万が一走行音が残っていれば停止
    stopRunningRef.current?.()
    stopRunningRef.current = null
    setScreen(SCREENS.START)
  }

  return (
    <>
      {screen === SCREENS.START && <StartScreen onSelect={handleSelect} />}
      {screen === SCREENS.RUNNING && (
        <RunningScreen
          key={startTime}
          durationMs={durationMs}
          startTime={startTime}
          onFinish={handleFinish}
        />
      )}
      {screen === SCREENS.FINISH && <FinishScreen onReset={handleReset} />}
    </>
  )
}
