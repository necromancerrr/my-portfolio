import { useRef, useState, type KeyboardEvent } from 'react';
import { pressKey } from './Keyboard';

export const pages = ['work', 'experience', 'about', 'contact', 'resume', 'home'] as const;
export type Destination = typeof pages[number];

export default function usePrompt(
  navigate: (to: Destination) => void,
  skip: () => void,
  click: () => void,
) {
  const input = useRef<HTMLInputElement>(null);
  const [menu, setMenu] = useState('');
  const [filled, setFilled] = useState(false);

  function update() {
    setFilled(!!input.current?.value);
    setMenu('');
  }

  function clear() {
    if (input.current) input.current.value = '';
    update();
  }

  function escape() {
    if (input.current?.value || menu) clear();
    else skip();
  }

  function submit(value = input.current?.value ?? '') {
    const command = value.trim().toLowerCase();
    clear();
    if (command === 'clear') return;
    if (command === 'help' || command === '?') {
      setMenu('Choose a page');
      return;
    }
    const target = pages.find(page => page === command);
    if (command && !target) {
      setMenu('Try one of these');
      return;
    }
    navigate(target ?? 'home');
  }

  // Keep the native selection so a physical and an illustrated key can be
  // used interchangeably. Only tapping the input opens a mobile keyboard.
  function edit(key: string) {
    const el = input.current!;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    const move = (next: number) => {
      const pos = Math.max(0, Math.min(el.value.length, next));
      el.setSelectionRange(pos, pos);
    };

    switch (key) {
      case 'Esc': return escape();
      case 'Enter': return submit();
      case 'Help': return submit('help');
      case 'Clear': return clear();
      case 'Home': return move(0);
      case 'End': return move(el.value.length);
      case '←': return move(start === end ? start - 1 : start);
      case '→': return move(start === end ? end + 1 : end);
      case '↑':
      case '↓': {
        const index = pages.findIndex(page => page === el.value.toLowerCase());
        const next = index < 0 ? (key === '↓' ? 0 : pages.length - 1)
          : (index + (key === '↓' ? 1 : -1) + pages.length) % pages.length;
        el.value = pages[next];
        break;
      }
      case 'Backspace':
        el.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
        break;
      case 'Del':
        el.setRangeText('', start, start === end ? Math.min(el.value.length, end + 1) : end, 'end');
        break;
      case 'Tab': {
        const completion = pages.find(page => page.startsWith(el.value.toLowerCase()));
        if (!completion) return submit('help');
        el.value = completion;
        break;
      }
      default:
        if (key === 'Space') key = ' ';
        if (key.length !== 1 || el.value.length - (end - start) >= el.maxLength) return;
        el.setRangeText(key, start, end, 'end');
    }
    update();
  }

  function hardware(event: KeyboardEvent<HTMLDialogElement>) {
    const { key, target, currentTarget } = event;
    const el = input.current!;
    if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.ctrlKey || currentTarget.dataset.launch) return;
    if ((key === 'Enter' || key === ' ') && target instanceof HTMLButtonElement) return;
    if (pressKey(currentTarget, key) && key !== 'Enter') click();
    if (key === 'Enter') {
      event.preventDefault();
      submit();
    } else if (key === 'ArrowUp' || key === 'ArrowDown') {
      event.preventDefault();
      edit(key === 'ArrowUp' ? '↑' : '↓');
    } else if (target !== el && (key.length === 1 || key === 'Backspace')) {
      event.preventDefault();
      el.focus({ preventScroll: true });
      edit(key);
    }
  }

  function virtual(key: string) {
    const el = input.current!;
    const dialog = el.closest('dialog')!;
    if (dialog.dataset.launch) return;
    if (key !== 'Enter') click();
    if (matchMedia('(pointer: fine)').matches) el.focus({ preventScroll: true });
    edit(key);
  }

  return { input, filled, menu, update, clear, submit, escape, hardware, virtual };
}
