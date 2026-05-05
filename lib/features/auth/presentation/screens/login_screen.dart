import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:go_router/go_router.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../data/auth_repository.dart';
import '../../../../core/theme/app_theme.dart';
import '../../../../core/widgets/homora_dialog.dart';

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;
  bool _obscurePassword = true;

  Future<void> _login() async {
    if (_emailController.text.isEmpty || _passwordController.text.isEmpty) return;
    
    setState(() => _isLoading = true);
    try {
      await ref.read(authRepositoryProvider).signIn(
        _emailController.text.trim(),
        _passwordController.text.trim(),
      );
    } on FirebaseAuthException catch (e) {
      if (mounted) {
        String errorMessage = 'No fue posible conectar con el\nservidor\nVuelve a intentarlo más tarde';
        if (e.code == 'user-not-found' || e.code == 'invalid-email' || e.code == 'wrong-password' || e.code == 'invalid-credential') {
          errorMessage = 'El correo o la contraseña\nson incorrectos';
        } else if (e.code == 'user-disabled') {
          errorMessage = 'Esta cuenta ha sido\ndeshabilitada';
        } else if (e.code == 'network-request-failed') {
          errorMessage = 'Verifica tu conexión a\ninternet';
        }
        showHomoraDialog(
          context: context,
          title: '¡Ups!',
          message: errorMessage,
          buttonText: 'Aceptar',
          onPressed: () => Navigator.of(context).pop(),
        );
      }
    } catch (e) {
      if (mounted) {
        showHomoraDialog(
          context: context,
          title: '¡Ups!',
          message: 'Ha ocurrido un error inesperado',
          buttonText: 'Aceptar',
          onPressed: () => Navigator.of(context).pop(),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Future<void> _loginWithGoogle() async {
    setState(() => _isLoading = true);
    try {
      await ref.read(authRepositoryProvider).signInWithGoogle();
    } on PlatformException catch (e) {
      if (mounted) {
        showHomoraDialog(
          context: context,
          title: '¡Ups!',
          message: e.code == 'network_error' 
            ? 'Verifica tu conexión a internet' 
            : 'Ocurrió un error al intentar\nconectar con Google',
          buttonText: 'Aceptar',
          onPressed: () => Navigator.of(context).pop(),
        );
      }
    } catch (e) {
      if (mounted) {
        showHomoraDialog(
          context: context,
          title: '¡Ups!',
          message: 'No fue posible conectar con Google\nVuelve a intentarlo más tarde',
          buttonText: 'Aceptar',
          onPressed: () => Navigator.of(context).pop(),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppTheme.creamBackground,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: AppTheme.textBrown, size: 28),
          onPressed: () => context.pop(),
        ),
      ),
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            physics: const BouncingScrollPhysics(),
            padding: const EdgeInsets.symmetric(horizontal: 40),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Center(
                  child: Text(
                    '¡Hola!',
                    style: GoogleFonts.comicNeue(
                      fontSize: 48,
                      fontWeight: FontWeight.bold,
                      color: AppTheme.accentOrange,
                      letterSpacing: -1,
                    ),
                  ),
                ),
                const SizedBox(height: 8),
                Center(
                  child: Text(
                    'Inicia sesión para ingresar',
                    style: GoogleFonts.comicNeue(
                      fontSize: 16,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.textBrown,
                    ),
                  ),
                ),
                const SizedBox(height: 48),
                TextField(
                  controller: _emailController,
                  contextMenuBuilder: (context, editableTextState) {
                    final filteredItems = editableTextState.contextMenuButtonItems.where((item) {
                      return item.type == ContextMenuButtonType.cut ||
                             item.type == ContextMenuButtonType.copy ||
                             item.type == ContextMenuButtonType.paste ||
                             item.type == ContextMenuButtonType.selectAll;
                    }).toList();
                    return AdaptiveTextSelectionToolbar.buttonItems(
                      anchors: editableTextState.contextMenuAnchors,
                      buttonItems: filteredItems,
                    );
                  },
                  decoration: const InputDecoration(
                    hintText: 'Correo electrónico',
                    floatingLabelBehavior: FloatingLabelBehavior.never,
                  ),
                  style: GoogleFonts.comicNeue(color: AppTheme.textBrown, fontWeight: FontWeight.bold),
                  keyboardType: TextInputType.emailAddress,
                  textInputAction: TextInputAction.next,
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: _passwordController,
                  contextMenuBuilder: (context, editableTextState) {
                    final filteredItems = editableTextState.contextMenuButtonItems.where((item) {
                      return item.type == ContextMenuButtonType.cut ||
                             item.type == ContextMenuButtonType.copy ||
                             item.type == ContextMenuButtonType.paste ||
                             item.type == ContextMenuButtonType.selectAll;
                    }).toList();
                    return AdaptiveTextSelectionToolbar.buttonItems(
                      anchors: editableTextState.contextMenuAnchors,
                      buttonItems: filteredItems,
                    );
                  },
                  obscureText: _obscurePassword,
                  decoration: InputDecoration(
                    hintText: 'Contraseña',
                    floatingLabelBehavior: FloatingLabelBehavior.never,
                    suffixIcon: IconButton(
                      icon: Icon(
                        _obscurePassword ? Icons.visibility_off_outlined : Icons.visibility_outlined,
                        color: AppTheme.textBrown,
                      ),
                      onPressed: () {
                        setState(() {
                          _obscurePassword = !_obscurePassword;
                        });
                      },
                    ),
                  ),
                  style: GoogleFonts.comicNeue(color: AppTheme.textBrown, fontWeight: FontWeight.bold),
                  textInputAction: TextInputAction.done,
                  onSubmitted: (_) => _login(),
                ),
                Align(
                  alignment: Alignment.centerRight,
                  child: TextButton(
                    onPressed: () {},
                    child: Text(
                      '¿Olvidaste tu contraseña?',
                      style: GoogleFonts.comicNeue(
                        fontSize: 14,
                        fontWeight: FontWeight.w600,
                        color: AppTheme.textBrown,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 24),
                ElevatedButton(
                  onPressed: _isLoading ? null : _login,
                  child: _isLoading 
                    ? const SizedBox(
                        height: 24, width: 24, 
                        child: CircularProgressIndicator(strokeWidth: 2, color: AppTheme.creamBackground),
                      )
                    : Text('Iniciar sesión', style: GoogleFonts.comicNeue(fontSize: 20, fontWeight: FontWeight.bold)),
                ),
                const SizedBox(height: 16),
                OutlinedButton.icon(
                  onPressed: _isLoading ? null : _loginWithGoogle, 
                  icon: Image.asset('assets/images/google-logo.png', height: 24),
                  label: Text(
                    'Continuar con Google',
                    style: GoogleFonts.comicNeue(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  style: OutlinedButton.styleFrom(
                    foregroundColor: AppTheme.textBrown,
                    side: BorderSide(color: AppTheme.textBrown.withOpacity(0.3), width: 1.5),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    minimumSize: const Size(double.infinity, 56),
                  ),
                ),
                const SizedBox(height: 40),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
