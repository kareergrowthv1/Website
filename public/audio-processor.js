// Microphone worklet: hands the page chunks of 2048 samples.
class AudioProcessor extends AudioWorkletProcessor {
  buffer = new Float32Array(2048)
  length = 0

  process(inputs) {
    const channel = inputs[0]?.[0]
    if (!channel) return true
    this.buffer.set(channel, this.length) // render quanta are 128 samples, so 2048 divides evenly
    this.length += channel.length
    if (this.length >= this.buffer.length) {
      this.port.postMessage(this.buffer.slice())
      this.length = 0
    }
    return true
  }
}

registerProcessor('audio-processor', AudioProcessor)
