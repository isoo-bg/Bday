/* ==========================================================================
   Birthday.exe — Napoleon Edition
   Personalized content & casual street-English copy for Jahida ("Napoleon")
   Tip: You can edit the letter signature or any joke right inside this file!
   ========================================================================== */

const CURRENT_YEAR = new Date().getFullYear();
const BIRTH_YEAR = 2005;
// Anchor to Jan 1, 2027 (turning 22) when opened in late 2026 or 2027; auto-updates later years.
const AGE = CURRENT_YEAR <= 2026 ? 22 : CURRENT_YEAR - BIRTH_YEAR;

window.OS_DATA = {
  userName: "Jahida",
  nickname: "Napoleon",
  age: AGE,
  birthdayLabel: `Jan 1, ${Math.max(2027, CURRENT_YEAR)}`,

  bootLines: [
    { text: "NAPOLEON-BIOS (C) 2005-2027 Compact Imperial Systems Inc.", cls: "dim" },
    { text: `Checking Target User ........ ${"Jahida"} [OK]`, cls: "ok" },
    { text: `Loading Alias ............... "Napoleon" [CONFIRMED]`, cls: "ok" },
    { text: `Calculating Age ............. ${AGE} yrs old (Jan 1, 2005 → barely made it)`, cls: "warn" },
    { text: "Scanning Height_Driver.sys .. ERROR 404: too short to detect", cls: "err" },
    { text: "Checking Shelf_Access.dll ... DENIED (grab a chair bro)", cls: "err" },
    { text: "Checking Judgment_Engine .... NOT FOUND (lowkey iconic)", cls: "ok" },
    { text: "Loading Dark_Humor.sys ...... ENABLED [NO CHILL]", cls: "warn" },
    { text: "Checking Friendship_Uptime .. a few days (RAM usage: like 10 years)", cls: "ok" },
    { text: "Detecting Angry_Mode.exe .... RUNNING IN BACKGROUND (pls chill)", cls: "warn" },
    { text: "Loading Tarab_Classic.wav ... old Arabic bangers queued [OK]", cls: "ok" },
    { text: "Checking Chaos_Level ........ MAX (3/3) — no refunds", cls: "err" },
    { text: "Mounting 5x_VIP_Pass.img .... SEALED (unlock on desktop)", cls: "ok" },
    { text: "Booting Birthday.exe... pray nothing explodes.", cls: "dim" }
  ],

  desktopIcons: [
    { id: "napoleon", label: "Napoleon.exe", icon: "♛", type: "app" },
    { id: "tarab", label: "Tarab_Player.exe", icon: "📼", type: "app" },
    { id: "taskmgr", label: "Task_Manager.exe", icon: "📊", type: "app" },
    { id: "control", label: "Control_Panel.exe", icon: "⚙️", type: "app" },
    { id: "recycle", label: "Recycle_Bin", icon: "🗑️", type: "app" },
    { id: "secret", label: "DONT_OPEN", icon: "📁", type: "app" },
    { id: "surprise", label: "Birthday_Surprise.exe", icon: "🎁", type: "surprise", highlight: true }
  ],

  dodgeMessages: [
    "Nah bro, button said 'stay short'.",
    "Missed. Try jumping.",
    "Whoa chill, Napoleon. Your thumbs too slow.",
    "Error: Height upgrade out of stock till 2099.",
    "Okay you're kinda persistent, still no.",
    "Stop chasing the button, it's scared of angry mode.",
    "Alright fine—JK, still nope."
  ],

  processes: [
    { name: "Chaos.exe", cpu: 94, mem: "512 MB", note: "Won't stop. Literally can't." },
    { name: "No_Filter_Banter.dll", cpu: 87, mem: "340 MB", note: "Roast engine warmed up" },
    { name: "Angry_Mode.exe", cpu: 76, mem: "290 MB", note: "Triggered by tall jokes" },
    { name: "Dark_Humor.sys", cpu: 64, mem: "215 MB", note: "Questionable & proud" },
    { name: "Tarab_Vibes.wav", cpu: 41, mem: "180 MB", note: "Old Arabic classics spinning" },
    { name: "Napoleon_Ego.exe", cpu: 99, mem: "1.2 GB", note: "Way bigger than chassis" },
    { name: "Judgment.dll", cpu: 0, mem: "0 KB", note: "Uninstalled at birth" },
    { name: "Height_Driver.sys", cpu: 1, mem: "4 KB", note: "Barely hanging on" }
  ],

  endTaskRefusals: [
    "Nice try. You can't kill your own personality.",
    "Access denied. This process runs deeper than your sleep schedule.",
    "Task failed successfully. It actually doubled in RAM.",
    "Bro even Windows gave up trying to close that."
  ],

  tarabPlaylist: [
    { title: "01. Enta Omri (But You're Short Edit)", dur: "59:59", tempo: 112 },
    { title: "02. Alf Leila w Leila — Zero Sleep Mix", dur: "42:10", tempo: 96 },
    { title: "03. Ahwak (When the Roasts Go Hard)", dur: "08:45", tempo: 120 },
    { title: "04. Siret El Hob (3AM Yapping Session)", dur: "34:22", tempo: 104 },
    { title: "05. Happy Birthday Ya Napoleon (Classic Tape)", dur: "03:22", tempo: 128 }
  ],

  recycleItems: [
    {
      name: "bad_decisions.log",
      icon: "📄",
      content:
        "FILE: bad_decisions.log\n" +
        "--------------------------\n" +
        "- Befriending me (bold move, zero regrets?)\n" +
        "- Being born on Jan 1 so everyone steals your birthday with New Year's.\n" +
        "- Thinking dark humor wouldn't backfire in this OS.\n" +
        "STATUS: Cannot delete. Core memories."
    },
    {
      name: "height_update_v2.exe",
      icon: "📦",
      content:
        "INSTALLER: height_update_v2.exe\n" +
        "--------------------------\n" +
        "Checking hardware compatibility...\n" +
        "FAILED: Maximum vertical allowance reached.\n" +
        "Recommendation: Own the Napoleon energy."
    },
    {
      name: "filter_settings.bak",
      icon: "🧰",
      content:
        "BACKUP: filter_settings.bak\n" +
        "--------------------------\n" +
        "Zero judgment. Zero fake vibes.\n" +
        "Why is this even in the Recycle Bin? Leave it there, we don't need it."
    },
    {
      name: "my_patience.tmp",
      icon: "🔥",
      content:
        "TEMP: my_patience.tmp\n" +
        "--------------------------\n" +
        "File size: 0 bytes.\n" +
        "Last modified: Right before somebody made a height joke."
    }
  ],

  secretItems: [
    {
      name: "angry_lesbian.log",
      icon: "⚡",
      content:
        "INSIDE JOKE ARCHIVE // angry_lesbian.log\n" +
        "--------------------------\n" +
        "WARNING: High banter energy detected.\n" +
        "You know this joke had to make the cut. I'm not even elaborating — if you know, you know."
    },
    {
      name: "bro_u_gay.txt",
      icon: "📝",
      content:
        "NOTE: bro_u_gay.txt\n" +
        "--------------------------\n" +
        "Official Friendship Protocol #1:\n" +
        "We met literally days ago and already call each other gay like we've been besties since 2016.\n" +
        "10/10 speedrun."
    },
    {
      name: "day_one_vibes.nfo",
      icon: "💿",
      content:
        "INFO: day_one_vibes.nfo\n" +
        "--------------------------\n" +
        "Uptime: A few days\n" +
        "Compatibility: Suspiciously high\n" +
        "Judgment level: 0.0%\n" +
        "Verdict: Rare find. Keep around all year."
    },
    {
      name: "top_shelf_map.err",
      icon: "🗺️",
      content:
        "ERROR: top_shelf_map.err\n" +
        "--------------------------\n" +
        "Coordinates above 165cm cannot be rendered on Napoleon OS.\n" +
        "Please contact a tall friend (not included)."
    }
  ],

  chaoticPopups: [
    {
      title: "Critical Height Alert",
      icon: "📏",
      text: "Just checking in — yep, still short. You can close this now."
    },
    {
      title: "Napoleon.exe Notice",
      icon: "♛",
      text: "Imperial ego just spiked to 104%. Should we be worried?"
    },
    {
      title: "Friendship Speedrun Warning",
      icon: "⚡",
      text: "How are we talking like we've known each other for years after literally days? Suspicious."
    },
    {
      title: "Angry Mode Check",
      icon: "🔥",
      text: "System detected a tiny bit of attitude. Deploying emergency old Arabic song."
    },
    {
      title: "Jan 1 Tax Alert",
      icon: "🎆",
      text: "Reminder: People will say 'Happy New Year' and forget it's your birthday. Not me tho."
    },
    {
      title: "Dark Humor Filter",
      icon: "💀",
      text: "Someone tried to install politeness.exe. Blocked automatically."
    }
  ],

  passIdeas: [
    "Win 1 argument automatically (even if you're wrong)",
    "24-hour immunity from short/Napoleon jokes",
    "Force me to watch/listen to whatever you pick",
    "No-filter 3AM yap session on demand",
    "Mystery favor (within reason, don't get crazy)"
  ],

  // Heartfelt closing letter (casual, genuine street-smart English)
  letter: {
    fileName: "Read_Me_For_Real.txt",
    heading: "Okay jokes aside — Happy Birthday, Jahida",
    paragraphs: [
      "Alright, I'm dropping the chaotic OS bit for a second.",
      `Happy ${AGE}th birthday, Napoleon. For real, born on January 1st is kinda cool even if New Year's tries to steal your spotlight every single year.`,
      "I know we've literally only been friends for a few days, which makes this even crazier — it's honestly been so easy clicking with you. You're fun, you actually take a joke without turning it into a TED Talk, you don't judge people, and our dumb banter hits every single time.",
      "I genuinely enjoy talking to you. Like, zero forced vibes, just straight-up good conversations and questionable humor. That's way rarer than people think.",
      "So here's to you turning 22: I hope this year treats you crazy well, brings you good energy, good music, and zero stress. And honestly? I really appreciate our friendship and hope it keeps going strong all year long.",
      "Also don't forget to redeem your 5x VIP Free Pass card. I'm keeping receipts."
    ],
    // You can change this signature anytime in js/data.js!
    signature: "— From your favorite chaotic friend Islam"
  }
};
