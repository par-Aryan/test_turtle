// Placeholder Earth texture generator
// This creates a simple blue/green pattern as a temporary Earth texture
// Replace with actual NASA Earth texture for production

const canvas = document.createElement("canvas");
canvas.width = 2048;
canvas.height = 1024;
const ctx = canvas.getContext("2d");

// Create a simple Earth-like texture
function generateEarthTexture() {
  // Ocean blue background
  ctx.fillStyle = "#1e40af";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Add some green landmasses (very simplified)
  ctx.fillStyle = "#16a34a";

  // North America
  ctx.fillRect(300, 200, 400, 300);

  // South America
  ctx.fillRect(400, 500, 200, 400);

  // Europe/Africa
  ctx.fillRect(1000, 150, 300, 600);

  // Asia
  ctx.fillRect(1200, 100, 600, 400);

  // Australia
  ctx.fillRect(1600, 600, 200, 150);

  // Add some texture with noise
  for (let i = 0; i < 10000; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const brightness = Math.random() * 0.3;
    ctx.fillStyle = `rgba(255,255,255,${brightness})`;
    ctx.fillRect(x, y, 1, 1);
  }

  return canvas.toDataURL("image/jpeg", 0.8);
}

// Save the texture (you can use this in browser console)
console.log("Generated Earth texture data URL:", generateEarthTexture());
