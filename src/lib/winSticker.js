import { awardSticker } from './stickers';

/**
 * For games with their own win screen: adds the next friend to the sticker book
 * and shows it flying in (`StickerToast`). `useCelebration` does this by itself.
 */
export function winSticker() {
  const sticker = awardSticker();
  if (sticker) window.dispatchEvent(new CustomEvent('arthur:sticker', { detail: sticker }));
  return sticker;
}
