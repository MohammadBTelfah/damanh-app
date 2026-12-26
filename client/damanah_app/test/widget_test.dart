import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:damanah_app/i18n/i18n.dart';
import 'package:damanah_app/screens/role_selection_screen.dart';
import 'package:damanah_app/theme/app_theme.dart';

/// The first screen opens in both languages with its two choices.
void main() {
  for (final (lang, client, contractor) in [
    ('en', 'Continue as client', 'Continue as contractor'),
    ('ar', 'المتابعة كعميل', 'المتابعة كمقاول'),
  ]) {
    testWidgets('first screen in $lang', (tester) async {
      SharedPreferences.setMockInitialValues({});
      await AppLang.instance.set(lang);
      await tester.pumpWidget(MaterialApp(theme: AppTheme.dark, home: const RoleSelectionScreen()));
      await tester.pumpAndSettle();
      expect(find.text(client), findsOneWidget);
      expect(find.text(contractor), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }
}
