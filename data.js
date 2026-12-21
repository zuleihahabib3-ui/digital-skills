/* Computer Skills — lessons data
   Beginner computer skills, written for a phone-first learner.
   Each lesson: what it is, steps to do it, a tip, a warning, and a quiz question. */

const GROUPS = [
  "Getting started",
  "Keyboard and typing",
  "Files and documents",
  "Internet and safety",
  "Phone and social media",
  "Selling and marketing",
  "Content and design",
  "Money and records",
  "Work and freelancing",
  "Google tools",
  "Digital tools"
];

const LESSONS = [
  {
    id: "parts",
    title: "The parts of a computer",
    group: "Getting started",
    what: "Know what each piece is called, so you can ask for help without guessing.",
    steps: [
      "The screen, or monitor, shows everything. On a laptop it is built in.",
      "The keyboard is for typing letters and numbers.",
      "The mouse or touchpad moves the pointer and clicks things.",
      "The system unit is the box that does the thinking. On a laptop it is under the keyboard.",
      "The charger keeps it alive. Charge it before it dies, not after."
    ],
    tip: "If a computer will not come on, check the charger first. Nine times out of ten it is the power.",
    warn: "",
    quiz: {
      q: "What does the mouse do?",
      options: ["Types letters", "Moves the pointer and clicks", "Stores files", "Charges the battery"],
      answer: "Moves the pointer and clicks"
    }
  },
  {
    id: "onoff",
    title: "Switching on and off properly",
    group: "Getting started",
    what: "Starting and shutting down the right way, so nothing gets damaged.",
    steps: [
      "Press the power button once, then wait. It can take a minute to start.",
      "Do not press it again and again while it is starting.",
      "To finish, click the Start button, then the power symbol, then Shut down.",
      "Wait until the screen goes completely dark before you close the lid or switch off the socket.",
      "Never pull the plug while it is still working."
    ],
    tip: "If it freezes and nothing moves, hold the power button for ten seconds. Do that only when you must.",
    warn: "Switching off at the socket while the computer is working can lose your files and damage it.",
    quiz: {
      q: "What is the safe way to turn a computer off?",
      options: ["Pull the plug", "Hold the power button for 10 seconds every time", "Start menu, power, shut down, and wait", "Close the lid straight away"],
      answer: "Start menu, power, shut down, and wait"
    }
  },
  {
    id: "desktop",
    title: "The desktop and the taskbar",
    group: "Getting started",
    what: "Understand the screen you land on, so you can find your way back.",
    steps: [
      "The desktop is the main screen, like the top of a real desk.",
      "Small pictures are called icons. Double click one to open it.",
      "The bar along the bottom is the taskbar. It shows what is open.",
      "The Start button on the left opens your list of programs.",
      "The clock is on the right, next to the battery and the sound."
    ],
    tip: "If you lose a window, it is usually hiding behind another. Click its button on the taskbar.",
    warn: "",
    quiz: {
      q: "Where do you click to open a program from the desktop?",
      options: ["Double click its icon", "Right click the clock", "Press the power button", "Drag the taskbar"],
      answer: "Double click its icon"
    }
  },
  {
    id: "windows",
    title: "Opening, closing and moving windows",
    group: "Getting started",
    what: "Control the boxes on the screen instead of fighting them.",
    steps: [
      "Every program opens in a window, a box with a title at the top.",
      "The three small buttons at the top right mean minimise, maximise, close.",
      "Minimise hides it at the bottom without closing it.",
      "Drag the title bar to move the window.",
      "The X closes it. Save first, or you may lose your work."
    ],
    tip: "Minimise when you want to keep something open, close when you are finished with it.",
    warn: "",
    quiz: {
      q: "What is the difference between minimise and close?",
      options: ["Nothing, both shut it down", "Minimise hides it, close ends it", "Minimise deletes files", "Close saves the file"],
      answer: "Minimise hides it, close ends it"
    }
  },
  {
    id: "keys",
    title: "The keys that matter",
    group: "Keyboard and typing",
    what: "Six keys do most of the work. Learn these and typing stops being a struggle.",
    steps: [
      "Space bar makes the gap between words.",
      "Enter starts a new line, or sends a message.",
      "Backspace deletes to the left. Delete removes to the right.",
      "Shift with a letter makes a capital. Shift with a number gives the symbol on top.",
      "Caps Lock keeps everything in capitals. Press it again to switch it off.",
      "Tab jumps to the next box on a form."
    ],
    tip: "If everything suddenly types in capitals, you pressed Caps Lock. Look for the small light, press it once.",
    warn: "",
    quiz: {
      q: "Which key gives you a capital letter?",
      options: ["Tab", "Shift", "Enter", "Backspace"],
      answer: "Shift"
    }
  },
  {
    id: "typing",
    title: "Typing without looking down",
    group: "Keyboard and typing",
    what: "A simple habit that doubles your speed in a month.",
    steps: [
      "Rest your two index fingers on F and J. Feel the small bumps.",
      "Keep your wrists floating, not resting hard on the desk.",
      "Type slowly and correctly first. Speed comes by itself.",
      "Practise ten minutes a day, not one long hour on Sunday.",
      "Do not look at your hands. Look at the words on the screen."
    ],
    tip: "Correct beats fast. A slow sentence with no mistakes is quicker than a fast one you must repair.",
    warn: "",
    quiz: {
      q: "Where do your index fingers rest?",
      options: ["On A and S", "On F and J", "On the space bar", "On the number row"],
      answer: "On F and J"
    }
  },
  {
    id: "shortcuts",
    title: "Five shortcuts that save you time",
    group: "Keyboard and typing",
    what: "The keyboard combinations people use every day, and what they do.",
    steps: [
      "Ctrl + C copies what you selected.",
      "Ctrl + V pastes it where you put the cursor.",
      "Ctrl + Z undoes your last mistake. This one saves lives.",
      "Ctrl + S saves the document you are working on.",
      "Ctrl + F finds a word on a page or in a document."
    ],
    tip: "If you press Ctrl + Z by mistake, Ctrl + Y puts the change back.",
    warn: "",
    quiz: {
      q: "Which shortcut undoes your last mistake?",
      options: ["Ctrl + S", "Ctrl + Z", "Ctrl + F", "Ctrl + P"],
      answer: "Ctrl + Z"
    }
  },
  {
    id: "files",
    title: "Files and folders",
    group: "Files and documents",
    what: "Where your work lives, and how to keep it findable.",
    steps: [
      "A file is one document, photo or song.",
      "A folder is a box that holds files, like an envelope.",
      "Open File Explorer, the yellow folder icon, to see everything.",
      "Name files clearly, for example Mimos-Menu-December, not New Document 3.",
      "Keep one folder per subject, not everything on the desktop."
    ],
    tip: "If a file is lost, search its name in File Explorer before you panic. It is usually in Documents or Downloads.",
    warn: "",
    quiz: {
      q: "What is a folder?",
      options: ["A single photo", "A box that holds files", "A type of keyboard", "A website"],
      answer: "A box that holds files"
    }
  },
  {
    id: "saving",
    title: "Saving your work",
    group: "Files and documents",
    what: "The habit that prevents the worst feeling in computing: losing everything.",
    steps: [
      "Press Ctrl + S every few minutes while you work.",
      "The first time, choose where to save it, usually Documents.",
      "Give it a name you will recognise in a month.",
      "Use Save As to keep a second copy with a new name.",
      "Close the document only after you have saved."
    ],
    tip: "Save before you stand up, before a call, and before you close the laptop. Make it automatic.",
    warn: "If a program asks whether to save when you close, read it. Do not click No by habit.",
    quiz: {
      q: "Which shortcut saves your work?",
      options: ["Ctrl + S", "Ctrl + P", "Ctrl + C", "Ctrl + N"],
      answer: "Ctrl + S"
    }
  },
  {
    id: "usb",
    title: "USB drives and phones",
    group: "Files and documents",
    what: "Moving files between a computer and a phone or flash drive.",
    steps: [
      "Push the flash drive in gently. It only fits one way.",
      "Open File Explorer and look for it under This PC.",
      "Copy the file with Ctrl + C, open the drive, then Ctrl + V.",
      "When you are finished, click the small arrow by the clock and choose Eject.",
      "Then pull it out. Never pull it out while it is copying."
    ],
    tip: "For a phone, use a cable and choose File Transfer on the phone screen, not Charging only.",
    warn: "Pulling a drive out mid copy can corrupt the files on it.",
    quiz: {
      q: "What should you do before removing a flash drive?",
      options: ["Pull it out quickly", "Eject it safely first", "Switch off the screen", "Nothing"],
      answer: "Eject it safely first"
    }
  },
  {
    id: "internet",
    title: "Browsers and searching",
    group: "Internet and safety",
    what: "Finding information without getting lost or tricked.",
    steps: [
      "A browser is the program for the internet: Chrome, Edge or Firefox.",
      "The long box at the top is the address bar. Type there.",
      "Type a few clear words, not a whole sentence, for example banku recipe Tamale.",
      "Click a result, then use the back arrow to return.",
      "Keep the number of open tabs small so you do not lose your place."
    ],
    tip: "If a page will not load, check your data or WiFi first, then reload with Ctrl + R.",
    warn: "",
    quiz: {
      q: "Where do you type a website address?",
      options: ["In the address bar", "In the taskbar clock", "In a folder", "On the desktop"],
      answer: "In the address bar"
    }
  },
  {
    id: "email",
    title: "Sending email properly",
    group: "Internet and safety",
    what: "Write a message that gets read, and attach a file without drama.",
    steps: [
      "Open Gmail or your mail program and click Compose.",
      "Put the address in To, and a short clear subject.",
      "Write the message in the big box below.",
      "Click the paperclip to attach a file, then wait for it to finish uploading.",
      "Read it once, then click Send. Check you did not reply to all by mistake."
    ],
    tip: "One subject, one message. Long emails get half read and never answered.",
    warn: "Never send passwords, PINs or bank details by email, even to someone you trust.",
    quiz: {
      q: "Which button attaches a file to an email?",
      options: ["The paperclip", "The bin", "The star", "The arrow"],
      answer: "The paperclip"
    }
  },
  {
    id: "safety",
    title: "Staying safe online",
    group: "Internet and safety",
    what: "The four habits that stop most scams, and what to do if something goes wrong.",
    steps: [
      "Never share your PIN, password or the code sent to your phone. No real bank asks for it.",
      "Check the address before you type anything. A government site ends in .gov, not in a random word.",
      "If a message says act now or lose it, slow down. Urgency is the scammer's main tool.",
      "Use a different password for your email and your money apps.",
      "Log out on shared computers, and lock the screen when you step away."
    ],
    tip: "If a link arrives by WhatsApp from someone you know, call them and ask before you tap. Accounts get stolen.",
    warn: "No genuine lottery, visa or job offer asks you to pay a fee before you are chosen.",
    quiz: {
      q: "A message says you won a visa lottery and must pay today. What is it?",
      options: ["A real offer", "A scam", "A bank notice", "A government form"],
      answer: "A scam"
    }
  },
  {
    id: "printing",
    title: "Printing and scanning",
    group: "Files and documents",
    what: "Getting paper out of the machine, and paper into it.",
    steps: [
      "Open the document, then press Ctrl + P.",
      "Choose the printer, then the number of copies.",
      "Look at the preview before you print, so you do not waste paper.",
      "For a scan, open the printer program and choose Scan, then Save as PDF.",
      "Keep scanned documents in a folder you will remember."
    ],
    tip: "If nothing prints, check three things in this order: power, paper, cable or WiFi.",
    warn: "",
    quiz: {
      q: "Which shortcut opens the print window?",
      options: ["Ctrl + P", "Ctrl + S", "Ctrl + Z", "Ctrl + V"],
      answer: "Ctrl + P"
    }
  },
  {
    id: "fix",
    title: "When something goes wrong",
    group: "Getting started",
    what: "Four checks that fix most problems before you call anybody.",
    steps: [
      "Is it plugged in, and is the socket switched on?",
      "Is it frozen? Wait one minute before you press anything.",
      "Did the internet stop? Check the WiFi name and the data balance.",
      "Restart the computer once. That fixes more than people expect.",
      "If a message appears, read it and write down the exact words before you ask for help."
    ],
    tip: "When you ask for help, say what you were doing, what happened, and the exact words on the screen.",
    warn: "Never let a stranger take remote control of your computer for a 'repair' you did not ask for.",
    quiz: {
      q: "What is the first thing to check when a computer will not start?",
      options: ["Buy a new one", "The power and charger", "Delete your files", "Reinstall Windows"],
      answer: "The power and charger"
    }
  }
  ,
  {
    id: "smartphone",
    title: "Using your phone properly",
    group: "Phone and social media",
    what: "The four settings that decide whether your phone is fast or frustrating.",
    steps: [
      "Keep storage free. When a phone is full it slows down and apps crash. Delete old videos first.",
      "Turn on automatic updates at night, and leave the phone on charge.",
      "Lower the screen brightness in the evening. It saves battery and your eyes.",
      "Back up photos to Google Photos or Drive so a lost phone does not lose your memories.",
      "Take a screenshot by pressing power and volume down together, useful for receipts and proofs."
    ],
    tip: "A phone that has become slow is usually full, not finished. Clear 2GB and it behaves like new.",
    warn: "Never install an app from a link someone sends on WhatsApp. Use the Play Store only.",
    quiz: {
      q: "Why does a phone become slow?",
      options: ["It is old news", "Storage is nearly full", "The screen is dirty", "It has too many photos on the wall"],
      answer: "Storage is nearly full"
    }
  },
  {
    id: "whatsapp-business",
    title: "WhatsApp Business for a real business",
    group: "Phone and social media",
    what: "A free app that turns WhatsApp into a shop front with a catalogue and automatic replies.",
    steps: [
      "Install WhatsApp Business, not the normal WhatsApp, if you sell.",
      "Fill the profile: business name, category, address, opening hours and website.",
      "Add your products in Catalogue with a photo, name and price.",
      "Set a Greeting message and an Away message, so nobody is left waiting.",
      "Use Labels to sort customers: new order, paid, delivered.",
      "Save quick replies for the questions you answer every day."
    ],
    tip: "The away message is the one that wins orders. Say when you will reply, and keep the promise.",
    warn: "Never share a customer's number or order details with another customer.",
    quiz: {
      q: "What does a WhatsApp Business catalogue do?",
      options: ["Backs up your chats", "Shows products with photos and prices", "Blocks unknown numbers", "Speeds up the phone"],
      answer: "Shows products with photos and prices"
    }
  },
  {
    id: "facebook-page",
    title: "A Facebook Page that looks real",
    group: "Phone and social media",
    what: "People check a page before they buy. Ten minutes of setting up decides whether they trust you.",
    steps: [
      "Create a Page, not a personal profile, and use the business name exactly.",
      "Add a clear profile photo, usually your logo, and a cover photo of your work.",
      "Fill About with what you do, where you are, hours and a phone number.",
      "Add the website link and turn on messaging.",
      "Post at least twice a week, and reply to every comment the same day."
    ],
    tip: "A page with five real posts beats a page with fifty shared memes. Post your own work.",
    warn: "Do not buy followers. Empty engagement makes a real business look fake.",
    quiz: {
      q: "What should your profile photo be for a business page?",
      options: ["A selfie", "Your logo", "A cartoon", "A blank square"],
      answer: "Your logo"
    }
  },
  {
    id: "tiktok",
    title: "TikTok for a small business",
    group: "Phone and social media",
    what: "Short vertical videos reach people who never see your posts anywhere else.",
    steps: [
      "Film upright, in daylight, with the phone steady on a table or books.",
      "Win the first three seconds. Start with the action, not a greeting.",
      "Show the work: hands, steam, the finished thing.",
      "Add captions on screen, since many people watch with the sound off.",
      "Post three times a week and keep one style, so people recognise you."
    ],
    tip: "One good clip can beat a month of posts. Film the thing you do every day anyway.",
    warn: "Do not use music you do not have the right to on a business account. Use the app's own library.",
    quiz: {
      q: "What matters most in a short video?",
      options: ["The first three seconds", "A long introduction", "Expensive camera", "Many hashtags"],
      answer: "The first three seconds"
    }
  },
  {
    id: "photos",
    title: "Photos that sell",
    group: "Selling and marketing",
    what: "You do not need a camera. You need daylight and a clean background.",
    steps: [
      "Shoot near a window in daytime, with the light on the subject, not behind it.",
      "Clear the background. A plain wall or cloth beats a busy room.",
      "Take three angles: straight on, from above, and close up on the detail.",
      "Wipe the lens with your cloth before you start. It is the commonest reason for dull photos.",
      "Take ten, keep two. Deleting is part of the work."
    ],
    tip: "Never use the flash for food. It flattens everything and makes it look cold.",
    warn: "Do not use other people's photos from the internet. It destroys trust when someone recognises them.",
    quiz: {
      q: "What is the best light for photographing products?",
      options: ["Phone flash", "Daylight from a window", "A bulb at night", "Torch light"],
      answer: "Daylight from a window"
    }
  },
  {
    id: "maps",
    title: "Putting your business on Google Maps",
    group: "Selling and marketing",
    what: "Free, and it is how strangers find you when they are nearby.",
    steps: [
      "Search Google Business Profile and sign in with your Google account.",
      "Add the business name, category and exact location.",
      "Set opening hours, and update them for holidays.",
      "Add photos: outside, inside, and your product.",
      "Ask five happy customers to leave a review, and reply to every review."
    ],
    tip: "Reviews are the whole game. Ten honest reviews will beat any advertisement you can buy.",
    warn: "Never write fake reviews for yourself. Google removes them and can suspend the listing.",
    quiz: {
      q: "What is free and helps strangers find your shop?",
      options: ["Google Business Profile", "A billboard", "Radio advert", "A paid follower service"],
      answer: "Google Business Profile"
    }
  },
  {
    id: "selling",
    title: "Selling online without a website",
    group: "Selling and marketing",
    what: "You can start today with WhatsApp and Facebook, and no money at all.",
    steps: [
      "Write a price list with clear names, sizes and prices.",
      "Post one product a day with a good photo and the price in the first line.",
      "Tell people exactly how to order: message, pay, delivery.",
      "Confirm every order in writing, including the total and the delivery time.",
      "Keep a simple record of orders and payments, in a notebook or a spreadsheet."
    ],
    tip: "Price in the post. Posts without a price get messages that never turn into orders.",
    warn: "Do not accept a screenshot of a payment as proof. Check your own account balance first.",
    quiz: {
      q: "What should every selling post include?",
      options: ["A price and how to order", "Only a photo", "Your life story", "Nothing, let them ask"],
      answer: "A price and how to order"
    }
  },
  {
    id: "momo",
    title: "Mobile money without losing money",
    group: "Selling and marketing",
    what: "The habits that stop the commonest frauds, which happen in seconds.",
    steps: [
      "Before you send, read the name on the screen out loud. It must match the person.",
      "Never share your PIN, not with a caller, not with an agent, not with a customer.",
      "A payment is real when your own balance changes, not when you see a screenshot.",
      "Keep the confirmation message until the goods are delivered.",
      "If someone says they sent by mistake and asks for a refund, check your balance before doing anything."
    ],
    tip: "Fraudsters rush you. Slowness is your protection, so take the extra ten seconds.",
    warn: "No mobile money operator calls to ask for your PIN or to reverse a payment for you.",
    quiz: {
      q: "When is a mobile money payment truly complete?",
      options: ["When the buyer sends a screenshot", "When your own balance changes", "When they promise to pay", "When they call you"],
      answer: "When your own balance changes"
    }
  },
  {
    id: "search",
    title: "Searching like a professional",
    group: "Digital tools",
    what: "Small typing tricks that turn a search engine into a research tool.",
    steps: [
      "Use a few clear words, not a long question.",
      "Put words in quotes to search that exact phrase.",
      "Add a minus sign before a word to remove it, for example jollof -recipe.",
      "Use site: to search inside one website, for example site:gov.gh taxes.",
      "Open two or three sources before you believe something, and check who wrote it."
    ],
    tip: "If a claim appears on only one website, treat it as a rumour until a second source agrees.",
    warn: "Screenshots of news are the easiest thing to fake. Find the original article.",
    quiz: {
      q: "What do quotation marks do in a search?",
      options: ["Search the exact phrase", "Search images", "Delete results", "Translate the page"],
      answer: "Search the exact phrase"
    }
  },
  {
    id: "design",
    title: "Making a flyer on your phone",
    group: "Digital tools",
    what: "A clean flyer in twenty minutes, using a free template and two colours.",
    steps: [
      "Install Canva, or open it in a browser, and search for a flyer template.",
      "Pick one with space for a big headline and one photo.",
      "Change the text first, then the photo, then the colours.",
      "Use only two colours, and make the price the biggest number on the page.",
      "Export as PNG for WhatsApp and Facebook, and as PDF for printing."
    ],
    tip: "Leave empty space around the words. Crowded flyers look cheap, whatever the design.",
    warn: "Check that the phone number and the price on the flyer are right before you send it to anyone.",
    quiz: {
      q: "How many colours should a simple flyer use?",
      options: ["Two", "Six", "As many as possible", "One only"],
      answer: "Two"
    }
  },
  {
    id: "ai",
    title: "Using AI tools usefully",
    group: "Digital tools",
    what: "What they are good at, what they get wrong, and the line you never cross.",
    steps: [
      "Ask for one clear thing at a time, and give the details you would give a new worker.",
      "Use it for first drafts: captions, letters, price lists, replies to complaints.",
      "Check every fact, name, number and law it gives you. It can be confidently wrong.",
      "Rewrite the result in your own words, so it sounds like you.",
      "Never paste a customer's private details, passwords or bank numbers into one."
    ],
    tip: "The tool is a fast assistant, not an authority. You are still the one responsible for what you send.",
    warn: "Do not use AI to invent reviews, qualifications or medical advice.",
    quiz: {
      q: "What must you always do with an AI answer?",
      options: ["Send it straight away", "Check the facts before using it", "Pay for it", "Translate it twice"],
      answer: "Check the facts before using it"
    }
  },
  {
    id: "storage",
    title: "Data, storage and backups",
    group: "Digital tools",
    what: "How to stop losing files, photos and money to a full phone or a dead laptop.",
    steps: [
      "Check your storage once a month in Settings.",
      "Delete videos you have already posted. They are the biggest files.",
      "Back up photos to Google Photos, and documents to Google Drive.",
      "Use WiFi for backups and updates, not your data bundle.",
      "Keep one copy of important business records somewhere else, such as a flash drive."
    ],
    tip: "One copy is not a backup. Two copies in two places is the minimum for anything that matters.",
    warn: "A phone that is lost, stolen or dropped is gone. The backup is what saves you.",
    quiz: {
      q: "How many copies of important records should you keep?",
      options: ["One", "Two, in two places", "None, the phone is enough", "As many as possible in one folder"],
      answer: "Two, in two places"
    }
  }
  ,
  {
    id: "instagram",
    title: "Instagram for a business",
    group: "Phone and social media",
    what: "Photos and short videos on a platform where people expect things to look good.",
    steps: [
      "Switch to a professional account so you can see how posts perform.",
      "Keep a consistent look: same filter, same two or three colours.",
      "Post Reels, the short vertical videos, because they reach new people.",
      "Write a bio with what you do, where you are, and one link.",
      "Reply to every comment and direct message the same day."
    ],
    tip: "Ten good photos in one style beat fifty random ones. Style is what people follow.",
    warn: "Never buy followers or use automated bots. Instagram limits accounts that do.",
    quiz: { q: "What kind of post reaches new people on Instagram?", options: ["Reels", "Long captions", "Story highlights", "Profile photo"], answer: "Reels" }
  },
  {
    id: "youtube",
    title: "YouTube for a business",
    group: "Phone and social media",
    what: "Longer videos that keep working for you months after you post them.",
    steps: [
      "Create a channel with the business name and a clear profile picture.",
      "Make the title a promise, for example How to make banku in 10 minutes.",
      "Design a simple thumbnail: one photo, three or four big words.",
      "Write two or three lines of description, then your contact and website.",
      "Upload at the same time each week so people know when to expect you."
    ],
    tip: "The title and thumbnail decide whether anyone watches. Spend more time on those than on the editing.",
    warn: "Do not use other people's videos or music without permission. YouTube will remove them.",
    quiz: { q: "What decides whether people click a YouTube video?", options: ["The title and thumbnail", "The upload speed", "The description", "The channel age"], answer: "The title and thumbnail" }
  },
  {
    id: "calendar",
    title: "Planning content with a calendar",
    group: "Content and design",
    what: "Two hours once a week beats posting badly every day.",
    steps: [
      "Open a calendar or a notebook and mark seven days.",
      "Choose a theme per day: product, behind the scenes, proof, tip, offer.",
      "Film or photograph everything in one session, in daylight.",
      "Write the captions at the same sitting.",
      "Schedule or post at the same hour each day, and reply to comments after."
    ],
    tip: "Batch the work. One filming session of twenty photos can carry two weeks of posting.",
    warn: "",
    quiz: { q: "What is the point of a content calendar?", options: ["To batch work and stay consistent", "To get more followers automatically", "To hide posts", "To avoid replying"], answer: "To batch work and stay consistent" }
  },
  {
    id: "video",
    title: "Editing video on your phone",
    group: "Content and design",
    what: "Trim, caption and export a clean clip with a free app.",
    steps: [
      "Open CapCut or your phone editor and start a new project.",
      "Trim the start and the end. Most clips are twice as long as they should be.",
      "Add automatic captions, then correct the spelling.",
      "Keep music low under speech, or use no music at all.",
      "Export at 1080p, upright, and save it before you post anywhere."
    ],
    tip: "Cut the first two seconds. Most videos start with a hand reaching for the phone.",
    warn: "Keep a copy of the exported video. Apps delete drafts without warning.",
    quiz: { q: "What should you add to a video for people watching with sound off?", options: ["Captions", "More music", "A longer intro", "A filter"], answer: "Captions" }
  },
  {
    id: "captions",
    title: "Writing captions that sell",
    group: "Content and design",
    what: "Four lines that turn a viewer into a customer.",
    steps: [
      "Line one is the hook: the benefit or the price, not a greeting.",
      "Line two says what it is and who it is for.",
      "Line three gives the proof: a photo, a review, a number.",
      "Line four tells them exactly what to do next, message or call.",
      "Then put the price in, and stop writing."
    ],
    tip: "One post, one idea. A post that says everything sells nothing.",
    warn: "Do not promise what you cannot deliver. Broken promises travel faster than good reviews.",
    quiz: { q: "What should the first line of a caption do?", options: ["Greet everyone", "Hook with a benefit or price", "List all products", "Thank followers"], answer: "Hook with a benefit or price" }
  },
  {
    id: "drive",
    title: "Google Drive and Docs",
    group: "Google tools",
    what: "Free storage and documents that open on any phone or computer.",
    steps: [
      "Sign in to Google Drive with your Gmail account.",
      "Create folders by year and subject, for example 2026 Receipts.",
      "Create a Doc for letters and notes. It saves itself as you type.",
      "Tap Share to send a link, and choose whether people can view or edit.",
      "Mark important files for offline use before you travel."
    ],
    tip: "Share with view only unless someone truly needs to edit. Editing links get changed by accident.",
    warn: "Anyone with an editing link can delete your files. Check the setting before you send.",
    quiz: { q: "What does Google Docs do to your work as you type?", options: ["Saves it automatically", "Deletes it", "Emails it", "Prints it"], answer: "Saves it automatically" }
  },
  {
    id: "forms",
    title: "Collecting orders with Google Forms",
    group: "Google tools",
    what: "One form replaces fifty WhatsApp conversations.",
    steps: [
      "Open Google Forms and start a blank form.",
      "Add fields: name, phone, what they want, quantity, delivery address.",
      "Mark the important fields as required.",
      "Link the form to a Google Sheet so answers collect in rows.",
      "Share the link on your pages and in your status."
    ],
    tip: "Ask only what you need to deliver. Every extra question loses you an order.",
    warn: "Never ask for card numbers, PINs or passwords in a form.",
    quiz: { q: "Where do Google Forms answers go when linked?", options: ["To a Google Sheet", "To your gallery", "To WhatsApp", "Nowhere"], answer: "To a Google Sheet" }
  },
  {
    id: "sheets",
    title: "Spreadsheets for records",
    group: "Money and records",
    what: "A simple sheet that tells you what you earned and what you are owed.",
    steps: [
      "Open Google Sheets and make columns: date, customer, item, amount, paid, balance.",
      "Enter every sale the same day, not at the end of the month.",
      "Use a formula to add the column, for example =SUM(E2:E100).",
      "Use a second sheet for expenses: rent, stock, transport, data.",
      "Compare income and expenses monthly to see your real profit."
    ],
    tip: "The record you keep daily is worth more than the report you build once. Keep it boring and current.",
    warn: "Do not keep the only copy on one phone. Back the sheet up to Drive.",
    quiz: { q: "Why record sales the same day?", options: ["So the numbers are accurate", "To fill time", "To impress customers", "It is the law"], answer: "So the numbers are accurate" }
  },
  {
    id: "online-payments",
    title: "Getting paid online properly",
    group: "Money and records",
    what: "Payment links, invoices and the habit of confirming before you deliver.",
    steps: [
      "Choose one method and stick to it: mobile money, Paystack or Stripe.",
      "Create a payment link or a simple invoice with the amount and reference.",
      "Send it in writing, with what is being paid for and by when.",
      "Confirm the money in your own account before you release goods.",
      "Keep a receipt or confirmation message for every payment."
    ],
    tip: "One clear way to pay beats four confusing options. Say it in every post.",
    warn: "Screenshots prove nothing. Only your own balance proves a payment.",
    quiz: { q: "What proves a customer has paid?", options: ["A screenshot they send", "Money showing in your own account", "Their promise", "A voice note"], answer: "Money showing in your own account" }
  },
  {
    id: "cv",
    title: "A CV that gets replies",
    group: "Work and freelancing",
    what: "One page, plain, and honest, with the things an employer is looking for.",
    steps: [
      "Keep it to one page, with your name and phone at the top.",
      "Write a short profile: what you do and what you are good at.",
      "List experience with results, for example grew sales by a third.",
      "Add a skills section: digital skills, languages, tools you can use.",
      "Export as PDF and name the file Your-Name-CV."
    ],
    tip: "Match the words in your CV to the words in the advert. Many employers search for them.",
    warn: "Never invent a qualification. It is checked, and it ends the application.",
    quiz: { q: "How long should a CV be for most jobs?", options: ["One page", "Five pages", "Ten pages", "As long as possible"], answer: "One page" }
  },
  {
    id: "freelancing",
    title: "Freelancing sites and first jobs",
    group: "Work and freelancing",
    what: "How to win a first small job online, and what keeps clients coming back.",
    steps: [
      "Create a profile on Upwork or Fiverr with a clear photo and one speciality.",
      "Start with small jobs you can finish quickly and well.",
      "Write proposals that name their problem and your first step, in three lines.",
      "Deliver early, and send one extra useful thing.",
      "Ask for a review after every successful job."
    ],
    tip: "Your first three reviews decide everything. Take smaller jobs at first, and over deliver.",
    warn: "Never pay anyone to get a job, and never work without a funded contract on the platform.",
    quiz: { q: "What matters most at the start on a freelancing site?", options: ["Good early reviews", "Many proposals", "A long profile", "Low prices forever"], answer: "Good early reviews" }
  },
  {
    id: "linkedin",
    title: "LinkedIn for work",
    group: "Work and freelancing",
    what: "A professional profile that recruiters actually find.",
    steps: [
      "Add a clear photo, your real name and a headline that names your skill.",
      "Fill the About section with what you do and what you want next.",
      "Connect with people you have worked or studied with, with a short note.",
      "Post once a week about your work, not about your moods.",
      "Use the Jobs tab and apply with a CV matched to each advert."
    ],
    tip: "The headline is the most read line on LinkedIn. Say what you do, not that you are hardworking.",
    warn: "Do not accept or send money to anyone promising a visa or a job for a fee.",
    quiz: { q: "What is the most read line on a LinkedIn profile?", options: ["The headline", "The photo", "The skills list", "The connections count"], answer: "The headline" }
  },
  {
    id: "2fa",
    title: "Passwords and two-step security",
    group: "Internet and safety",
    what: "The two settings that stop most account theft, including on WhatsApp.",
    steps: [
      "Use a different password for email, mobile money and social media.",
      "Make passwords long: four unrelated words beat a short clever one.",
      "Turn on two-step verification on WhatsApp, Facebook, Google and TikTok.",
      "Save the recovery codes somewhere offline, not only on the phone.",
      "Check the devices list monthly and remove anything you do not recognise."
    ],
    tip: "Your email is the master key. If someone gets it, they can reset everything else.",
    warn: "If a code arrives that you did not ask for, someone has your password. Change it immediately.",
    quiz: { q: "Why is two-step verification important?", options: ["It blocks logins even if your password is stolen", "It makes the phone faster", "It saves data", "It hides your number"], answer: "It blocks logins even if your password is stolen" }
  }
];
