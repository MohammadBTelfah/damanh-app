import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:damanah_app/i18n/i18n.dart';
import 'package:damanah_app/widgets/auth_layout.dart';
import 'package:damanah_app/widgets/ui.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppLang.instance.set('en');
  });

  test('national ID accepts births before and after 2000', () {
    expect(nationalIdValidator('2000000000'), isNull);
    expect(nationalIdValidator('9000000000'), isNull);
    for (final bad in ['', '1000000000', '900000000', '90000000000']) {
      expect(nationalIdValidator(bad), isNotNull, reason: bad);
    }
  });

  test('password refuses what the server refuses', () {
    expect(strongPasswordValidator('DemoPass1!'), isNull);
    expect(strongPasswordValidator('Demo-Pass1!'), contains('Use only'));
    expect(strongPasswordValidator('DemoPass12'), contains('Add a symbol'));
  });

  test('connection errors read as plain words in both languages', () async {
    const offline = "Failed to load: ClientException with SocketException: Failed host lookup: 'x.com', uri=https://x.com/api";
    expect(friendlyError(offline), 'No connection. Check your internet and try again');
    expect(friendlyError('TimeoutException after 0:01:30.000000: Future not completed'), startsWith('The server took too long'));
    expect(friendlyError('Exception: Invalid credentials'), 'Invalid credentials');
    await AppLang.instance.set('ar');
    expect(friendlyError(offline), startsWith('لا يوجد اتصال'));
  });
}
