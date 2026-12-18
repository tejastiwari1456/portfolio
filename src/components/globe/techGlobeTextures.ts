import * as THREE from 'three';
import { GlobeSkillNode } from '../../utils/techGlobeLogic';

/**
 * Draws a crisp, borderless, luminous vector technology emblem centered at
 * (cx, cy) with radius r. No box or circular badge wrapper — pure floating logo.
 */
function drawFloatingTechLogo(
  ctx: CanvasRenderingContext2D,
  skillName: string,
  cx: number,
  cy: number,
  r: number,
  accentHex: string,
  glowHex: string
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft spatial halo directly behind the emblem so it floats cleanly in space
  const halo = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r * 1.45);
  halo.addColorStop(0, `${accentHex}52`);
  halo.addColorStop(0.55, `${glowHex}1C`);
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FFFFFF';
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(2.3, r * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = accentHex;
  ctx.shadowBlur = 11;

  const key = skillName.toLowerCase();

  if (key.includes('react.js') || key === 'react') {
    ctx.strokeStyle = '#C6F432';
    for (let i = 0; i < 3; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.92, r * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#E6FB8F';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (key.includes('react router')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(-r * 0.7, 0);
    ctx.lineTo(0, 0);
    ctx.lineTo(r * 0.62, -r * 0.48);
    ctx.moveTo(0, 0);
    ctx.lineTo(r * 0.62, r * 0.48);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    for (const [px, py] of [
      [-r * 0.7, 0],
      [r * 0.62, -r * 0.48],
      [r * 0.62, r * 0.48],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, r * 0.17, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key === 'typescript') {
    ctx.font = `800 ${Math.round(r * 1.12)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#C6F432';
    ctx.fillText('TS', 0, 1);
  } else if (key === 'javascript') {
    ctx.font = `800 ${Math.round(r * 1.12)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D9FA6B';
    ctx.fillText('JS', 0, 1);
  } else if (key === 'java') {
    // Stylized Java cup + rising steam curves
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, -r * 0.04);
    ctx.lineTo(-r * 0.36, r * 0.6);
    ctx.lineTo(r * 0.3, r * 0.6);
    ctx.lineTo(r * 0.44, -r * 0.04);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.44, r * 0.24, r * 0.22, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-r * 0.18, -r * 0.26);
    ctx.quadraticCurveTo(-r * 0.32, -r * 0.54, -r * 0.1, -r * 0.76);
    ctx.moveTo(r * 0.16, -r * 0.26);
    ctx.quadraticCurveTo(0, -r * 0.54, r * 0.22, -r * 0.76);
    ctx.stroke();
  } else if (key === 'html5') {
    ctx.font = `800 ${Math.round(r * 0.94)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#C6F432';
    ctx.fillText('</>', 0, 1);
  } else if (key === 'css3') {
    ctx.font = `800 ${Math.round(r * 0.98)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D9FA6B';
    ctx.fillText('{ }', 0, 0);
  } else if (key.includes('tailwind')) {
    ctx.strokeStyle = '#C6F432';
    ctx.lineWidth = Math.max(2.8, r * 0.13);
    ctx.beginPath();
    ctx.moveTo(-r * 0.74, -r * 0.2);
    ctx.bezierCurveTo(-r * 0.38, -r * 0.72, r * 0.16, r * 0.18, r * 0.74, -r * 0.28);
    ctx.moveTo(-r * 0.74, r * 0.34);
    ctx.bezierCurveTo(-r * 0.38, -r * 0.16, r * 0.16, r * 0.72, r * 0.74, r * 0.26);
    ctx.stroke();
  } else if (key.includes('node.js')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const ang = (Math.PI / 3) * i - Math.PI / 2;
      const px = Math.cos(ang) * r * 0.84;
      const py = Math.sin(ang) * r * 0.84;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.font = `800 ${Math.round(r * 0.62)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('JS', 0, 1);
  } else if (key.includes('express')) {
    ctx.font = `800 ${Math.round(r * 1.0)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D9FA6B';
    ctx.fillText('EX', 0, 1);
  } else if (
    key.includes('postgresql') ||
    key.includes('mysql') ||
    key === 'sql' ||
    key.includes('dbms')
  ) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.48, r * 0.62, r * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.62, -r * 0.48);
    ctx.lineTo(-r * 0.62, r * 0.48);
    ctx.ellipse(0, r * 0.48, r * 0.62, r * 0.24, 0, Math.PI, 0, true);
    ctx.lineTo(r * 0.62, -r * 0.48);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.62, r * 0.21, 0, 0, Math.PI);
    ctx.stroke();
  } else if (key.includes('supabase')) {
    ctx.fillStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(r * 0.12, -r * 0.82);
    ctx.lineTo(-r * 0.56, r * 0.12);
    ctx.lineTo(r * 0.06, r * 0.12);
    ctx.lineTo(-r * 0.12, r * 0.82);
    ctx.lineTo(r * 0.58, -r * 0.12);
    ctx.lineTo(-r * 0.06, -r * 0.12);
    ctx.closePath();
    ctx.fill();
  } else if (key.includes('git')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(-r * 0.36, -r * 0.6);
    ctx.lineTo(-r * 0.36, r * 0.6);
    ctx.moveTo(-r * 0.36, 0);
    ctx.bezierCurveTo(r * 0.2, 0, r * 0.38, -r * 0.22, r * 0.38, -r * 0.56);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    for (const [gx, gy] of [
      [-r * 0.36, -r * 0.6],
      [-r * 0.36, r * 0.6],
      [r * 0.38, -r * 0.56],
    ]) {
      ctx.beginPath();
      ctx.arc(gx, gy, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key.includes('gemini') || key.includes('ai')) {
    ctx.fillStyle = '#D9FA6B';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.86);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r * 0.86, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r * 0.86);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r * 0.86, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r * 0.86);
    ctx.closePath();
    ctx.fill();
  } else if (key.includes('openai')) {
    ctx.strokeStyle = '#E6FB8F';
    ctx.lineWidth = Math.max(1.9, r * 0.085);
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32, r * 0.38, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (key.includes('vite')) {
    ctx.fillStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(r * 0.16, -r * 0.82);
    ctx.lineTo(-r * 0.54, r * 0.06);
    ctx.lineTo(0, r * 0.06);
    ctx.lineTo(-r * 0.18, r * 0.82);
    ctx.lineTo(r * 0.56, -r * 0.1);
    ctx.lineTo(r * 0.02, -r * 0.1);
    ctx.closePath();
    ctx.fill();
  } else if (key.includes('jwt') || key.includes('rbac') || key.includes('session')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(r * 0.64, -r * 0.44);
    ctx.lineTo(r * 0.54, r * 0.28);
    ctx.quadraticCurveTo(0, r * 0.8, 0, r * 0.84);
    ctx.quadraticCurveTo(0, r * 0.8, -r * 0.54, r * 0.28);
    ctx.lineTo(-r * 0.64, -r * 0.44);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.17, 0, Math.PI * 2);
    ctx.fill();
  } else if (key.includes('rest')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(-r * 0.68, -r * 0.26);
    ctx.lineTo(r * 0.62, -r * 0.26);
    ctx.lineTo(r * 0.3, -r * 0.56);
    ctx.moveTo(r * 0.68, r * 0.26);
    ctx.lineTo(-r * 0.62, r * 0.26);
    ctx.lineTo(-r * 0.3, r * 0.56);
    ctx.stroke();
  } else if (key.includes('data structures') || key.includes('problem solving')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.62);
    ctx.lineTo(-r * 0.52, r * 0.16);
    ctx.moveTo(0, -r * 0.62);
    ctx.lineTo(r * 0.52, r * 0.16);
    ctx.moveTo(-r * 0.52, r * 0.16);
    ctx.lineTo(-r * 0.22, r * 0.66);
    ctx.moveTo(r * 0.52, r * 0.16);
    ctx.lineTo(r * 0.22, r * 0.66);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    for (const [nx, ny] of [
      [0, -r * 0.62],
      [-r * 0.52, r * 0.16],
      [r * 0.52, r * 0.16],
      [-r * 0.22, r * 0.66],
      [r * 0.22, r * 0.66],
    ]) {
      ctx.beginPath();
      ctx.arc(nx, ny, r * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key.includes('object-oriented') || key.includes('oop')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(r * 0.66, -r * 0.38);
    ctx.lineTo(r * 0.66, r * 0.38);
    ctx.lineTo(0, r * 0.78);
    ctx.lineTo(-r * 0.66, r * 0.38);
    ctx.lineTo(-r * 0.66, -r * 0.38);
    ctx.closePath();
    ctx.moveTo(0, -r * 0.78);
    ctx.lineTo(0, 0);
    ctx.lineTo(r * 0.66, -r * 0.38);
    ctx.moveTo(0, 0);
    ctx.lineTo(-r * 0.66, -r * 0.38);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, r * 0.78);
    ctx.stroke();
  } else if (key.includes('operating systems')) {
    ctx.strokeStyle = '#C6F432';
    ctx.strokeRect(-r * 0.44, -r * 0.44, r * 0.88, r * 0.88);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-r * 0.2, -r * 0.2, r * 0.4, r * 0.4);
    const pins = [-r * 0.22, r * 0.22];
    ctx.beginPath();
    for (const p of pins) {
      ctx.moveTo(p, -r * 0.44);
      ctx.lineTo(p, -r * 0.8);
      ctx.moveTo(p, r * 0.44);
      ctx.lineTo(p, r * 0.8);
      ctx.moveTo(-r * 0.44, p);
      ctx.lineTo(-r * 0.8, p);
      ctx.moveTo(r * 0.44, p);
      ctx.lineTo(r * 0.8, p);
    }
    ctx.stroke();
  } else if (key.includes('cloudflare')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.arc(-r * 0.26, r * 0.14, r * 0.36, Math.PI * 0.5, Math.PI * 1.45);
    ctx.arc(r * 0.08, -r * 0.14, r * 0.44, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(r * 0.48, r * 0.16, r * 0.28, Math.PI * 1.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.stroke();
  } else if (key.includes('vs code')) {
    ctx.strokeStyle = '#C6F432';
    ctx.beginPath();
    ctx.moveTo(-r * 0.58, -r * 0.26);
    ctx.lineTo(r * 0.48, r * 0.58);
    ctx.lineTo(r * 0.48, -r * 0.58);
    ctx.lineTo(-r * 0.58, r * 0.26);
    ctx.stroke();
  } else {
    const initials = skillName
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    ctx.font = `800 ${Math.round(r * 0.96)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = glowHex;
    ctx.fillText(initials, 0, 1);
  }

  ctx.restore();
}

function drawLightIconBadge(
  ctx: CanvasRenderingContext2D,
  skillName: string,
  cx: number,
  cy: number,
  r: number,
  isActive: boolean
): void {
  ctx.save();
  ctx.translate(cx, cy);

  if (isActive) {
    // Lime-tinted outer halo ring (0 0 0 6px rgba(198,244,50,0.35))
    ctx.fillStyle = 'rgba(198, 244, 50, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, r + 6.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft elevation shadow (0 6px 18px rgba(0,0,0,0.10))
  ctx.shadowColor = isActive ? 'rgba(74, 106, 0, 0.22)' : 'rgba(0, 0, 0, 0.14)';
  ctx.shadowBlur = isActive ? 14 : 14;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;

  // Circle fill: white at rest, lime #C6F432 when active/hovered
  ctx.fillStyle = isActive ? '#C6F432' : '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Crisp 1px border
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = isActive ? '#4A6A00' : 'rgba(0, 0, 0, 0.12)';
  ctx.stroke();

  // Dark ink #1A1A1A line icon centered inside circle
  const iconR = r * 0.56;
  ctx.strokeStyle = '#1A1A1A';
  ctx.fillStyle = '#1A1A1A';
  ctx.lineWidth = Math.max(2.1, iconR * 0.14);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const key = skillName.toLowerCase();

  if (key.includes('react.js') || key === 'react') {
    for (let i = 0; i < 3; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, iconR * 0.92, iconR * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, iconR * 0.19, 0, Math.PI * 2);
    ctx.fill();
  } else if (key.includes('react router')) {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.7, 0);
    ctx.lineTo(0, 0);
    ctx.lineTo(iconR * 0.62, -iconR * 0.48);
    ctx.moveTo(0, 0);
    ctx.lineTo(iconR * 0.62, iconR * 0.48);
    ctx.stroke();
    for (const [px, py] of [
      [-iconR * 0.7, 0],
      [iconR * 0.62, -iconR * 0.48],
      [iconR * 0.62, iconR * 0.48],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, iconR * 0.17, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key === 'typescript') {
    ctx.font = `800 ${Math.round(iconR * 1.12)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TS', 0, 1);
  } else if (key === 'javascript') {
    ctx.font = `800 ${Math.round(iconR * 1.12)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JS', 0, 1);
  } else if (key === 'java') {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.5, -iconR * 0.04);
    ctx.lineTo(-iconR * 0.36, iconR * 0.6);
    ctx.lineTo(iconR * 0.3, iconR * 0.6);
    ctx.lineTo(iconR * 0.44, -iconR * 0.04);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(iconR * 0.44, iconR * 0.24, iconR * 0.22, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.18, -iconR * 0.26);
    ctx.quadraticCurveTo(-iconR * 0.32, -iconR * 0.54, -iconR * 0.1, -iconR * 0.76);
    ctx.moveTo(iconR * 0.16, -iconR * 0.26);
    ctx.quadraticCurveTo(0, -iconR * 0.54, iconR * 0.22, -iconR * 0.76);
    ctx.stroke();
  } else if (key === 'html5') {
    ctx.font = `800 ${Math.round(iconR * 0.92)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('</>', 0, 1);
  } else if (key === 'css3') {
    ctx.font = `800 ${Math.round(iconR * 0.98)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('{ }', 0, 0);
  } else if (key.includes('tailwind')) {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.74, -iconR * 0.2);
    ctx.bezierCurveTo(-iconR * 0.38, -iconR * 0.72, iconR * 0.16, iconR * 0.18, iconR * 0.74, -iconR * 0.28);
    ctx.moveTo(-iconR * 0.74, iconR * 0.34);
    ctx.bezierCurveTo(-iconR * 0.38, -iconR * 0.16, iconR * 0.16, iconR * 0.72, iconR * 0.74, iconR * 0.26);
    ctx.stroke();
  } else if (key.includes('node.js')) {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const ang = (Math.PI / 3) * i - Math.PI / 2;
      const px = Math.cos(ang) * iconR * 0.84;
      const py = Math.sin(ang) * iconR * 0.84;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.font = `800 ${Math.round(iconR * 0.62)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('JS', 0, 1);
  } else if (key.includes('express')) {
    ctx.font = `800 ${Math.round(iconR * 1.0)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EX', 0, 1);
  } else if (
    key.includes('postgresql') ||
    key.includes('mysql') ||
    key === 'sql' ||
    key.includes('dbms')
  ) {
    ctx.beginPath();
    ctx.ellipse(0, -iconR * 0.48, iconR * 0.62, iconR * 0.24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.62, -iconR * 0.48);
    ctx.lineTo(-iconR * 0.62, iconR * 0.48);
    ctx.ellipse(0, iconR * 0.48, iconR * 0.62, iconR * 0.24, 0, Math.PI, 0, true);
    ctx.lineTo(iconR * 0.62, -iconR * 0.48);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, iconR * 0.62, iconR * 0.21, 0, 0, Math.PI);
    ctx.stroke();
  } else if (key.includes('supabase') || key.includes('vite')) {
    ctx.beginPath();
    ctx.moveTo(iconR * 0.14, -iconR * 0.82);
    ctx.lineTo(-iconR * 0.56, iconR * 0.1);
    ctx.lineTo(iconR * 0.04, iconR * 0.1);
    ctx.lineTo(-iconR * 0.14, iconR * 0.82);
    ctx.lineTo(iconR * 0.56, -iconR * 0.1);
    ctx.lineTo(-iconR * 0.04, -iconR * 0.1);
    ctx.closePath();
    ctx.stroke();
  } else if (key.includes('git')) {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.36, -iconR * 0.6);
    ctx.lineTo(-iconR * 0.36, iconR * 0.6);
    ctx.moveTo(-iconR * 0.36, 0);
    ctx.bezierCurveTo(iconR * 0.2, 0, iconR * 0.38, -iconR * 0.22, iconR * 0.38, -iconR * 0.56);
    ctx.stroke();
    for (const [gx, gy] of [
      [-iconR * 0.36, -iconR * 0.6],
      [-iconR * 0.36, iconR * 0.6],
      [iconR * 0.38, -iconR * 0.56],
    ]) {
      ctx.beginPath();
      ctx.arc(gx, gy, iconR * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key.includes('gemini') || key.includes('ai')) {
    ctx.beginPath();
    ctx.moveTo(0, -iconR * 0.86);
    ctx.quadraticCurveTo(iconR * 0.16, -iconR * 0.16, iconR * 0.86, 0);
    ctx.quadraticCurveTo(iconR * 0.16, iconR * 0.16, 0, iconR * 0.86);
    ctx.quadraticCurveTo(-iconR * 0.16, iconR * 0.16, -iconR * 0.86, 0);
    ctx.quadraticCurveTo(-iconR * 0.16, -iconR * 0.16, 0, -iconR * 0.86);
    ctx.closePath();
    ctx.stroke();
  } else if (key.includes('openai')) {
    ctx.lineWidth = Math.max(1.6, iconR * 0.1);
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * iconR * 0.32, Math.sin(a) * iconR * 0.32, iconR * 0.36, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (key.includes('jwt') || key.includes('rbac') || key.includes('session')) {
    ctx.beginPath();
    ctx.moveTo(0, -iconR * 0.78);
    ctx.lineTo(iconR * 0.64, -iconR * 0.44);
    ctx.lineTo(iconR * 0.54, iconR * 0.28);
    ctx.quadraticCurveTo(0, iconR * 0.8, 0, iconR * 0.84);
    ctx.quadraticCurveTo(0, iconR * 0.8, -iconR * 0.54, iconR * 0.28);
    ctx.lineTo(-iconR * 0.64, -iconR * 0.44);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, iconR * 0.17, 0, Math.PI * 2);
    ctx.fill();
  } else if (key.includes('rest')) {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.68, -iconR * 0.26);
    ctx.lineTo(iconR * 0.62, -iconR * 0.26);
    ctx.lineTo(iconR * 0.3, -iconR * 0.56);
    ctx.moveTo(iconR * 0.68, iconR * 0.26);
    ctx.lineTo(-iconR * 0.62, iconR * 0.26);
    ctx.lineTo(-iconR * 0.3, iconR * 0.56);
    ctx.stroke();
  } else if (key.includes('data structures') || key.includes('problem solving')) {
    ctx.beginPath();
    ctx.moveTo(0, -iconR * 0.62);
    ctx.lineTo(-iconR * 0.52, iconR * 0.16);
    ctx.moveTo(0, -iconR * 0.62);
    ctx.lineTo(iconR * 0.52, iconR * 0.16);
    ctx.moveTo(-iconR * 0.52, iconR * 0.16);
    ctx.lineTo(-iconR * 0.22, iconR * 0.66);
    ctx.moveTo(iconR * 0.52, iconR * 0.16);
    ctx.lineTo(iconR * 0.22, iconR * 0.66);
    ctx.stroke();
    for (const [nx, ny] of [
      [0, -iconR * 0.62],
      [-iconR * 0.52, iconR * 0.16],
      [iconR * 0.52, iconR * 0.16],
      [-iconR * 0.22, iconR * 0.66],
      [iconR * 0.22, iconR * 0.66],
    ]) {
      ctx.beginPath();
      ctx.arc(nx, ny, iconR * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (key.includes('object-oriented') || key.includes('oop')) {
    ctx.beginPath();
    ctx.moveTo(0, -iconR * 0.78);
    ctx.lineTo(iconR * 0.66, -iconR * 0.38);
    ctx.lineTo(iconR * 0.66, iconR * 0.38);
    ctx.lineTo(0, iconR * 0.78);
    ctx.lineTo(-iconR * 0.66, iconR * 0.38);
    ctx.lineTo(-iconR * 0.66, -iconR * 0.38);
    ctx.closePath();
    ctx.moveTo(0, -iconR * 0.78);
    ctx.lineTo(0, 0);
    ctx.lineTo(iconR * 0.66, -iconR * 0.38);
    ctx.moveTo(0, 0);
    ctx.lineTo(-iconR * 0.66, -iconR * 0.38);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, iconR * 0.78);
    ctx.stroke();
  } else if (key.includes('operating systems')) {
    ctx.strokeRect(-iconR * 0.44, -iconR * 0.44, iconR * 0.88, iconR * 0.88);
    ctx.fillRect(-iconR * 0.2, -iconR * 0.2, iconR * 0.4, iconR * 0.4);
  } else if (key.includes('cloudflare')) {
    ctx.beginPath();
    ctx.arc(-iconR * 0.26, iconR * 0.14, iconR * 0.36, Math.PI * 0.5, Math.PI * 1.45);
    ctx.arc(iconR * 0.08, -iconR * 0.14, iconR * 0.44, Math.PI * 1.05, Math.PI * 1.95);
    ctx.arc(iconR * 0.48, iconR * 0.16, iconR * 0.28, Math.PI * 1.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.stroke();
  } else if (key.includes('vs code')) {
    ctx.beginPath();
    ctx.moveTo(-iconR * 0.58, -iconR * 0.26);
    ctx.lineTo(iconR * 0.48, iconR * 0.58);
    ctx.lineTo(iconR * 0.48, -iconR * 0.58);
    ctx.lineTo(-iconR * 0.58, iconR * 0.26);
    ctx.stroke();
  } else {
    const initials = skillName
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    ctx.font = `800 ${Math.round(iconR * 0.96)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initials, 0, 1);
  }

  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
): void {
  const r = Math.min(radius, h / 2, w / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Generates a theme-aware floating skill texture:
 * - Dark mode: borderless luminous lime vector icon + crisp white label + lime category hint.
 * - Light mode: dark-ink line icon inside a crisp white (or lime active) circle badge
 *   with a soft shadow + pill label offset 16px from the circle edge.
 */
export function createSkillHologramTexture(
  node: GlobeSkillNode,
  maxAnisotropy: number,
  theme: 'dark' | 'light' = 'dark',
  isActive = false
): THREE.CanvasTexture {
  const width = 520;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const isPrimary = node.prominence === 'primary';
  const centerY = height / 2;

  if (theme === 'light') {
    const circleRadius = isPrimary ? 30 : 26;
    const circleCx = 46;
    const labelOffset = 18; // 14-18px gap between node circle and pill label

    // 1. Draw crisp circular badge with dark ink icon
    drawLightIconBadge(ctx, node.name, circleCx, centerY, circleRadius, isActive);

    // 2. Measure pill typography (#111 semibold + #4A6A00 uppercase sub-label)
    const label = node.shortLabel;
    const titleSize = isPrimary
      ? label.length > 13
        ? 30
        : 34
      : label.length > 14
        ? 27
        : 31;
    const subSize = 20;

    ctx.save();
    ctx.font = `600 ${titleSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    const titleW = Math.min(ctx.measureText(label).width, width - (circleCx + circleRadius + labelOffset) - 48);
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    const subText = node.categoryShort.toUpperCase();
    const subW = ctx.measureText(subText).width;

    const pillPadX = 20;
    const pillW = Math.min(
      Math.max(titleW, subW) + pillPadX * 2,
      width - (circleCx + circleRadius + labelOffset) - 10
    );
    const pillH = isPrimary ? 82 : 74;
    const pillX = circleCx + circleRadius + labelOffset;
    const pillY = centerY - pillH / 2;

    // 3. Draw frosted light pill background (rgba(255,255,255,0.88) + 1px rgba(0,0,0,0.08) border + soft shadow)
    ctx.shadowColor = isActive ? 'rgba(74, 106, 0, 0.18)' : 'rgba(0, 0, 0, 0.08)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = isActive ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.88)';
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.lineWidth = isActive ? 2 : 1.5;
    ctx.strokeStyle = isActive ? 'rgba(74, 106, 0, 0.5)' : 'rgba(0, 0, 0, 0.1)';
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 22);
    ctx.stroke();

    // 4. Crisp #111 title + olive #4A6A00 uppercase category sub-label
    const textX = pillX + pillPadX;
    const maxTextW = pillW - pillPadX * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#111111';
    ctx.font = `600 ${titleSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    ctx.fillText(label, textX, centerY - 12, maxTextW);

    ctx.fillStyle = '#4A6A00';
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    ctx.fillText(subText, textX, centerY + 19, maxTextW);

    ctx.restore();
  } else {
    const iconRadius = isPrimary ? 27 : 23;
    const iconCx = 46;
    const labelOffset = 20; // clear separation so rings never crowd text

    const label = node.shortLabel;
    const fontSize = isPrimary
      ? label.length > 13
        ? 34
        : 39
      : label.length > 14
        ? 31
        : 36;

    drawFloatingTechLogo(
      ctx,
      node.name,
      iconCx,
      centerY,
      iconRadius,
      node.accentHex,
      node.glowHex
    );

    ctx.save();
    const textStartX = iconCx + iconRadius + labelOffset;
    ctx.font = `${isPrimary ? 800 : 700} ${fontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    ctx.shadowColor = 'rgba(10, 10, 11, 0.98)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = '#FFFFFF';
    const labelY = isPrimary ? centerY - 9 : centerY;
    ctx.fillText(label, textStartX, labelY, width - textStartX - 14);

    if (isPrimary) {
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#C6F432';
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText(node.categoryShort.toUpperCase(), textStartX + 1, centerY + 23);
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft additive radial starlight flare texture for glowing
 * lime skill junction vertices and hollow spherical core aura (dark mode).
 */
export function createRadialGlowTexture(
  innerColor = 'rgba(255, 255, 255, 1)',
  midColor = 'rgba(198, 244, 50, 0.58)',
  outerColor = 'rgba(198, 244, 50, 0)'
): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(0.7, 'rgba(132, 204, 22, 0.14)');
  grad.addColorStop(1, outerColor);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a crisp circular dot sprite texture for NormalBlending particles
 * in light mode (supports dark ink dots or lime dots with 1px dark-olive outline).
 */
export function createLightDotTexture(isLimeAccent: boolean): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const c = size / 2;

  if (isLimeAccent) {
    ctx.fillStyle = '#C6F432';
    ctx.beginPath();
    ctx.arc(c, c, size * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = Math.max(2.5, size * 0.06);
    ctx.strokeStyle = '#4A6A00';
    ctx.stroke();
  } else {
    ctx.fillStyle = '#FFFFFF'; // tinted by vertex/instance color (#1A1A1A)
    ctx.beginPath();
    ctx.arc(c, c, size * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
