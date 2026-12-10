import 'unload_guard_io.dart'
    if (dart.library.js_interop) 'unload_guard_web.dart';

class StudioUnloadGuard {
  final StudioUnloadGuardImpl _impl = StudioUnloadGuardImpl();

  void setUnsavedChanges(bool hasUnsaved) =>
      _impl.setUnsavedChanges(hasUnsaved);

  void dispose() => _impl.dispose();
}
