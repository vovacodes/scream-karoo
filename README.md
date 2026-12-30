# Scream!

Karaoke for your Hammerhead Karoo 3. Follow the lyrics, control playback and see how many watts you put into each song.

**[Watch the preview](https://vovacodes.github.io/scream-karoo/#preview) · [Install on Karoo](https://vovacodes.github.io/scream-karoo/#install) · [Releases](https://github.com/vovacodes/scream-karoo/releases) · [Get help](https://github.com/vovacodes/scream-karoo/issues)**

## Install version 0.8

1. Open this page on your iPhone. Pair your Karoo 3 with Hammerhead Companion and connect the Karoo to Wi-Fi.
2. Press and hold **[Scream-0.8.apk](https://github.com/vovacodes/scream-karoo/releases/download/v0.8/Scream-0.8.apk)**. Choose **Share → Hammerhead Companion**. Confirm **Install** on your Karoo. You can install over 0.5, 0.6 or 0.7.
3. While stopped, play music on your iPhone and open **Apps → Extensions → Scream! → Open**. Scream! connects through Companion automatically. Your music login stays on your phone.
4. To add a ride field, long-press a data field on a ride page. Choose **Scream! → Scream!** for the song and artist or **Scream! → Track Power** for average and peak watts. Tap the checkmark. Tap either field for lyrics and the down arrow to return to your ride.

[Hammerhead’s installation guide](https://support.hammerhead.io/hc/en-us/articles/31576497036827-Companion-App-Sideloading) · [Release checksum](https://github.com/vovacodes/scream-karoo/releases/download/v0.8/Scream-0.8.apk.sha256) · [FAQ](https://vovacodes.github.io/scream-karoo/#faq)

## Track Power

Record a ride with your power meter and start a song. **AVG** and **PEAK** show the average watts and best one-second effort for this play. A trophy under each label marks your previous best in watts for that track. The live peak turns amber as you approach your record and green when you beat it. Try the offline demo for a simulated ride.

Track Power is on by default. Qualifying plays stay on your Karoo, even if you discard the ride. Tap the gear on the welcome screen to review **Power history** or switch off **Track Power**. [How efforts qualify](https://vovacodes.github.io/scream-karoo/#track-power) · [What’s stored and how to erase it](privacy.md#track-power)

## Screenshots

<img src="screenshots/welcome.png" alt="The welcome screen at Karoo 3 resolution" width="240"> <img src="screenshots/demo.png" width="240" alt="The offline demo with lyrics and simulated average and peak watts">

## Compatibility and privacy

Designed for Karoo 3 and iPhone. Android phones are untested. The Companion media interface is undocumented and may change with firmware updates. If Companion is unavailable, the player can use a direct iPhone Bluetooth connection. See [connection help](https://vovacodes.github.io/scream-karoo/#connection).

The song and artist field uses Companion. Open the player while stopped to look up lyrics over Wi-Fi or Companion. Some songs have plain lyrics or no match.

Track details go to LRCLIB to find lyrics. See [privacy and data use](https://vovacodes.github.io/scream-karoo/#privacy) and [LRCLIB API authorization](https://lrclib.net/developers/authorizations/nsegmDnQU1AG91B9DqAtjW9PD2Z4Mh73_BgaL6U2ldI). Lyrics belong to their respective rights holders.

## Downloads and support

This repository hosts the website, installation notes, screenshots and signed downloads. App source is private. Updates use the same release certificate.

- Android application ID `dev.vovacodes.scream`
- Signing certificate SHA-256 `5000d912eab10084011ed1c62cb1202f75c2f717e57991743f1a52653857f58a`
- [Report an issue](https://github.com/vovacodes/scream-karoo/issues). Please omit personal details, device identifiers and other sensitive information.

Independent project by [vovacodes](https://github.com/vovacodes). Unaffiliated with Hammerhead, Spotify or Apple. The APK includes the notices for Hammerhead’s karoo-ext interfaces.
