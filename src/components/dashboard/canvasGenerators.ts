import { ShopConfig } from '../../types';
import { ShowToastFn } from './dashboardTypes';

export interface TabletopStandOptions {
  shopConfig: ShopConfig;
  activeStoreLink: string;
  tabletopColor: 'emerald' | 'indigo' | 'amber' | 'rose';
  tabletopSlogan: string;
  tabletopQrInitials: boolean;
  showToast: ShowToastFn;
}

export function downloadTabletopStand({
  shopConfig,
  activeStoreLink,
  tabletopColor,
  tabletopSlogan,
  tabletopQrInitials,
  showToast
}: TabletopStandOptions) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 850;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bgGradient = ctx.createLinearGradient(0, 0, 0, 850);
  let accentHex = '#10B981';
  if (tabletopColor === 'emerald') {
    bgGradient.addColorStop(0, '#022C22');
    bgGradient.addColorStop(1, '#064E3B');
    accentHex = '#10B981';
  } else if (tabletopColor === 'indigo') {
    bgGradient.addColorStop(0, '#1E1B4B');
    bgGradient.addColorStop(1, '#312E81');
    accentHex = '#6366F1';
  } else if (tabletopColor === 'amber') {
    bgGradient.addColorStop(0, '#451A03');
    bgGradient.addColorStop(1, '#78350F');
    accentHex = '#F59E0B';
  } else if (tabletopColor === 'rose') {
    bgGradient.addColorStop(0, '#4C0519');
    bgGradient.addColorStop(1, '#881337');
    accentHex = '#F43F5E';
  }

  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, 600, 850);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(15, 15, 570, 820);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.strokeRect(30, 30, 540, 790);
  ctx.setLineDash([]);

  ctx.fillStyle = accentHex;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(160, 55, 280, 42, 10);
  } else {
    ctx.rect(160, 55, 280, 42);
  }
  ctx.fill();

  ctx.font = 'bold 13px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('WE ARE ON WHATSAPP!', 300, 81);

  ctx.font = 'extrabold 32px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('SCAN TO ORDER', 300, 155);

  ctx.font = 'semibold 15px sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fillText(tabletopSlogan, 300, 192);

  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
  ctx.shadowBlur = 20;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(140, 240, 320, 320, 24);
  } else {
    ctx.rect(140, 240, 320, 320);
  }
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 4;
  ctx.strokeRect(160, 260, 280, 280);

  const drawAnchor = (x: number, y: number) => {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(x, y, 64, 64);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + 10, y + 10, 44, 44);
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(x + 18, y + 18, 28, 28);
  };

  drawAnchor(175, 275);
  drawAnchor(360, 275);
  drawAnchor(175, 460);

  ctx.fillStyle = '#0F172A';
  for (let r = 0; r < 24; r++) {
    for (let c = 0; c < 24; r += r % 3 === 0 ? 2 : 1, c += c % 4 === 0 ? 3 : 1) {
      if ((r < 7 && c < 7) || (r > 16 && c < 7) || (r < 7 && c > 16)) continue;

      const px = 180 + c * 10.5;
      const py = 280 + r * 10.5;
      if (px >= 165 && px <= 420 && py >= 265 && py <= 520) {
        ctx.fillRect(px, py, 8 + (r % 2), 8 + (c % 2));
      }
    }
  }

  if (tabletopQrInitials) {
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(300, 400, 28, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    const initials = shopConfig.name.substring(0, 2).toUpperCase() || 'WS';
    ctx.fillText(initials, 300, 406);
  }

  ctx.font = 'extrabold 28px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText(`🛍️ ${shopConfig.name}`, 300, 625);

  if (shopConfig.slogan) {
    ctx.font = 'italic 14px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText(`"${shopConfig.slogan}"`, 300, 660);
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(100, 700, 400, 52, 16);
  } else {
    ctx.rect(100, 700, 400, 52);
  }
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = 'bold 20px monospace';
  ctx.fillStyle = accentHex;
  ctx.textAlign = 'center';
  ctx.fillText(activeStoreLink, 300, 733);

  ctx.font = '500 11px sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillText('Order instantly in 2 clicks. Powered by Wa.Store Builder', 300, 792);

  try {
    const url = canvas.toDataURL('image/png');
    const dlLink = document.createElement('a');
    dlLink.href = url;
    dlLink.download = `${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}-table-stand.png`;
    dlLink.click();
    showToast('Tabletop QR Counter flyer downloaded!', 'success');
  } catch (e) {
    showToast('Canvas download blocked — you can screenshot the live preview instead.', 'error');
  }
}

export interface StoryPosterOptions {
  shopConfig: ShopConfig;
  activeStoreLink: string;
  posterPreset: 'gold' | 'neon' | 'organic';
  posterTitle: string;
  showToast: ShowToastFn;
}

