const stateDescriptions = {
  sleep: ['Sleep', 'Wait for a wake event. The orchestrator keeps listening for the configured phrase while the conversation is inactive.'],
  listen: ['Listen', 'Receive transcript events from the speech service. A final, eligible transcript can move the conversation into processing.'],
  process: ['Process', 'Pass the text to the language model through a separate interface, keeping model behavior separate from state transitions.'],
  speak: ['Speak', 'Send the response to text-to-speech, then coordinate playback and a post-speech cooldown to reduce self-triggering.'],
  idle: ['Idle', 'Track inactivity between turns. The idle monitor can offer a prompt or return the assistant to sleep.']
};
document.querySelectorAll('[data-state]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-state]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const panel = document.querySelector('#state-panel');
    const [title, description] = stateDescriptions[button.dataset.state];
    panel.querySelector('strong').textContent = title;
    panel.querySelector('p').textContent = description;
  });
});
