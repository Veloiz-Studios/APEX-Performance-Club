import fs from "fs";
import path from "path";
import https from "https";

const imagesToDownload = [
  // Hero & General
  {
    path: "public/images/hero/hero-gym.webp",
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/og-image.webp",
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop",
  },

  // About & Facilities
  {
    path: "public/images/about/about-story.webp",
    url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/about/facility-strength.webp",
    url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/about/facility-turf.webp",
    url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/about/facility-recovery.webp",
    url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
  },

  // Programs
  {
    path: "public/images/programs/strength-conditioning.webp",
    url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/programs/personal-training.webp",
    url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/programs/functional-fitness.webp",
    url: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/programs/fat-loss-conditioning.webp",
    url: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/programs/mobility-recovery.webp",
    url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/programs/sports-performance.webp",
    url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200&auto=format&fit=crop",
  },

  // Trainers (Editorial Portraits)
  {
    path: "public/images/trainers/jordan-hale.webp",
    url: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/trainers/maya-brooks.webp",
    url: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/trainers/ethan-cole.webp",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  },

  // Transformations
  {
    path: "public/images/transformations/marcus-hero.webp",
    url: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/marcus-before.webp",
    url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/marcus-after.webp",
    url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/elena-hero.webp",
    url: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/elena-before.webp",
    url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/elena-after.webp",
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/david-hero.webp",
    url: "https://images.unsplash.com/photo-1483721074573-586540da5703?q=80&w=1200&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/david-before.webp",
    url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
  },
  {
    path: "public/images/transformations/david-after.webp",
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },

  // Experience Poster & Scenes
  {
    path: "public/images/experience-poster.webp",
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-1.webp",
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-2.webp",
    url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-3.webp",
    url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-4.webp",
    url: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-5.webp",
    url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-6.webp",
    url: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=1920&auto=format&fit=crop",
  },
  {
    path: "public/images/experience/scene-7.webp",
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop",
  },
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const file = fs.createWriteStream(dest);
    const request = (targetUrl) => {
      https
        .get(targetUrl, (response) => {
          if (
            response.statusCode >= 300 &&
            response.statusCode < 400 &&
            response.headers.location
          ) {
            request(response.headers.location);
            return;
          }

          if (response.statusCode !== 200) {
            reject(
              new Error(`Failed to download ${url}: Status ${response.statusCode}`)
            );
            return;
          }

          response.pipe(file);
          file.on("finish", () => {
            file.close(resolve);
          });
        })
        .on("error", (err) => {
          fs.unlink(dest, () => reject(err));
        });
    };

    request(url);
  });
}

async function main() {
  console.log(`Starting asset download of ${imagesToDownload.length} assets...`);
  for (const item of imagesToDownload) {
    try {
      console.log(`Downloading: ${item.path}...`);
      await downloadFile(item.url, item.path);
      console.log(`✓ Saved: ${item.path}`);
    } catch (err) {
      console.error(`✗ Error downloading ${item.path}:`, err.message);
    }
  }
  console.log("All asset downloads completed!");
}

main();
