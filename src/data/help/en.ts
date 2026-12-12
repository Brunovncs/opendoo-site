import type { HelpTexts } from "./index";

export const en: HelpTexts<"en"> = {
  "ai-that-controls-your-pc": {
    title: "AI that controls your PC: what it can do on Windows",
    metaTitle: "AI that controls your PC on Windows 11: how it works",
    description: "How to use the AI you already have to take care of Windows 10 and 11: what it can do, what needs your permission and what it costs.",
    answer:
      "Yes, it exists: OpenDoo is a free, open-source app for Windows 10 and 11 that uses the AI you already have (ChatGPT, Gemini, Claude and others) to run ready-made actions on your PC. Each action lists the tools the AI may use, and nothing changes on the computer until you confirm it.",
    steps: [
      "Download OpenDoo from the website and install it. Windows asks for administrator permission, because the app is installed for every user on the PC.",
      "The first time you open it, choose the AI: one you already use (ChatGPT, Gemini, Claude, GitHub Copilot, Cursor or OpenCode), a local AI that runs on your PC (LM Studio or Ollama), OpenRouter or an API key.",
      "If you want to see something before connecting an AI, click See my PC now: OpenDoo shows memory, disks, the programs that open with Windows and unexpected shutdowns, with no AI involved.",
      "On Home, describe what's going on, or open the Store, pick an action, click Add and then Start.",
      "When the AI wants to change something, a card or a plan appears showing what will happen. The change only happens when you click Allow, or when you check the items in the plan and confirm.",
    ],
    sections: [
      {
        heading: "What it costs",
        body: [
          "OpenDoo is free and released under the MIT license: the code is open on GitHub. It doesn't charge anything and doesn't sit between you and the AI.",
          "The AI is yours. If you already pay for ChatGPT, Claude or another one, OpenDoo uses it with your account. Gemini has a free plan with a Google account. A local AI, such as LM Studio or Ollama, is free and runs on your PC, but it needs a computer with plenty of memory to give good answers.",
        ],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI doesn't get free access to the computer. It doesn't take over the mouse and keyboard: it works only with the tools each action lists, such as reading the Windows error history, measuring folders or analyzing a link.",
          "Reading can happen on its own. Changing can't: before any change, a card or a plan appears showing what will happen, and you are the one who confirms it. Personal files that you remove go to the Recycle Bin, where you can restore them, and changes to Windows can be rolled back with the Undo a change action.",
          "Some actions use tools made outside the OpenDoo team, which OpenDoo hasn't reviewed yet. The action's page tells you which ones they are, and the first time, the app asks whether you want to use them.",
        ],
      },
      {
        heading: "What leaves your computer",
        body: [
          "What the AI reads to answer you goes to the AI service you chose, just as it does when you chat with it in the browser. With a local AI, it stays on the PC.",
          "API keys are stored in Windows Credential Manager. Once a day, the app sends an anonymous usage signal (version, language, Windows and how many actions ran or failed), without what you asked, the answers or your files. You can turn it off in Settings, with the Send anonymous usage option.",
        ],
      },
      {
        heading: "When it isn't the right tool",
        body: [
          "OpenDoo only works on Windows 10 and 11. It doesn't fix faulty parts: if the problem is physical, such as a failing SSD or overheating, it helps you figure that out, but the repair is a job for a technician.",
        ],
      },
    ],
  },

  "slow-pc": {
    title: "Why is my PC so slow? How to speed it up",
    metaTitle: "Why is my PC so slow? How to make it faster",
    description: "Find out what slows Windows down (programs that start on their own, a full disk, too little memory) and what to fix first, with or without AI.",
    answer:
      "A slow PC almost always comes down to three things: too many programs opening with Windows, a nearly full disk, or not enough memory for what you do. Start with Task Manager (Ctrl + Shift + Esc) to see what's heavy, turn off what starts on its own and free up space before you think about reinstalling Windows.",
    steps: [
      "In OpenDoo, open the Check my PC action. It only looks: it reads the processor, memory, disks, the programs that open with Windows and the crash history, and tells you the three most important things, without technical terms.",
      "To fix things, use the Why is my PC slow? action. The AI points out what weighs the most, in order, and builds a plan.",
      "In the plan, check what you want to change. You see a preview first, and only what you checked is applied when you click Apply.",
      "If something gets worse, the Undo a change action rolls back what was changed.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        body: [
          "Open Task Manager with Ctrl + Shift + Esc. On the Processes tab, click the Memory or CPU column to see what's using the most right now.",
          "On the Startup apps page (on Windows 10, the Startup tab), right-click anything you don't need as soon as the PC turns on and choose Disable. A program disabled there stays installed and opens normally whenever you want it.",
        ],
        list: [
          "Free up space: when the disk is nearly full, Windows slows down. Check it in Settings > System > Storage.",
          "Restart for real every now and then: with fast startup on, Shut down doesn't clear everything, but Restart does.",
          "Install Windows updates and restart when it asks you to.",
          "Run a full scan in Windows Security if the slowness appeared out of nowhere.",
        ],
      },
      {
        heading: "When the hardware is the problem",
        body: [
          "If the computer has a mechanical hard drive (not an SSD) or 4 GB of memory, tweaks won't help much. Replacing the hard drive with an SSD or adding memory usually makes more of a difference than any cleanup, and it's a job for a technician if you don't have experience.",
          "A fan that's loud all the time and a PC that runs hot can mean dust or old thermal paste: that's also a job for a technician.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "In the Check my PC action, the AI doesn't change any setting and doesn't delete files. In the Why is my PC slow? action, it can turn off programs that open with Windows and other settings that slow things down, but only what you check and confirm, with a preview. It also measures disk and memory use and looks at the services that run in the background.",
          "That action uses agenticdisk, a tool from outside the OpenDoo team that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it.",
        ],
      },
    ],
  },

  "clean-pc": {
    title: "How to clean up your PC and free up space without resetting it",
    metaTitle: "How to clean your PC without resetting: junk files",
    description: "Clear temporary files, caches and forgotten installers on Windows 10 and 11 without resetting, and see what goes before it goes, with or without AI.",
    answer:
      "You can free up a lot of space without resetting Windows: delete the temporary files and caches Windows keeps, and remove the big files and forgotten installers in your folders. Windows does the first part itself in Settings > System > Storage > Temporary files.",
    steps: [
      "In OpenDoo, open the Safe disk cleanup action. The AI finds caches, temporary files and folders that programming tools recreate on their own, with the size of each item.",
      "Check what can go and click Free up. You see a preview of everything first.",
      "Then open the Free up space in my folders action. It measures Downloads, Documents, Pictures, Videos, Music and the Desktop and shows the biggest files and old installers.",
      "Check what you don't want anymore and click Send to the Recycle Bin. If you change your mind, restore it from the Recycle Bin.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        list: [
          "Settings > System > Storage > Temporary files: check what you want to delete and click Remove files.",
          "Turn on Storage Sense on the same screen, so Windows clears temporary files on its own from time to time.",
          "Open Disk Cleanup (type disk cleanup in the Start menu) and click Clean up system files to include leftovers from updates.",
          "In the Downloads folder, sort by size and delete the installers (.exe and .msi files) for programs that are already installed.",
          "Only empty the Recycle Bin when you're sure: after that, the files don't come back.",
        ],
        body: [],
      },
      {
        heading: "What's safe to delete",
        body: [
          "Caches and temporary files are safe to delete: Windows and your programs recreate them when they need them. In Safe disk cleanup, they're deleted for good, without going to the Recycle Bin. Files from your own folders, on the other hand, go to the Recycle Bin in the Free up space in my folders action, so you can restore them.",
          "Don't delete Windows folders by hand, such as System32 or WinSxS, or the files of installed programs: that can stop Windows from starting.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "During the cleanup, the AI doesn't touch your documents, photos, music and videos, and it doesn't empty the Recycle Bin or clear Downloads unless you choose to. That action uses agenticdisk, a tool from outside the OpenDoo team that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it.",
          "In Free up space in my folders, it sees the size and date of your files, but it doesn't open their contents, and it doesn't delete anything for good.",
        ],
      },
      {
        heading: "When cleaning up doesn't solve it",
        body: [
          "If the disk fills up again within a few days, some program is writing too much. And if the disk is small (128 GB or less), a bigger SSD or an external drive for photos and videos will do more than any cleanup.",
        ],
      },
    ],
  },

  "duplicate-files": {
    title: "How to find and delete duplicate files on your PC",
    metaTitle: "Duplicate files on your PC: how to find and delete them",
    description: "Find repeated copies of photos, videos and documents on Windows by comparing their contents, not just their names, and recycle only what you choose.",
    answer:
      "Windows doesn't have its own duplicate finder. The reliable way is to compare what's inside the files, not their names, because copies often have different names, such as photo (1).jpg. OpenDoo's Find duplicate files action does that comparison in your folders and sends to the Recycle Bin only what you check.",
    steps: [
      "In OpenDoo, open the Find duplicate files action.",
      "The AI compares the files in Downloads, Desktop, Documents, Pictures, Videos and Music, even if those folders are in OneDrive.",
      "In each group of copies, OpenDoo already suggests which one to keep: the oldest one that isn't in Downloads or on the Desktop.",
      "Review the checked copies and click Send to the Recycle Bin. For another folder, such as an external drive, ask in the chat and give the full path, such as D:\\Photos.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        body: [
          "In File Explorer, open the folder, switch the view to Details and sort by Size. Files with the same size and similar names, such as report.pdf and report (1).pdf, are likely copies.",
          "Before deleting, open both and make sure they're the same. This method works for a few folders, but it won't find copies with different names, and it can't compare thousands of photos.",
        ],
      },
      {
        heading: "Where all those copies come from",
        body: [
          "Copies show up when the same photo arrives through WhatsApp and through your phone's backup, when a file is downloaded twice (Windows saves it as file (1)), or when a folder is copied somewhere else and the original stays where it was. Photos and videos take up the most space, so they're the best place to start.",
        ],
      },
      {
        heading: "Before you delete",
        list: [
          "Edited photos aren't duplicates: a crop or a filter changes the file, and a comparison by contents won't group the two together.",
          "Files that are only in the OneDrive cloud aren't downloaded to be compared. OpenDoo tells you when that happens.",
          "Only empty the Recycle Bin after you've checked that nothing important went.",
        ],
        body: [],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "The AI compares the files in your personal folders and moves the copies you approve to the Recycle Bin, where you can restore them. It never empties the Recycle Bin and never deletes files for good. The tool that does the comparison is OpenDoo's own.",
        ],
      },
    ],
  },

  "organize-files-with-ai": {
    title: "AI that organizes files on your PC: how to tidy up your folders",
    metaTitle: "AI that organizes files on your PC: tidy your folders",
    description: "Organize Documents and Downloads on Windows with AI: sort bills, contracts and receipts, or installers and media, and see everything before it moves.",
    answer:
      "An AI can read what's lying loose in your folders and suggest a way to organize it, but you make the call. In OpenDoo, the Organize my documents action sorts bills, contracts, receipts and personal documents, and the Organize my Downloads action sorts files by type. Nothing is deleted, and nothing moves until you confirm.",
    steps: [
      "In OpenDoo, open the Organize my documents action. The AI reads the loose documents in your Documents folder, figures out what each one is and shows the suggested organization, with how many files go into each group.",
      "If you agree, confirm. It creates the folders and moves the files inside Documents.",
      "For the Downloads folder, open the Organize my Downloads action. It groups the loose files by type: documents, images, videos, music, archives and installers.",
      "Check the types you want to put away and click Move into their folders. Installers start out unchecked. If you don't like the result, use Undo.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        body: [
          "Create a few folders with clear names, such as Bills, Contracts, Receipts and Personal. Too many folders just become another mess.",
          "In File Explorer, right-click an empty spot and choose Group by > Type: similar files end up together, and you can select and drag them all at once. In Downloads, do this once a month.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "In Organize my documents, the AI reads the documents in the Documents folder, and creates folders and moves files inside it, only with your confirmation. It doesn't touch folders outside Documents and doesn't delete files.",
          "In Organize my Downloads, it sees the loose files and puts the types you check into folders inside Downloads. It doesn't delete or overwrite files.",
          "The tools for these two actions come from OpenDoo and from the official Model Context Protocol project.",
        ],
      },
      {
        heading: "What you should know first",
        body: [
          "To understand a document, the AI reads its text. That text goes to the AI service you connected, just as it would if you pasted the document into a chat. If the folder has sensitive documents, use a local AI, which runs on your PC, or organize that part by hand.",
          "The AI doesn't sort photos by face or place, and it doesn't rename files. For repeated copies, run the Find duplicate files action before you organize.",
        ],
      },
    ],
  },

  "remove-bloatware": {
    title: "How to remove bloatware from Windows 11 safely",
    metaTitle: "How to remove bloatware from Windows 11 safely",
    description: "Remove the free trials, games and ads that came with your PC on Windows 10 and 11, and know what each item is before you remove it.",
    answer:
      "Bloatware is the software that comes installed without you asking for it: antivirus trials, games, manufacturer apps and ads in the Start menu. You can remove most of it in Settings > Apps > Installed apps, and turn off the ads under Personalization. The key is knowing what each item does before you remove it.",
    steps: [
      "In OpenDoo, open the Remove programs that came with the PC action.",
      "The AI lists what came preinstalled from the factory, the apps Windows installs on its own and the ads in the Start menu and on the lock screen, and tells you what each item is.",
      "Check only what you want to remove. You see a preview before anything changes.",
      "Click Apply. If an item needs administrator rights, a Run as administrator button appears, and Windows asks you to confirm.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        list: [
          "Settings > Apps > Installed apps: click the three dots next to the program and then Uninstall.",
          "Settings > Personalization > Start: turn off the recommendations and app suggestions.",
          "Settings > Personalization > Lock screen: turn off the fun facts and tips.",
          "Settings > Privacy & security > General: turn off the advertising ID.",
          "Before removing a lot of things, create a restore point: type create a restore point in the Start menu and click Create.",
        ],
        body: ["If you don't know what a program does, search for its name before you uninstall it."],
      },
      {
        heading: "What not to remove",
        body: [
          "Drivers and manufacturer utilities you use, such as the ones for the touchpad, the audio or a laptop's function keys, can look useless and turn out to be missed later. The same goes for Microsoft Visual C++ and .NET: many programs depend on them.",
          "When in doubt, leave it: a program that doesn't start on its own takes up space, but it doesn't make the PC slower. Some big Windows updates can reinstall apps you removed. Just remove them again.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "The AI sees the installed programs and the Windows ad settings, and it removes only what you check and confirm. That action uses agenticdisk, a tool from outside the OpenDoo team that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it.",
        ],
      },
    ],
  },

  "blue-screen": {
    title: "Blue screen on Windows 11: how to find the cause and fix it",
    metaTitle: "Blue screen on Windows 11: how to fix it for good",
    description: "Find out what causes blue screens and crashes on Windows 10 and 11 from the error history, what to try first and when a part is faulty.",
    answer:
      "A blue screen is Windows stopping so nothing gets damaged, and its error code tells you where to start. Check the history in Reliability Monitor, update Windows and your drivers, and undo whatever changed shortly before the crashes began. If they keep happening after that, it may be faulty memory, a failing disk or overheating.",
    steps: [
      "In OpenDoo, open the Blue screens and crashes action.",
      "The AI reads the blue screen history with each error's code, unexpected shutdowns, the hardware errors Windows records and services that fail at startup.",
      "It explains the pattern of the crashes (when, how often, with which code) and the most likely cause.",
      "If there's something for you to do, the steps appear on screen, with the question Did the crashes stop? so you can keep going until it's fixed.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        list: [
          "Type reliability in the Start menu and open View reliability history. Each red X is a failure; click it to see the details and the code.",
          "Write down the blue screen code, such as MEMORY_MANAGEMENT or IRQL_NOT_LESS_OR_EQUAL, and search for it along with your PC's model.",
          "Install Windows updates, and download the graphics and chipset drivers from the manufacturer's website.",
          "If the crashes started after you installed a driver or program, uninstall it, or roll back the driver in Device Manager.",
          "Run Windows Memory Diagnostic (type mdsched in the Start menu) to test the memory.",
        ],
        body: [],
      },
      {
        heading: "When it's a job for a technician",
        body: [
          "Crashes with a different code every time, hardware errors in the history, or a PC that shuts down by itself when it gets hot usually point to a part: memory, SSD, power supply or cooling. In those cases, take it to a technician and show them the history.",
          "Don't delete the memory dump files, the records Windows writes when it crashes: they help the technician find the cause.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "The AI reads the Windows error history and the list of drivers. It doesn't touch drivers on its own. That action uses agenticdisk, a tool from outside the OpenDoo team that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it.",
          "For programs that keep closing by themselves with an error, use the Check my PC action instead.",
        ],
      },
    ],
  },

  "can-my-pc-run-it": {
    title: "Can my PC run this game? How to compare it with the requirements",
    metaTitle: "Can my PC run this game? Check the requirements",
    description: "See your PC's processor, memory and graphics card and compare them with a game's or program's minimum and recommended requirements before you buy.",
    answer:
      "To know whether your PC can run a game, compare four things with the official requirements: processor, memory, graphics card and free space, plus the Windows version. You'll find yours in Task Manager, on the Performance tab, and the game's on its official page or store page, under System requirements.",
    steps: [
      "In OpenDoo, open the Can my PC handle this game or program? action and type the name of the game or program.",
      "The AI reads this computer's processor, memory, free space, Windows version and graphics cards.",
      "It looks up the minimum and recommended requirements online. Before opening each page, OpenDoo shows you the address and asks for your permission.",
      "You get an item-by-item comparison and a verdict: runs well, runs at the minimum or won't run, along with what holds it back the most and which page the requirements came from.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        list: [
          "Open Task Manager (Ctrl + Shift + Esc) and go to the Performance tab: there you'll find the processor, the memory and the GPU, which is the graphics card.",
          "In Settings > System > About, check the Windows version.",
          "In File Explorer, under This PC, check how much free space the disk has.",
          "Open the game's page in the store (Steam, Epic, Microsoft Store) and compare with the minimum and recommended System requirements.",
        ],
        body: [
          "If the PC has two graphics cards, one integrated and one dedicated, compare with the dedicated one, which is the one that runs games.",
        ],
      },
      {
        heading: "The limits of the comparison",
        body: [
          "Comparing processors and graphics cards from different generations is only approximate. The AI says when it isn't sure instead of guessing, and it doesn't make up performance numbers. Running at the minimum usually means low graphics settings and a lower resolution.",
          "A laptop in battery saver mode performs worse: play with it plugged in.",
        ],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI sees the processor, memory, disks and graphics card, and looks up the requirements online. It doesn't install or download the game or program.",
          "The search uses DuckDuckGo Search, a community tool that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it.",
        ],
      },
    ],
  },

  "slow-wifi": {
    title: "Slow Wi-Fi on your PC: how to find the cause and fix it",
    metaTitle: "Slow Wi-Fi on your PC? How to find the cause",
    description: "Find out whether slow Wi-Fi comes from a weak signal, the wrong band, the router or your provider, and what to test first on Windows 10 and 11.",
    answer:
      "Slow Wi-Fi has three common causes: a weak signal, a crowded 2.4 GHz band, or an internet provider delivering less than you pay for. Test close to the router and, if you can, with a cable: if it's slow over the cable too, the problem is the provider; if only the Wi-Fi is slow, it's the signal or the router.",
    steps: [
      "In OpenDoo, open the Find out why the Wi-Fi is slow action. If you know it, say what speed you pay for.",
      "The AI reads the Wi-Fi signal, the band (2.4, 5 or 6 GHz) and the channel, measures the response time and speed and compares them with what you pay for.",
      "You get the most likely cause and what to try first, with the steps on screen and the question Did it work?.",
      "If the internet drops completely or nothing loads, use the Diagnose my internet action, which checks the network adapter, the router, the DNS (the service that turns site names into addresses) and the speed.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        list: [
          "Restart the router: unplug it, wait 30 seconds and plug it back in.",
          "Move closer to the router and test again. Walls, mirrors and microwaves get in the way of the signal.",
          "If your network has a name with 5G or 5 GHz in it, connect to it when you're near the router: it's faster, but it doesn't reach as far.",
          "Run one speed test with the PC on a cable and another on Wi-Fi, and compare both with the plan on your internet bill.",
          "Check whether another device is downloading something big at the same time.",
        ],
        body: [],
      },
      {
        heading: "When it's a job for the provider or a technician",
        body: [
          "If the speed over the cable is well below what you pay for at different times of day, call your provider with the test results. If the router is old and doesn't have the 5 GHz band, replacing it usually helps more than any tweak on the PC.",
        ],
      },
      {
        heading: "What the AI can and can't touch",
        body: [
          "The AI sees the Wi-Fi signal, band and channel and measures the internet's response time and speed. It doesn't change network or router settings. The tools for this action are OpenDoo's own.",
          "If you don't say what speed you pay for, it doesn't guess: it tells you where to find that number and compares only with the speed of the link between the PC and the router.",
        ],
      },
    ],
  },

  "scam-message": {
    title: "How to tell if a text or WhatsApp message is a scam",
    metaTitle: "How to tell if a message is a scam (WhatsApp, SMS)",
    description: "The signs of a scam in a WhatsApp message, text or email, how to check it without clicking the link and what to do if you've already fallen for it.",
    answer:
      "Be suspicious of any message that rushes you, asks for a money transfer or a code, or comes from someone saying they changed their number. Don't click the link and don't reply: check by calling the person or company on a number you already had. A well-made scam looks real, so the rule is to check through another channel.",
    steps: [
      "In OpenDoo, open the Check if a message is a scam action and paste the whole message.",
      "The AI looks for the signs of a scam in the text: urgency, a request for an instant bank transfer or a code, a generic sender, spelling mistakes.",
      "It analyzes each link without contacting the site: the site's real name, swapped letters that imitate a bank or a store, link shorteners and how old the domain is.",
      "If the message mentions a company, it searches whether this scam has already been reported. At the end, you get the level of risk and what to do.",
    ],
    sections: [
      {
        heading: "The most common signs",
        list: [
          "Pressure: your account will be blocked today, last chance, pay now.",
          "A request for an instant bank transfer, for a code that came by text message, or for a photo of your ID.",
          "Hi, I changed my number, save this one: the fake relative scam.",
          "A link with swapped letters or extra words, such as bank-secure-app.",
          "An offer that's too good to be true: an easy job, a prize, a product that's far too cheap.",
        ],
        body: [],
      },
      {
        heading: "How to check without OpenDoo",
        body: [
          "Call the person on their old number, or contact the company through the official app or a website you open yourself. Never share WhatsApp's six-digit code: with it, the scammer takes over your account. In WhatsApp, turn on two-step verification in Settings > Account.",
        ],
      },
      {
        heading: "If you've already fallen for it",
        body: [
          "If you sent money, call your bank right away and ask whether the transfer can be stopped or reversed: the sooner you call, the better the chance. Report it to the police. If you gave away a password or a code, change the password and warn your contacts.",
        ],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI reads the text you paste, analyzes the links without touching the site and searches whether the scam has been reported. It doesn't visit the links unless you agree: visiting tells the site's owner, and in a scam that can confirm the message reached a real person. It never says something is 100% safe.",
          "The search uses DuckDuckGo Search, a community tool that OpenDoo hasn't reviewed yet; the first time, the app asks whether you want to use it. The text you paste goes to the AI you connected.",
        ],
      },
    ],
  },

  "safe-link": {
    title: "How to check if a link is safe before you click",
    metaTitle: "How to check if a link is safe before you click",
    description: "How to read an address to tell whether a link can be trusted: the real domain, swapped letters, link shorteners and sites created very recently.",
    answer:
      "Look at the site name that comes right before the first / and check that it's exactly the company's, with no swapped letters and no extra words. Link shorteners hide where you're going, and the padlock only means the connection is encrypted, not that the site is honest. When in doubt, type the company's address yourself.",
    steps: [
      "In OpenDoo, open the Check a link before clicking action and paste the link.",
      "The AI analyzes the address without contacting the site.",
      "It explains which real site is behind the link, whether the name imitates another one, whether it's a link shortener and whether the domain was created recently.",
      "You get a verdict: looks trustworthy, has warning signs, or looks like a scam. If you want to know where the link leads, it only visits the site after you agree.",
    ],
    sections: [
      {
        heading: "How to check without OpenDoo",
        list: [
          "Find the domain: in https://www.mybank.com.secure-payment.net/login, the real site is secure-payment.net, not the bank.",
          "Look for swapped letters: rn instead of m, 1 instead of l, 0 instead of o.",
          "Be wary of extra words stuck onto the name, such as secure, app, update or support.",
          "Link shorteners (bit.ly and similar) hide the destination: don't open one if you don't know who sent it.",
          "A WHOIS lookup shows when a domain was created; for a country-code domain, the registry's own lookup usually shows the creation date too. A bank or store site created a few days ago is a sign of a scam.",
        ],
        body: [],
      },
      {
        heading: "Why just opening it to see isn't enough",
        body: [
          "Opening the link already tells the site's owner that someone clicked. In a scam, that confirms your number or email belongs to a real person. That's why the action analyzes the address without visiting and explains the risk before any visit.",
          "No analysis can guarantee a site is safe. An honest site can also be hacked. For banking and shopping, use the official app.",
        ],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI analyzes the address without touching the site and visits the site only if you agree. It never fills in or submits anything on the site. The tool is OpenDoo's own.",
        ],
      },
    ],
  },

  "password-leaked": {
    title: "How to check if my password has been leaked",
    metaTitle: "How to check if your password was leaked (safely)",
    description: "Check whether a password appears in known data leaks without sending the password to anyone, and what to change first if it shows up.",
    answer:
      "You can check whether a password appears in known leaks in the Have I Been Pwned database without sending the password: only the first 5 characters of a code calculated from it leave the computer. If the password shows up, change it everywhere you use it.",
    steps: [
      "In OpenDoo, open the See if my passwords leaked action.",
      "Type the password into OpenDoo's protected box. Never type the password in the chat.",
      "OpenDoo calculates a code from the password and looks up only the first 5 characters of that code. The password doesn't go to the AI or to the internet.",
      "You see how many times it appeared in leaks, and the AI explains what to change first.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        body: [
          "On haveibeenpwned.com, the Passwords page does the same lookup in the browser, also sending only the start of the code. On the home page, you can check whether your email address appeared in a leak.",
          "The password managers in Google Chrome and Microsoft Edge, and apps such as Bitwarden, also warn you when a saved password shows up in a leak.",
        ],
      },
      {
        heading: "How it can check without sending the password",
        body: [
          "The computer turns the password into a 40-character code, and the code can't be turned back into the password. Only the first 5 characters go to the database, which sends back every leaked code that starts the same way, hundreds of them. The final comparison happens on your PC, so the database never knows which password you checked.",
        ],
      },
      {
        heading: "If the password showed up",
        list: [
          "Change the password for your main email account first: whoever gets into it can reset all the others.",
          "Then change the ones for your bank and online stores, and for every account where you reused that password.",
          "Use a different password for each place, stored in a password manager.",
          "Turn on two-step verification wherever you can.",
        ],
        body: [],
      },
      {
        heading: "The limits",
        body: [
          "Not showing up doesn't mean the password is strong or that it has never leaked: it means it isn't in the leaks the database knows about. The action checks a password, not your email address. And if someone has already gotten into one of your accounts, change the password and sign out of the other sessions in that account's settings.",
        ],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI doesn't see your password: it only gets how many times the password appeared. The lookup uses the first 5 characters of a code made from the password, and the password itself doesn't leave the computer.",
        ],
      },
    ],
  },

  "summarize-youtube-video": {
    title: "How to summarize a YouTube video with AI for free",
    metaTitle: "Summarize a YouTube video with AI: how to do it free",
    description: "Summarize a YouTube video as text from its captions, with the main points in order, using the AI you already have or a free AI.",
    answer:
      "An AI summarizes a YouTube video by reading its captions, even the automatic ones. You can open the transcript on YouTube itself and paste it into an AI, or use OpenDoo's Summarize a YouTube video action, which fetches the captions and gives you the main points in order. It's free if you use a free AI.",
    steps: [
      "In OpenDoo, open the Summarize a YouTube video action and paste the video's link.",
      "OpenDoo shows you the address and asks for your permission before fetching the captions.",
      "The AI sums it up in up to 6 main points, in the order they come up, and says who the video is worth watching for.",
      "For long videos, it tells you how far the summary goes.",
    ],
    sections: [
      {
        heading: "How to do it without OpenDoo",
        body: [
          "On YouTube on a computer, open the video's description, click more and then Show transcript. Copy the text, paste it into an AI and ask for a summary in bullet points. For long videos, paste it in parts.",
        ],
      },
      {
        heading: "When it's worth it",
        body: [
          "A summary works best for videos where the talking carries the content: lessons, talks, tutorials, news and product reviews. For music videos, gaming videos or vlogs with little talking, the summary says little, because the captions have little to summarize.",
        ],
      },
      {
        heading: "What it costs",
        body: [
          "OpenDoo is free. The summary is made by the AI you connect: with a local AI, such as LM Studio or Ollama, or with Gemini's free plan, it costs nothing. With a subscription, it uses your account.",
        ],
      },
      {
        heading: "The limits",
        list: [
          "It only works on videos with captions, even automatic ones. Without captions, the AI tells you so and doesn't make up the content.",
          "The summary comes from what is said. Anything that only appears on screen, such as a chart, is left out.",
          "For very long videos, it reads one part and tells you how far the summary goes.",
          "The captions come from an internal YouTube route, which can change. If it changes, the action may stop working until an OpenDoo update.",
        ],
        body: [],
      },
      {
        heading: "What the AI can and can't do",
        body: [
          "The AI fetches the video's captions over the internet and sends nothing other than the video's address. The tool that fetches the captions is OpenDoo's own.",
        ],
      },
    ],
  },
};
