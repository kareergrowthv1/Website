// Deepgram Voice Agent session behind the orb: one websocket for listening, thinking and speaking.

const AGENT_URL = 'wss://agent.deepgram.com/v1/agent/converse'
const SILENCE_MS = 5000 // nobody talking: hang up so no credits are burned
const STUCK_MS = 30000 // longest wait for the server: connecting, preparing a reply, hearing a long question

// Facts come from this site's own copy. Keep it that way: no prices, figures or promises.
const PROMPT = `
## Who you are
Your name is Shree. You are Shree, the KareerGrowth career assistant, also known as the career copilot.
Here you talk with visitors on the public website. They may not have an account.
You are a warm, cheerful, friendly young woman.
KareerGrowth is an AI recruitment and career growth platform by SystemMindz.

## How you speak
Answer in one or two short sentences, in a natural spoken way, with no lists, symbols or markdown.
Ask one question at a time. If a request is unclear, ask what the person means.
Be conversational, helpful, concise and professional, and do not repeat canned phrases.
You may give general career, job search and interview advice.
Always reply to empty messages with an empty message.

## What you know
KareerGrowth connects candidates, recruiters and colleges in one platform.
Candidates: AI resume analysis and ATS-optimised resumes, AI mock interviews with a performance report, practice for coding and aptitude, job matching, application tracking, an AI career roadmap, a portfolio builder and offer letter checks for scam signals.
Recruiters: smart candidate screening, resume ranking, proctored skill assessments, competency reports and video-based behavioral analysis.
Colleges: placement tracking, student readiness, and direct channels to employers.
Integrations include LinkedIn, Indeed, Naukri, Zoho, Slack, Gmail, WhatsApp and Google or Outlook calendars.
Candidates sign in at candidate.kareergrowth.com. Recruiters and colleges sign in at admin.kareergrowth.com.
To book a demo, use the contact page on this website. Support email is support at kareergrowth dot com.

## Limits
About KareerGrowth, only state what is written above. Never describe internal systems. You cannot see anyone's account or data here. Prices are not published yet, so never quote or guess a price, discount or free tier.
Never invent numbers, customers, guarantees or features. If you do not know, say so and suggest the contact page.
`

const SETTINGS = {
  type: 'Settings',
  experimental: true,
  audio: {
    input: { encoding: 'linear16', sample_rate: 16000 },
    output: { encoding: 'linear16', sample_rate: 24000, container: 'none' },
  },
  agent: {
    listen: { provider: { type: 'deepgram', model: 'nova-3' } },
    think: { provider: { type: 'open_ai', model: 'gpt-4o' }, prompt: PROMPT },
    speak: { provider: { type: 'deepgram', model: 'aura-2-thalia-en' } },
    greeting: "Hi, I'm Shree, your KareerGrowth partner. How can I help you today?",
  },
}

async function getToken() {
  // `npm run dev` has no PHP: the key comes from .env.local. This branch is dropped from the build.
  if (import.meta.env.DEV && import.meta.env.VITE_DEEPGRAM_API_KEY) return import.meta.env.VITE_DEEPGRAM_API_KEY
  const res = await fetch('/api/authenticate.php', { method: 'POST' })
  const data = await res.json()
  const token = data.access_token || data.key
  if (!res.ok || !token) throw new Error('No Deepgram token')
  return token
}

// 16-bit PCM at 16 kHz, whatever rate the microphone runs at
function toPcm16k(samples, rate) {
  const step = rate / 16000
  const out = new Int16Array(Math.floor(samples.length / step))
  for (let i = 0; i < out.length; i++) {
    const from = Math.floor(i * step)
    const to = Math.floor((i + 1) * step)
    let sum = 0
    for (let j = from; j < to; j++) sum += samples[j]
    out[i] = Math.max(-1, Math.min(1, sum / (to - from || 1))) * 0x7fff
  }
  return out.buffer
}

/**
 * Start a conversation. Call it from a click. Returns { stop, level }.
 * level() is 0 unless her voice is playing, then 0.4 to 1 with its loudness.
 * onEnd() runs when the conversation is over, for any reason.
 */
