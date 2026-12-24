# Setting up Odograph

Odograph shows which services your cars are due for, based on their mileage. You tick off work as it gets done.

You don't need to know anything about computers to set it up. There are two ways to use it.

## Option A: Use the website (easiest)

Nothing to install.

1. Open **https://zerwynf.github.io/Odograph/**
2. Choose your car's year, make, model and engine.
3. Type in the current mileage and click **Build my schedule**.
4. To add another car, click the car's name at the top of the page, fill in the form, and click **Add vehicle**.

Your cars are saved in the web browser you used. They are not sent to anyone.

### Put it on an Android phone

1. On the phone, open **https://zerwynf.github.io/Odograph/** in Chrome.
2. Tap the three-dot menu, then **Add to Home screen**. If it offers **Install**, choose that.
3. Open Odograph from its new icon. After the first time, it also works without internet.

Cars you enter on the phone stay on the phone. They don't sync with your computer.

Use Option B if your car isn't in the list, or if you want your own copy on your computer.

## Option B: Have ChatGPT set it up on your computer

You need a Windows or Mac computer, a ChatGPT account, and the ChatGPT **desktop app**. The ChatGPT website and phone app can't install things on your computer.

### Before you start

For each car, write down:

- Year, make and model
- Engine, if you know it (for example "2.5L gas" or "hybrid")
- Current mileage
- Any services you remember, with rough mileage (optional)

### Steps

1. Download the ChatGPT desktop app from **https://chatgpt.com/download/**, install it, and sign in.
2. In your **Documents** folder, make a new empty folder named **Odograph**.
3. In the ChatGPT app, choose **Codex** in the sidebar. (It may be in a menu that says "ChatGPT".)
4. Open the **Odograph** folder you just made as the project.
5. Copy everything in the box below, paste it into the message box, and send it.
6. Answer ChatGPT's questions about your cars.
7. ChatGPT will ask permission to do things such as downloading Odograph or installing a free program called Node.js. Read each request, and approve it if it matches what the prompt describes. Your computer may also ask for your password. Type that only into your computer's own window, never into the chat.
8. When it's finished, double-click **Start Odograph** on your desktop, then click **Load my vehicles**.

### The prompt to paste

```text
Please set up an app called Odograph on this computer for me. I am not technical, so do the work yourself, explain things in plain English, and ask me one question at a time. Ask my permission before installing anything. Never ask me to type a password into this chat.

Odograph is a car maintenance tracker. It is a small React and Vite web app that runs on my own computer and saves its data in my web browser. The code is public: https://github.com/zerwynf/Odograph

First, check that you can run commands and edit files on this computer. If you can't, stop and tell me to open the ChatGPT desktop app, choose Codex, and open my Odograph folder.

STEP 1: ASK ABOUT MY CARS
For each car, ask for the year, make, model, engine, current mileage, an optional nickname, and any past services I remember with rough mileage. If I don't know the engine, help me work it out. Do not ask for my VIN or license plate.

STEP 2: INSTALL
1. Check whether Node.js 22 or newer is installed. If not, install the current LTS version from the official source (on Windows: winget install --id OpenJS.NodeJS.LTS; on a Mac: the installer from nodejs.org).
2. Download https://github.com/zerwynf/Odograph/archive/refs/heads/main.zip and put the app's files directly in the folder we have open, so package.json is at the top level. I don't need Git or a GitHub account. If the folder already has Odograph in it, ask me before replacing anything.
3. Run "npm ci", then "npm test". All tests should pass at this point. If Windows PowerShell blocks npm, use npm.cmd instead of changing security settings.

STEP 3: ADD MY CARS
1. Read src/types.ts, src/data/catalog.ts, src/data/schedules.ts and src/data/seed.ts.
2. If a car is not in catalog.ts, add its make, model, years and engine in the same format. If its model year is outside FIRST_YEAR to LAST_YEAR, widen those too.
3. Cars without their own entry in schedules.ts use the generic schedule. Tell me which of my cars this applies to. If I want a more exact schedule, use the maker's official maintenance schedule for that exact car and show me the source and intervals before adding them. Never guess intervals. The key must be exactly "make|model|engine", matching catalog.ts.
4. Replace the demo car in seedVehicles() in src/data/seed.ts with my cars. The first car's id must be "v2", because the app opens that one; give the others different ids.
5. For past services I'm sure about, add them to that car's "done" list. Keys look like "oil@30000": the service id, then a scheduled mileage that exists in that car's schedule. The value is { at: mileage when it was done }. Put anything that doesn't fit the schedule in "custom". Don't mark anything done that I didn't tell you about.
6. In src/components/EmptyState.tsx, change the button text "Load the demo 2020 RAV4" to "Load my vehicles".
7. Run "npm test" again. Tests in src/lib/schedule.test.ts that check the old demo RAV4 are now expected to fail. Any failure in src/data/catalog.test.ts, or any other failure, is a real problem: fix it.
8. Run "npm run build" and fix any errors.

STEP 4: MAKE IT EASY TO OPEN
Create a double-click launcher named "Start Odograph" on my actual desktop (check where it is; it may be inside OneDrive). Use a .cmd file on Windows, or an executable .command file on a Mac. It should go to the Odograph folder, run "npm run preview -- --port 4173 --strictPort --open", and stay open so I can read any error. Always use port 4173, because my saved data is tied to that address. Do not make the app available to other devices.

STEP 5: CHECK IT
Run the launcher's command, confirm http://localhost:4173 loads, then stop anything you started so the launcher can use that port. Ask me to double-click "Start Odograph" and click "Load my vehicles". Confirm with me that each car and its mileage is right.

STEP 6: WRAP UP
Tell me in a few short sentences how to open Odograph, update my mileage, mark a service done, and close it. Tell me that a long overdue list at first is normal, because the app only knows about past services I told you about. Remind me that the schedules are approximate and my owner's manual has the final say. Tell me about anything you couldn't finish.
```

## Using it day to day

- **Open it:** double-click **Start Odograph**. A plain text window opens along with the app. Leave that window open while you use Odograph.
- **Update mileage:** type the new number in the **Odometer** box.
- **Finished a service:** tick its box.
- **Other work, such as a repair:** click **Log a service**.
- **Close it:** close the browser tab and the text window.

Changes save by themselves.

## Good to know

- **A long "overdue" list at first is normal.** Odograph doesn't know what was done before you started using it. Tick off the services you know were done.
- **The schedules are approximate.** Many cars use a general schedule, and it goes by mileage only, not time. Always go by your owner's manual.
- **Use the same web browser every time.** Your records live in that browser on that computer. Clearing its browsing data, or clicking **Clear all data** in Odograph, erases them.
- **The website and your own copy don't share records.** Pick one and stick with it.

## If something goes wrong

- **The page won't load:** make sure the Start Odograph text window is still open. If not, double-click **Start Odograph** again.
- **It says the port is already in use:** Odograph is probably already running. Go to **http://localhost:4173** in your browser.
- **ChatGPT says it can't reach your computer:** check that you're in the desktop app with **Codex** chosen and the Odograph folder open.
- **Anything else:** copy the message you see, paste it to ChatGPT, and say "Please fix this and explain it simply."
