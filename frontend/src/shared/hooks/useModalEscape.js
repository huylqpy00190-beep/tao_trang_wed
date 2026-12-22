import { useEffect, useRef } from 'react';

const modalEscapeStack = [];

/**
 * Đóng modal / drawer đang ở lớp trên cùng khi bấm phím Escape
 * và tùy chọn khóa cuộn trang nền (`body` scroll lock).
 */
export function useModalEscape(isOpen, onClose, { lockScroll = true } = {}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handler = () => {
      onCloseRef.current?.();
    };
    modalEscapeStack.push(handler);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && modalEscapeStack[modalEscapeStack.length - 1] === handler) {
        e.stopPropagation();
        handler();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    let prevOverflow;
    if (lockScroll && typeof document !== 'undefined') {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      const idx = modalEscapeStack.lastIndexOf(handler);
      if (idx !== -1) modalEscapeStack.splice(idx, 1);
      if (lockScroll && typeof document !== 'undefined') {
        document.body.style.overflow = prevOverflow || '';
      }
    };
  }, [isOpen, lockScroll]);
}
