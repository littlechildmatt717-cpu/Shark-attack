# Shark Attack

A 3D shark game for Android. The game is one file: `www/index.html`.

## Build it on GitHub

1. Make a new GitHub repository and upload everything in this folder, including the hidden `.github` folder.
2. Open the **Actions** tab. "Build Shark Attack" starts by itself (or press **Run workflow**).
3. When it goes green, open the run and download **shark-attack-test-apk**. Unzip it and install the `.apk` to try the game on your phone.

If your upload missed the `.github` folder, press **Add file > Create new file**, name it `.github/workflows/build-android.yml` and paste in the contents of that file.

## Get the Google Play file

Google Play needs a signed `.aab`. In the repository, go to **Settings > Secrets and variables > Actions** and add these four secrets:

| Secret | What it is |
| --- | --- |
| `KEYSTORE_BASE64` | your `.jks` key file turned into text (below) |
| `KEYSTORE_PASSWORD` | the key file's password |
| `KEY_ALIAS` | the key's alias |
| `KEY_PASSWORD` | the key's password (often the same as above) |

You can use a key you already have, or make one on a computer with Java:

    keytool -genkeypair -v -keystore shark.jks -alias shark -keyalg RSA -keysize 2048 -validity 10000

Turn the key file into text, then paste that text into `KEYSTORE_BASE64`:

- Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("shark.jks"))`
- Mac or Linux: `base64 < shark.jks`

Run the workflow again and download **shark-attack-google-play**. Never upload the `.jks` file itself to GitHub, and keep a backup of it.

## Before the first Google Play upload

- The package name is `com.sharkattackreef.game`. It can never change after the first upload. To change it first, edit `capacitor.config.json`, the top line of `android-src/MainActivity.java`, and the folder path in the workflow.
- Put your email address in `docs/privacy.html`. To give it a web link, use **Settings > Pages**, choose your branch and the `/docs` folder. The page ends in `/privacy.html`.
- The version number goes up by itself with every build.

## What is in here

- `www/` the game
- `android-res/`, `splash/` app icon and start screen
- `android-src/` full screen mode
- `store/` Google Play icon, banner, phone pictures and listing text
- `docs/` privacy policy
