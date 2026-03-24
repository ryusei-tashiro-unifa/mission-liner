/**
 * Mission Liner — 音声ユーティリティ (Web Audio API)
 *
 * - 外部依存なし
 * - AudioContext はシングルトン（遅延初期化）
 * - 全処理を try/catch で囲み、再生不可環境では無音でフォールバック
 */

let ctx = null

/** AudioContext をシングルトンで取得（ユーザー操作後に呼ぶこと） */
function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
  return ctx
}

/**
 * 単音を鳴らすヘルパー
 * @param {number} freq      周波数 (Hz)
 * @param {number} start     AudioContext の時刻 (ctx.currentTime 基準)
 * @param {number} duration  発音時間 (秒)
 * @param {number} volume    音量 0.0〜1.0
 * @param {string} type      OscillatorType ('sine'|'square'|'triangle'|'sawtooth')
 */
function playTone(freq, start, duration, volume = 0.3, type = 'sine') {
  const ac = getCtx()
  if (!ac) return

  const osc = ac.createOscillator()
  const gain = ac.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, start)

  // アタック・リリースで音が硬くならないようにする
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(volume, start + 0.02)
  gain.gain.setValueAtTime(volume, start + duration - 0.03)
  gain.gain.linearRampToValueAtTime(0, start + duration)

  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(start)
  osc.stop(start + duration)
}

// ----------------------------------------------------------------
// 出発合図（ユーザー操作起点で呼ぶ）
// ----------------------------------------------------------------
/**
 * タイマー開始ボタンのタップ直後に呼ぶ。
 * C4 → E4 → G4 の3音上昇ファンファーレ（計0.5秒）
 */
export function playDeparture() {
  try {
    const ac = getCtx()
    if (!ac) return
    const t = ac.currentTime
    playTone(261.63, t,        0.18, 0.25, 'sine') // C4
    playTone(329.63, t + 0.18, 0.18, 0.25, 'sine') // E4
    playTone(392.00, t + 0.36, 0.22, 0.30, 'sine') // G4
  } catch {
    // 再生不可環境では無音でスキップ
  }
}

// ----------------------------------------------------------------
// 走行音（Running 画面中にループ再生）
// ----------------------------------------------------------------
/**
 * Running 画面のマウント時に呼ぶ。
 * レールのジョイント音を模した低音クリック（約3Hz）をループ。
 * @returns {() => void} 停止関数。アンマウント時・Finish 遷移時に呼ぶ
 */
export function startRunning() {
  let stopped = false
  let timeoutId = null

  const scheduleClick = () => {
    if (stopped) return
    try {
      const ac = getCtx()
      if (!ac) return

      const t = ac.currentTime

      // レールのジョイント音：スマホスピーカーで聴こえる中音域 + 適切な音量
      const osc = ac.createOscillator()
      const gain = ac.createGain()
      osc.type = 'square'                                   // 倍音豊富で小スピーカーでも聴こえやすい
      osc.frequency.setValueAtTime(200, t)
      osc.frequency.exponentialRampToValueAtTime(100, t + 0.10)
      gain.gain.setValueAtTime(0.18, t)                    // 音量を0.04→0.18に増大
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18) // 減衰時間を0.08s→0.18sに延長
      osc.connect(gain)
      gain.connect(ac.destination)
      osc.start(t)
      osc.stop(t + 0.20)
    } catch {
      // 無音フォールバック
    }

    // 約330ms間隔（≒3Hz）で繰り返す
    timeoutId = setTimeout(scheduleClick, 330)
  }

  scheduleClick()

  return () => {
    stopped = true
    if (timeoutId !== null) clearTimeout(timeoutId)
  }
}

// ----------------------------------------------------------------
// 到着メロディ（Finish 遷移時に呼ぶ）
// ----------------------------------------------------------------
/**
 * Finish 画面のマウント時に呼ぶ。
 * C4→E4→G4→C5→E5 の明るい上昇メロディ（計1.4秒）
 */
export function playArrival() {
  try {
    const ac = getCtx()
    if (!ac) return
    const t = ac.currentTime

    // 音符: [周波数, 開始オフセット(秒), 長さ(秒), 音量]
    const notes = [
      [261.63, 0.00, 0.22, 0.20], // C4
      [329.63, 0.22, 0.22, 0.22], // E4
      [392.00, 0.44, 0.22, 0.24], // G4
      [523.25, 0.66, 0.28, 0.26], // C5
      [659.25, 0.94, 0.46, 0.28], // E5（長めに伸ばして余韻）
    ]
    for (const [freq, offset, dur, vol] of notes) {
      playTone(freq, t + offset, dur, vol, 'sine')
    }
  } catch {
    // 再生不可環境では無音でスキップ
  }
}
