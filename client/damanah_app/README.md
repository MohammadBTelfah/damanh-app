# Damanah app

The Flutter app for homeowners and contractors, in Arabic and English. See the [main README](../../README.md) for the whole project.

```bash
flutter pub get
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:5000
```

Without `API_BASE_URL` the app uses the published server.

Text is written in English with `tr('...')`, and Arabic lives in `lib/i18n/ar.json`. After editing it:

```bash
node tool/gen_ar.js     # rebuilds lib/i18n/ar.dart
node tool/check_ar.js   # finds text without Arabic
```