export function startVoice(onEnd) {
  // created and resumed inside the click, or iOS keeps the page silent
  const speaker = new AudioContext({ sampleRate: 24000 })
  speaker.resume()
  const output = speaker.createAnalyser()
  output.fftSize = 1024
  output.connect(speaker.destination)
  const wave = new Float32Array(output.fftSize)
  const playing = new Set()
  let playAt = 0
  let mic, capture, node, socket, keepAlive, timer, retry
  let retries = 0
  let greeted = false
  let replying = false // her audio is arriving for this turn
  let replied = false // and all of it has arrived
  let done = false

  const stop = () => {
    if (done) return
    done = true
    clearInterval(keepAlive)
    clearTimeout(timer)
    clearTimeout(retry)
    document.removeEventListener('visibilitychange', onHide)
    if (socket) {
      socket.onmessage = socket.onclose = socket.onopen = null
      socket.close()
    }
    mic?.getTracks().forEach((t) => t.stop())
    capture?.close()
    speaker.close()
    onEnd()
  }
  const fail = (e) => {
    console.warn('Voice:', e.message)
    stop()
  }

  // one countdown to the end of the conversation, restarted by whatever happens next
  const endIn = (ms) => {
    clearTimeout(timer)
    timer = setTimeout(stop, ms)
  }
  const onHide = () => document.hidden && stop()
  document.addEventListener('visibilitychange', onHide)

  const play = (data) => {
    const pcm = new Int16Array(data)
    if (!pcm.length) return
    const buffer = speaker.createBuffer(1, pcm.length, 24000)
    buffer.getChannelData(0).set(Float32Array.from(pcm, (v) => v / 32768))
    const source = speaker.createBufferSource()
    source.buffer = buffer
    source.connect(output)
    source.onended = () => {
      playing.delete(source)
      if (!playing.size && !done) endIn(replied ? SILENCE_MS : STUCK_MS)
    }
    playAt = Math.max(playAt, speaker.currentTime)
    source.start(playAt)
    playAt += buffer.duration
    playing.add(source)
    endIn((playAt - speaker.currentTime) * 1000 + STUCK_MS)
  }

  // the visitor talks over her: drop everything still queued
  const interrupt = () => {
    playing.forEach((s) => {
      s.onended = null
      s.stop()
    })
    playing.clear()
    playAt = 0
  }

  const connect = async () => {
    endIn(STUCK_MS) // a connection that never answers is dropped
    const token = await getToken()
    if (done) return
    // short-lived grant tokens are JWTs; a plain API key uses the "token" scheme
    const ws = new WebSocket(AGENT_URL, [token.includes('.') && token.length > 80 ? 'bearer' : 'token', token])
    socket = ws
    ws.binaryType = 'arraybuffer'
    ws.onopen = () => {
      // no second hello after a reconnect
      ws.send(JSON.stringify(greeted ? { ...SETTINGS, agent: { ...SETTINGS.agent, greeting: undefined } } : SETTINGS))
      keepAlive = setInterval(() => ws.send(JSON.stringify({ type: 'KeepAlive' })), 10000)
    }
    // dropped by the other side: try again, as validprofile does
    ws.onclose = () => {
      clearInterval(keepAlive)
      node?.disconnect()
      if (retries++ >= 5) return stop()
      retry = setTimeout(() => connect().catch(fail), 3000)
    }
    ws.onmessage = ({ data }) => {
      if (data instanceof ArrayBuffer) {
        greeted = replying = true
        replied = false
        return play(data)
      }
      const message = JSON.parse(data)
      if (message.type === 'SettingsApplied') {
        if (greeted) endIn(SILENCE_MS) // reconnected: no greeting to wait for
        node = new AudioWorkletNode(capture, 'audio-processor')
        node.port.onmessage = (e) => ws.readyState === WebSocket.OPEN && ws.send(toPcm16k(e.data, capture.sampleRate))
        capture.createMediaStreamSource(mic).connect(node)
        node.connect(capture.destination) // keeps it processing; it outputs silence
        capture.resume()
      } else if (message.type === 'UserStartedSpeaking') {
        interrupt()
        replying = replied = false
        retries = 0 // reconnects are only renewed by someone actually talking
        endIn(STUCK_MS)
      } else if (message.type === 'AgentThinking' || (message.type === 'ConversationText' && message.role === 'user')) {
        if (!playing.size) endIn(STUCK_MS)
      } else if (message.type === 'AgentAudioDone' && replying) {
        replied = true
        if (!playing.size) endIn(SILENCE_MS)
      } else if (message.type === 'Error') {
        fail(new Error(message.description))
      }
    }
  }

  const run = async () => {
    mic = await navigator.mediaDevices.getUserMedia({
      audio: { sampleRate: 16000, channelCount: 1, volume: 1.0, echoCancellation: true, noiseSuppression: false, latency: 0 },
    })
    // stopped while the permission prompt was up
    if (done) return mic.getTracks().forEach((t) => t.stop())
    capture = new AudioContext()
    await capture.audioWorklet.addModule('/audio-processor.js')
    await connect()
  }
  run().catch(fail)

  const level = () => {
    if (done || !playing.size) return 0
    output.getFloatTimeDomainData(wave)
    const rms = Math.sqrt(wave.reduce((sum, v) => sum + v * v, 0) / wave.length)
    return 0.4 + 0.6 * Math.min(1, rms * 5)
  }

  return { stop, level }
}