export function downloadStoryPoster({
  shopConfig,
  activeStoreLink,
  posterPreset,
  posterTitle,
  showToast
}: StoryPosterOptions) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 1138;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1138);
  let accentHex = '#10B981';

  if (posterPreset === 'organic') {
    bgGrad.addColorStop(0, '#0F172A');
    bgGrad.addColorStop(0.5, '#1E293B');
    bgGrad.addColorStop(1, '#020617');
    accentHex = '#34D399';
  } else if (posterPreset === 'neon') {
    bgGrad.addColorStop(0, '#090514');
    bgGrad.addColorStop(0.6, '#180B35');
    bgGrad.addColorStop(1, '#050209');
    accentHex = '#D946EF';
  } else if (posterPreset === 'gold') {
    bgGrad.addColorStop(0, '#1C1917');
    bgGrad.addColorStop(0.5, '#292524');
    bgGrad.addColorStop(1, '#0C0A09');
    accentHex = '#F59E0B';
  }

  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 640, 1138);

  const drawOrb = (cx: number, cy: number, r: number, color: string) => {
    const rGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
    rGrad.addColorStop(0, color);
    rGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.fill();
  };

  drawOrb(100, 300, 200, `${accentHex}20`);
  drawOrb(540, 800, 250, `${accentHex}15`);

  ctx.strokeStyle = `${accentHex}40`;
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, 580, 1078);

  ctx.strokeStyle = `${accentHex}15`;
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, 556, 1054);

  ctx.fillStyle = accentHex;
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(180, 75, 280, 33, 8);
  } else {
    ctx.rect(180, 75, 280, 33);
  }
  ctx.fill();

  ctx.font = 'bold 11px monospace';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.fillText('WHATSAPP SHOPPING IS HERE', 300, 95);

  ctx.font = 'extrabold 36px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';

  const words = posterTitle.split(' ');
  let line1 = '';
  let line2 = '';
  for (let i = 0; i < words.length; i++) {
    if ((line1 + words[i]).length < 24 && line2 === '') {
      line1 += words[i] + ' ';
    } else {
      line2 += words[i] + ' ';
    }
  }

  ctx.fillText(line1.trim(), 300, 185);
  if (line2) {
    ctx.fillText(line2.trim(), 300, 235);
  }

  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
  ctx.shadowBlur = 30;

  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(120, 310, 400, 595, 36);
  } else {
    ctx.rect(120, 310, 400, 595);
  }
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#E5DDD5';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(132, 322, 376, 571, 24);
  } else {
    ctx.rect(132, 322, 376, 571);
  }
  ctx.fill();

  ctx.fillStyle = '#075E54';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(132, 322, 376, 52, [24, 24, 0, 0]);
  } else {
    ctx.rect(132, 322, 376, 52);
  }
  ctx.fill();

  ctx.font = 'bold 13px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.fillText(`🛍️ ${shopConfig.name}`, 155, 353);

  ctx.font = '400 9px sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fillText('Online catalog active', 155, 366);

  const drawChatBubble = (txt: string, isMe: boolean, y: number) => {
    ctx.shadowColor = 'rgba(0,0,0,0.06)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = isMe ? '#E2F9CD' : '#FFFFFF';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(isMe ? 210 : 152, y, 280, 52, 10);
    } else {
      ctx.rect(isMe ? 210 : 152, y, 280, 52);
    }
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#333333';
    ctx.font = 'semibold 10px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(txt, isMe ? 222 : 164, y + 20);

    ctx.font = 'normal 9px monospace';
    ctx.fillStyle = '#888888';
    ctx.fillText('Tap checkout to buy...', isMe ? 222 : 164, y + 38);
  };

  drawChatBubble(`"I'd love to order from your Wa.Store!"`, false, 400);
  drawChatBubble(`"Absolutely! Here's our catalog link: "`, true, 470);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(190, 545, 280, 110, 12);
  } else {
    ctx.rect(190, 545, 280, 110);
  }
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#10B981';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`🚀 ${activeStoreLink}`, 205, 574);

  ctx.fillStyle = '#1E293B';
  ctx.font = 'extrabold 12px sans-serif';
  ctx.fillText(shopConfig.name, 205, 595);

  ctx.fillStyle = '#64748B';
  ctx.font = 'normal 9.5px sans-serif';
  ctx.fillText('Order products instantly in 2 clicks.', 205, 615);
  ctx.fillText('Zero app installations to checkout!', 205, 631);

  ctx.fillStyle = '#25D366';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(190, 675, 280, 36, 10);
  } else {
    ctx.rect(190, 675, 280, 36);
  }
  ctx.fill();

  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('💬 TAP TO ORDER VIA WHATSAPP', 330, 697);

  ctx.font = 'bold 24px monospace';
  ctx.fillStyle = accentHex;
  ctx.fillText(activeStoreLink, 300, 975);

  ctx.font = 'bold 12px sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('TAP LINK IN BIO TO SHOP ONLINE NOW!', 300, 1010);

  try {
    const url = canvas.toDataURL('image/png');
    const dlLink = document.createElement('a');
    dlLink.href = url;
    dlLink.download = `${shopConfig.name.toLowerCase().replace(/\s+/g, '-')}-instagram-story.png`;
    dlLink.click();
    showToast('Viral Launch social story poster downloaded!', 'success');
  } catch (e) {
    showToast('Canvas download blocked — you can screenshot the live design instead.', 'error');
  }
}
