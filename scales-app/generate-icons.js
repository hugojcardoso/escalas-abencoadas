const fs = require('fs');
const path = require('path');

function createIcon(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Create a gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Add a white checkmark
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = size / 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Draw checkmark path
  ctx.beginPath();
  ctx.moveTo(size * 0.25, size * 0.45);
  ctx.lineTo(size * 0.4, size * 0.6);
  ctx.lineTo(size * 0.75, size * 0.3);

  ctx.stroke();

  // Add text "EB"
  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${size * 0.4}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EB', size / 2, size / 2);

  return canvas.toDataURL('image/png');
}

// Generate icons
const sizes = [192, 512];

sizes.forEach(size => {
  const base64 = createIcon(size);
  const fileName = size === 192 ? 'icon-192.png' : 'icon-512.png';
  const publicPath = path.join(__dirname, 'public', fileName);

  fs.writeFileSync(publicPath, base64.replace(/^data:image\/png;base64,/, ''), 'base64');

  console.log(`Created ${fileName} (${size}x${size})`);
});
