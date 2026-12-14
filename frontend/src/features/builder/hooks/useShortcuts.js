import { useEffect } from 'react';
import { useBuilderStore } from '../store/useBuilderStore.js';

/**
 * Phím tắt Studio: Ctrl/Cmd+Z (Undo), Ctrl/Cmd+Y hoặc Shift+Ctrl/Cmd+Z (Redo), Delete/Backspace (Xóa khối)
 */
export function useShortcuts() {
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const selectedNodeId = useBuilderStore((s) => s.selectedNodeId);
  const rootNodeId = useBuilderStore((s) => s.rootNodeId);
  const deleteNode = useBuilderStore((s) => s.deleteNode);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable) {
        return;
      }

      const isMod = event.ctrlKey || event.metaKey;

      if (isMod && event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
      } else if ((isMod && event.key.toLowerCase() === 'y') || (isMod && event.shiftKey && event.key.toLowerCase() === 'z')) {
        event.preventDefault();
        redo();
      } else if ((event.key === 'Delete' || event.key === 'Backspace') && selectedNodeId && selectedNodeId !== rootNodeId) {
        event.preventDefault();
        deleteNode(selectedNodeId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, selectedNodeId, rootNodeId, deleteNode]);
}
