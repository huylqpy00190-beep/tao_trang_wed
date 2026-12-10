import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/auth/auth_provider.dart';
import '../../core/localization/generated/app_localizations.dart';
import '../../core/network/api_client.dart';
import '../../shared/widgets/app_components.dart';

class AuthScreen extends ConsumerStatefulWidget {
  const AuthScreen({this.register = false, super.key});

  final bool register;

  @override
  ConsumerState<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends ConsumerState<AuthScreen> {
  final _formKey = GlobalKey<FormState>();
  final _email = TextEditingController();
  final _password = TextEditingController();
  final _name = TextEditingController();
  final _business = TextEditingController();

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    _name.dispose();
    _business.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    final controller = ref.read(authProvider.notifier);
    if (widget.register) {
      await controller.register(
        email: _email.text.trim(),
        password: _password.text,
        name: _name.text.trim(),
        businessName: _business.text.trim(),
      );
    } else {
      await controller.login(
        email: _email.text.trim(),
        password: _password.text,
      );
    }
    final result = ref.read(authProvider);
    if (!mounted) return;
    if (result.hasError) {
      AppToast.show(context, apiErrorMessage(result.error!), error: true);
    } else if (result.valueOrNull != null) {
      context.go('/app/business');
    }
  }

  @override
  Widget build(BuildContext context) {
    final strings = AppLocalizations.of(context)!;
    final auth = ref.watch(authProvider);
    final busy = auth.isLoading;
    return Scaffold(
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 460),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.all(32),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      const Icon(Icons.waves_rounded, size: 44),
                      const SizedBox(height: 16),
                      Text(
                        'Studio Sandbox',
                        textAlign: TextAlign.center,
                        style: Theme.of(context).textTheme.headlineMedium,
                      ),
                      const SizedBox(height: 8),
                      Text(
                        widget.register
                            ? 'Bắt đầu dựng website doanh nghiệp'
                            : 'Đăng nhập vào workspace của bạn',
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 28),
                      if (widget.register) ...[
                        AppTextField(
                          controller: _name,
                          label: 'Tên của bạn',
                          validator: (v) => v == null || v.trim().isEmpty
                              ? 'Vui lòng nhập tên.'
                              : null,
                        ),
                        const SizedBox(height: 16),
                        AppTextField(
                          controller: _business,
                          label: strings.businessName,
                          validator: (v) => v == null || v.trim().isEmpty
                              ? 'Vui lòng nhập tên doanh nghiệp.'
                              : null,
                        ),
                        const SizedBox(height: 16),
                      ],
                      AppTextField(
                        controller: _email,
                        label: strings.email,
                        keyboardType: TextInputType.emailAddress,
                        validator: (v) => v == null || !v.contains('@')
                            ? 'Email không hợp lệ.'
                            : null,
                      ),
                      const SizedBox(height: 16),
                      AppTextField(
                        controller: _password,
                        label: strings.password,
                        obscureText: true,
                        validator: (v) =>
                            v == null || v.length < (widget.register ? 12 : 1)
                            ? widget.register
                                  ? 'Mật khẩu tối thiểu 12 ký tự.'
                                  : 'Vui lòng nhập mật khẩu.'
                            : null,
                      ),
                      const SizedBox(height: 24),
                      AppButton(
                        label: widget.register
                            ? strings.signUp
                            : strings.signIn,
                        icon: widget.register
                            ? Icons.person_add_alt
                            : Icons.login,
                        busy: busy,
                        onPressed: _submit,
                      ),
                      const SizedBox(height: 12),
                      TextButton(
                        onPressed: busy
                            ? null
                            : () => context.go(
                                widget.register ? '/login' : '/register',
                              ),
                        child: Text(
                          widget.register
                              ? 'Đã có tài khoản? Đăng nhập'
                              : 'Chưa có tài khoản? Tạo workspace',
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
