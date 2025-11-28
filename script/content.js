// Ambil tasks dari storage
chrome.storage.local.get(["tasks"], (data) => {
  const tasks = data.tasks || [];
  const unfinished = tasks.filter(t => !t.done);

  if (unfinished.length > 0) {
    // Pop-up alert
    alert("Kerjain dulu tugas lo bro!\n\n" + unfinished.map(t => "- " + t.text).join("\n"));

    // Mainin suara custom (rekaman lo)
    const audio = new Audio(chrome.runtime.getURL("sound/alarm.mp3"));
    audio.play().catch(err => console.log("Audio gagal:", err));

    // Tutup tab otomatis
    setTimeout(() => {
      chrome.runtime.sendMessage({ action: "close-tab" });
    }, 300);
  }
});
