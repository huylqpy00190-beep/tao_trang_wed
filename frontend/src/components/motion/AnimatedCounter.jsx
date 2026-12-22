import React, { createElement, forwardRef, useEffect, useMemo, useState } from 'react';
import { normalizeTimeSeconds, useInViewOnce } from './useInViewOnce.js';
import './motion.css';

/**
 * Tách thông minh chuỗi số liệu nhà hàng thành { prefix, target, decimals, thousandSep, decimalSep, suffix, raw, hasNumber }.
 * Hỗ trợ các định dạng thực tế trong dự án:
 *  - "12+"        -> target: 12, decimals: 0, suffix: "+"
 *  - "68.000+"    -> target: 68000, thousandSep: ".", suffix: "+"
 *  - "2,800+"     -> target: 2800, thousandSep: ",", suffix: "+"
 *  - "4.9 ★"      -> target: 4.9, decimals: 1, decimalSep: ".", suffix: " ★"
 *  - "4,9 / 5.0"  -> target: 4.9, decimals: 1, decimalSep: ",", suffix: " / 5.0"
 *  - "35 Ngày"    -> target: 35, suffix: " Ngày"
 *  - "100%"       -> target: 100, suffix: "%"
 *  - "05:30 AM"   -> giữ nguyên chuỗi thời gian (không đếm sai định dạng giờ)
 */
export function parseCounterValue(input) {
  if (typeof input === 'number' && Number.isFinite(input)) {
    const isFloat = !Number.isInteger(input);
    return {
      hasNumber: true,
      raw: String(input),
      prefix: '',
      target: input,
      decimals: isFloat ? (String(input).split('.')[1]?.length || 1) : 0,
      thousandSep: '',
      decimalSep: '.',
      suffix: '',
    };
  }

  const raw = String(input ?? '');
  // Không chạy hiệu ứng đếm trên chuỗi giờ (VD: "05:30 AM", "19:00") hoặc khoảng số ("8–24")
  if (/\d{1,2}:\d{2}/.test(raw) || /\d+\s*[–-]\s*\d+/.test(raw)) {
    return { hasNumber: false, raw };
  }

  const match = raw.match(/^([^\d+-]*?)([+-]?\d[\d.,]*)(.*)$/);
  if (!match) {
    return { hasNumber: false, raw };
  }

  const [, prefix, numToken, suffix] = match;

  // Phân biệt dấu phân cách hàng nghìn ("68.000", "1.250.000", "2,800") với dấu thập phân ("4.9", "4,85")
  const dotParts = numToken.split('.');
  const commaParts = numToken.split(',');

  let normalized = numToken;
  let thousandSep = '';
  let decimalSep = '.';
  let decimals = 0;

  if (dotParts.length > 1 && commaParts.length === 1) {
    const isDotThousands =
      dotParts.slice(1).every((part) => part.length === 3) && dotParts[0].replace(/^[+-]/, '').length >= 1;
    if (isDotThousands) {
      thousandSep = '.';
      normalized = dotParts.join('');
    } else if (dotParts.length === 2) {
      decimalSep = '.';
      decimals = dotParts[1].length;
    }
  } else if (commaParts.length > 1 && dotParts.length === 1) {
    const isCommaThousands =
      commaParts.slice(1).every((part) => part.length === 3) && commaParts[0].replace(/^[+-]/, '').length >= 1;
    if (isCommaThousands) {
      thousandSep = ',';
      normalized = commaParts.join('');
    } else if (commaParts.length === 2) {
      decimalSep = ',';
      decimals = commaParts[1].length;
      normalized = commaParts.join('.');
    }
  } else if (dotParts.length > 1 && commaParts.length > 1) {
    // Kết hợp cả dấu chấm và dấu phẩy (VD: "1,250.50" hoặc "1.250,50")
    const lastDot = numToken.lastIndexOf('.');
    const lastComma = numToken.lastIndexOf(',');
    if (lastDot > lastComma) {
      thousandSep = ',';
      decimalSep = '.';
      decimals = numToken.length - lastDot - 1;
      normalized = numToken.replace(/,/g, '');
    } else {
      thousandSep = '.';
      decimalSep = ',';
      decimals = numToken.length - lastComma - 1;
      normalized = numToken.replace(/\./g, '').replace(',', '.');
    }
  }

  const target = Number(normalized);
  if (!Number.isFinite(target)) {
    return { hasNumber: false, raw };
  }

  return {
    hasNumber: true,
    raw,
    prefix,
    target,
    decimals: Math.min(decimals, 3),
    thousandSep,
    decimalSep,
    suffix,
  };
}

