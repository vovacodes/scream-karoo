# Scream! and your data

Scream! reads track details and playback timing from your paired phone. It sends controls to the phone when you tap them. Your music account stays on your phone.

When Karoo requests the optional ride field, Scream! listens to Companion for the title and artist until Karoo releases the field. The field itself makes no lyric requests and writes nothing to the ride file. The profile editor uses sample text. Tapping the song area opens the full player and starts lyric lookup.

To find lyrics, Scream! sends the song title, artist and, when available, album and duration to [LRCLIB](https://lrclib.net/) over HTTPS. This can happen with any media player that supplies title and artist. The request identifies the app and version. The connection may go through Hammerhead Companion. See [LRCLIB’s privacy policy](https://lrclib.net/privacy).

Scream! remembers the last working phone’s Bluetooth address for direct connection, your text size and Track Power preferences on the Karoo. Up to 24 lyric results stay in memory while the app runs.

When you switch to another screen, Scream! can keep receiving media updates for up to one minute so you can switch back quickly. It starts no new lyric lookups while in the background. An in-progress lookup may finish. Closing the player or tapping Back ends the subscription immediately.

Close the player to stop lyric lookups. Remove the original ride field from the profile to stop its separate media subscription. Bluetooth pairings are managed separately in system settings. **Try demo** works offline and its simulated song is never recorded.

## Track Power

Track Power is on by default. Scream! listens for Karoo ride state. During rides it follows Companion playback independently of the visible screen and reads power while recording. The direct iPhone connection contributes only while the player is open. Pausing suspends measurement. Hiding a field or closing lyrics does not switch tracking off.

For each qualifying play, Scream! keeps the artist, title, album when available, duration, date and time, ride grouping, play order, measured time, average watts, peak watts and peak position in a private local database. It saves no raw wattage trace, location, lyrics or phone identifier in that database. Track Power makes no network requests and writes nothing to the ride file. The separate lyric lookup described above still applies when the player opens.

Turn off **Settings → Track Power** to stop collection. Saved results remain until you delete them. Discarding a ride on Karoo leaves qualifying plays in local history. While stopped, open **Settings → Power history → All time → Clear power history** and confirm to erase all saved plays and records. Karoo ride files stay intact. Clearing Scream! app data or uninstalling it removes its local preferences and history. Preview and public installations keep separate histories.
