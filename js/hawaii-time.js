// Show the current time in Hawaii (Hawaii does not observe daylight saving time)
const hawaiiTime = document.querySelector('#hawaii-time');

if (hawaiiTime) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Pacific/Honolulu',
    hour: 'numeric',
    minute: '2-digit',
  });
  const update = () => {
    hawaiiTime.textContent = formatter.format(new Date());
  };
  update();
  setInterval(update, 60000);
}
