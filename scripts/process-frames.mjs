import fs from "fs";
import path from "path";
import sharp from "sharp";

const inputDir = process.cwd();
const outputDir = path.join(process.cwd(), "public", "experience", "frames");

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 1. Find all frames matching ezgif-frame-*.jpg
const files = fs
  .readdirSync(inputDir)
  .filter((f) => /^ezgif-frame-\d+\.jpg$/i.test(f))
  .sort((a, b) => {
    const numA = parseInt(a.match(/\d+/)[0], 10);
    const numB = parseInt(b.match(/\d+/)[0], 10);
    return numA - numB;
  });

console.log(`Discovered ${files.length} frame assets in root.`);
console.log(`Starting frame: ${files[0]}`);
console.log(`Ending frame: ${files[files.length - 1]}`);

async function processAll() {
  let totalInputBytes = 0;
  let totalOutputBytes = 0;
  const manifest = [];

  for (let i = 0; i < files.length; i++) {
    const srcFile = files[i];
    const srcPath = path.join(inputDir, srcFile);
    const frameIndex = i + 1;
    const destName = `frame-${String(frameIndex).padStart(4, "0")}.webp`;
    const destPath = path.join(outputDir, destName);

    const inputStat = fs.statSync(srcPath);
    totalInputBytes += inputStat.size;

    await sharp(srcPath)
      .webp({ quality: 78, effort: 4 })
      .toFile(destPath);

    const outputStat = fs.statSync(destPath);
    totalOutputBytes += outputStat.size;

    manifest.push(`/experience/frames/${destName}`);
  }

  console.log(`\nProcessing Complete!`);
  console.log(`Total original JPEG size: ${(totalInputBytes / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total optimized WebP size: ${(totalOutputBytes / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Savings: ${(((totalInputBytes - totalOutputBytes) / totalInputBytes) * 100).toFixed(1)}%`);

  // Write TypeScript manifest
  const manifestTs = `// Auto-generated frame manifest for APEX Cinematic Experience
export interface FrameMetadata {
  totalFrames: number;
  aspectRatio: number;
  width: number;
  height: number;
  frames: string[];
}

export const experienceFrames: string[] = ${JSON.stringify(manifest, null, 2)};

export const frameMetadata: FrameMetadata = {
  totalFrames: ${manifest.length},
  aspectRatio: 16 / 9,
  width: 1280,
  height: 720,
  frames: experienceFrames,
};
`;

  const manifestPath = path.join(process.cwd(), "src", "data", "experienceFrames.ts");
  fs.writeFileSync(manifestPath, manifestTs, "utf-8");
  console.log(`Manifest written to: ${manifestPath}`);
}

processAll().catch(console.error);