function formatNumberWithPattern(current, parsed, explicitOverrides = {}) {
  const decimals = explicitOverrides.decimals ?? parsed.decimals ?? 0;
  const thousandSep = explicitOverrides.separator ?? parsed.thousandSep ?? '';
  const decimalSep = parsed.decimalSep || '.';
  const prefix = explicitOverrides.prefix ?? parsed.prefix ?? '';
  const suffix = explicitOverrides.suffix ?? parsed.suffix ?? '';

  const fixed = current.toFixed(decimals);
  const [intPartRaw, decPart] = fixed.split('.');
  const sign = intPartRaw.startsWith('-') ? '-' : '';
  const digits = sign ? intPartRaw.slice(1) : intPartRaw;

  const groupedInt = thousandSep
    ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep)
    : digits;

  const joinedNumber = decPart !== undefined ? `${sign}${groupedInt}${decimalSep}${decPart}` : `${sign}${groupedInt}`;
  return `${prefix}${joinedNumber}${suffix}`;
}

function easeOutExpo(t) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * AnimatedCounter:
 * - Chạy số tăng dần mượt mà bằng `requestAnimationFrame` với `tabular-nums` chống giật chữ.
 * - Tự động đọc được cả số thuần (`value={150}`) lẫn chuỗi định dạng của Nhà hàng (`value="68.000+"`, `"4.9 ★"`, `"35 Ngày"`).
 * - Ở Chế độ Thiết kế Builder Studio hoặc `prefers-reduced-motion`: hiển thị ngay con số đích cuối cùng để dễ chỉnh sửa.
 */
export const AnimatedCounter = forwardRef(function AnimatedCounter(
  {
    as = 'span',
    value,
    to,
    from = 0,
    prefix,
    suffix,
    decimals,
    separator,
    duration = 1.5,
    delay = 0,
    threshold = 0.2,
    once = true,
    className = '',
    style,
    ...rest
  },
  forwardedRef
) {
  const rawTarget = value !== undefined ? value : to;
  const parsed = useMemo(() => parseCounterValue(rawTarget), [rawTarget]);

  const { ref, isInView, shouldAnimate } = useInViewOnce({
    threshold,
    once,
    externalRef: forwardedRef,
  });

  const finalFormatted = useMemo(() => {
    if (!parsed.hasNumber) return parsed.raw;
    return formatNumberWithPattern(parsed.target, parsed, { prefix, suffix, decimals, separator });
  }, [parsed, prefix, suffix, decimals, separator]);

  const [displayText, setDisplayText] = useState(() => {
    if (!shouldAnimate || !parsed.hasNumber) return finalFormatted;
    return formatNumberWithPattern(from, parsed, { prefix, suffix, decimals, separator });
  });

  useEffect(() => {
    if (!parsed.hasNumber || !shouldAnimate) {
      setDisplayText(finalFormatted);
      return undefined;
    }

    if (!isInView) {
      setDisplayText(formatNumberWithPattern(from, parsed, { prefix, suffix, decimals, separator }));
      return undefined;
    }

    const durationMs = Math.max(250, normalizeTimeSeconds(duration, 1.5) * 1000);
    const delayMs = normalizeTimeSeconds(delay, 0) * 1000;
    const startVal = Number(from) || 0;
    const endVal = parsed.target;

    let rafId = 0;
    let delayTimer = 0;
    let startTime = null;

    const tick = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = easeOutExpo(progress);
      const currentVal = startVal + (endVal - startVal) * eased;

      if (progress < 1) {
        setDisplayText(
          formatNumberWithPattern(currentVal, parsed, { prefix, suffix, decimals, separator })
        );
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayText(finalFormatted);
      }
    };

    const startAnimation = () => {
      rafId = window.requestAnimationFrame(tick);
    };

    if (delayMs > 0) {
      delayTimer = window.setTimeout(startAnimation, delayMs);
    } else {
      startAnimation();
    }

    return () => {
      if (delayTimer) window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [
    parsed,
    shouldAnimate,
    isInView,
    from,
    duration,
    delay,
    prefix,
    suffix,
    decimals,
    separator,
    finalFormatted,
  ]);

  return createElement(
    as,
    {
      ref,
      style,
      className: `agy-tabular-nums whitespace-nowrap ${className}`.trim(),
      ...rest,
    },
    shouldAnimate && parsed.hasNumber ? displayText : finalFormatted
  );
});

export default AnimatedCounter;
