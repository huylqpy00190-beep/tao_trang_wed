import 'dart:js_interop';

@JS('window')
external _UnloadWindow get _window;

extension type _UnloadWindow._(JSObject _) implements JSObject {
  external void addEventListener(String type, JSFunction listener);
  external void removeEventListener(String type, JSFunction listener);
}

extension type _BeforeUnloadEvent._(JSObject _) implements JSObject {
  external void preventDefault();
  external set returnValue(String value);
}

class StudioUnloadGuardImpl {
  JSFunction? _listener;
  bool _protecting = false;

  void setUnsavedChanges(bool hasUnsaved) {
    _protecting = hasUnsaved;
    if (hasUnsaved && _listener == null) {
      final fn = ((_BeforeUnloadEvent event) {
        if (!_protecting) return;
        event.preventDefault();
        event.returnValue = '';
      }).toJS;
      _listener = fn;
      _window.addEventListener('beforeunload', fn);
    } else if (!hasUnsaved && _listener != null) {
      _window.removeEventListener('beforeunload', _listener!);
      _listener = null;
    }
  }

  void dispose() {
    _protecting = false;
    if (_listener != null) {
      _window.removeEventListener('beforeunload', _listener!);
      _listener = null;
    }
  }
}
