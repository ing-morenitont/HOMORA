import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:go_router/go_router.dart';
import 'package:google_fonts/google_fonts.dart';
import '../../data/auth_repository.dart';
import '../../../../core/theme/app_theme.dart';
import '../../../../core/widgets/homora_dialog.dart';

class RegisterScreen extends ConsumerStatefulWidget {
  const RegisterScreen({super.key});

  @override
  ConsumerState<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends ConsumerState<RegisterScreen> {
  final _nameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _isLoading = false;
  bool _obscurePassword = true;

  Future<void> _register() async {
    if (_emailController.text.isEmpty || _passwordController.text.isEmpty || _nameController.text.isEmpty) return;
    
    setState(() => _isLoading = true);
    try {
      await ref.read(authRepositoryProvider).signUp(
        _emailController.text.trim(),
        _passwordController.text.trim(),
      );
      // Cerramos sesión inmediatamente para que el router no nos saque de la pantalla
      await ref.read(authRepositoryProvider).signOut();
      
      if (mounted) {
        showHomoraDialog(
          context: context,
          title: '¡Listo!',
          message: 'Tu cuenta se encuentra\nregistrada en el sistema',
          buttonText: 'Ingresar',
          onPressed: () {
            Navigator.of(context).pop();
            if (context.mounted) {
              context.go('/login');
            }
          },
        );
      }
    } on FirebaseAuthException catch (e) {
      if (mounted) {
        String errorMessage = 'No fue posible conectar con el\nservidor\nVuelve a intentarlo más tarde';
        if (e.code == 'email-already-in-use') {
          errorMessage = 'El correo electrónico ya\nestá registrado';
        } else if (e.code == 'invalid-email') {
          errorMessage = 'El formato del correo es\ninválido';
        } else if (e.code == 'weak-password') {
          errorMessage = 'La contraseña debe tener al\nmenos 6 caracteres';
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

  Future<void> _registerWithGoogle() async {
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
                    'Crea una cuenta',
                    style: GoogleFonts.comicNeue(
                      fontSize: 16,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.textBrown,
                    ),
                  ),
                ),
                const SizedBox(height: 48),
                TextField(
                  controller: _nameController,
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
                    hintText: 'Nombre completo',
                    floatingLabelBehavior: FloatingLabelBehavior.never,
                  ),
                  style: GoogleFonts.comicNeue(color: AppTheme.textBrown, fontWeight: FontWeight.bold),
                  textCapitalization: TextCapitalization.words,
                  textInputAction: TextInputAction.next,
                ),
                const SizedBox(height: 16),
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
                  onSubmitted: (_) => _register(),
                ),
                const SizedBox(height: 48),
                ElevatedButton(
                  onPressed: _isLoading ? null : _register,
                  child: _isLoading 
                    ? const SizedBox(
                        height: 24, width: 24, 
                        child: CircularProgressIndicator(strokeWidth: 2, color: AppTheme.creamBackground),
                      )
                    : Text('Registrar', style: GoogleFonts.comicNeue(fontSize: 20, fontWeight: FontWeight.bold)),
                ),
                const SizedBox(height: 16),
                OutlinedButton.icon(
                  onPressed: _isLoading ? null : _registerWithGoogle, 
                  icon: Image.asset('assets/images/google-logo.png', height: 24),
                  label: Text(
                    'Registrar con Google',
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
