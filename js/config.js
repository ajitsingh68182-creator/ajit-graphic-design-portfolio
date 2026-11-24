/**
 * PORTFOLIO CONFIGURATION
 * All personal information, portfolio items, video IDs, categories,
 * social links, and asset paths are maintained here in one centralized file.
 */

const PORTFOLIO_CONFIG = {
  // Personal & Contact Info
  personal: {
    fullName: "Ajit Kumar Singh",
    firstName: "Ajit",
    lastName: "Singh",
    title: "Graphic Designer | Video Editor",
    roleCycle: ["Graphic Designer", "Video Editor", "Thumbnail Artist", "Visual Creator"],
    location: "Deoria, Uttar Pradesh, India",
    phone: "+91-7379234283",
    email: "ajit38323@gmail.com",
    whatsappNumber: "917379234283",
    whatsappUrl: "https://wa.me/917379234283",
    summary:
      "Graphic Designer and Video Editor with 6 months of internship experience at Entrepreneurs Woods. Creates posters, banners, social media posts, advertisements, YouTube thumbnails and video edits. Good understanding of typography, color, layout and visual design.",
    statusBadge: "Available for Freelance & Full-Time Opportunities",
    stats: [
      { label: "Studio Internship", value: "6 Months", desc: "Entrepreneurs Woods (Bhopal)" },
      { label: "Creative Categories", value: "10 Disciplines", desc: "Branding, Print, Social, UI" },
      { label: "Videos & Reels", value: "20+ Edits", desc: "YouTube Long-form & Shorts" },
      { label: "Portfolio Works", value: "70+ Designs", desc: "Posters, Ads, Identity & 3D" }
    ]
  },

  // Key asset paths
  assets: {
    portrait: "assets/portrait.png",
    certificate: "assets/certificate.jpg",
    resume: "assets/resume.pdf",
    workBasePath: "assets/work"
  },

  // Skills categorized
  skills: {
    design: [
      "Graphic Design & Branding",
      "Social Media Graphics",
      "Poster/Banner/Ads",
      "YouTube Thumbnails",
      "Typography & Color Theory",
      "Layout & Visual Hierarchy",
      "UI/UX Fundamentals"
    ],
    video: [
      "Video Editing",
      "Short-Form Video",
      "Motion Graphics & Basic Animation",
      "Visual Storytelling"
    ],
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Canva",
      "Figma",
      "Adobe XD",
      "Premiere Pro",
      "After Effects",
      "CapCut",
      "ChatGPT",
      "Claude"
    ],
    // Chips shown on the interactive 3D orbiting sphere
    orbiting: [
      { label: "Photoshop", icon: "Ps", color: "#31A8FF" },
      { label: "Illustrator", icon: "Ai", color: "#FF9A00" },
      { label: "Premiere Pro", icon: "Pr", color: "#9999FF" },
      { label: "After Effects", icon: "Ae", color: "#CF96FD" },
      { label: "InDesign", icon: "Id", color: "#FF3366" },
      { label: "Figma", icon: "Fg", color: "#F24E1E" },
      { label: "CapCut", icon: "Cc", color: "#4DE1FF" },
      { label: "Canva", icon: "Ca", color: "#00C4CC" },
      { label: "Branding", icon: "★", color: "#FFB547" },
      { label: "Motion", icon: "▶", color: "#4DE1FF" },
      { label: "Typography", icon: "T", color: "#FFB547" },
      { label: "Thumbnails", icon: "YT", color: "#FF0000" }
    ]
  },

  // Experience and Education Timeline
  timeline: {
    experience: [
      {
        role: "Graphic Design Intern",
        organization: "Entrepreneurs Woods",
        location: "Bhopal, India",
        period: "13 Apr 2026 – 13 Sep 2026",
        badge: "Internship",
        description:
          "Designed high-impact posters, promotional banners, digital ad creatives, and social media campaigns while maintaining brand consistency across all channels. Collaborated directly with marketing leads to deliver visual assets on rigorous deadlines.",
        highlights: [
          "Posters, banners & social media ad creatives",
          "Multi-channel brand identity & aesthetic consistency",
          "Digital marketing campaigns with high click-through engagement",
          "Strict adherence to creative direction and team deadlines"
        ],
        hasCertificate: true,
        certificatePath: "assets/certificate.jpg",
        certificateLabel: "View Certificate"
      }
    ],
    education: [
      {
        degree: "Diploma in Graphics, Web Designing & 2D Animation",
        institution: "Maya Academy of Advanced Creativity (MAAC)",
        location: "Gorakhpur, India",
        period: "2025–2026",
        badge: "Specialized Diploma",
        description:
          "Comprehensive industry curriculum covering visual storytelling, raster & vector composition, advanced layout design, color psychology, and 2D animation foundations."
      },
      {
        degree: "ADCA (Advance Diploma in Computer Applications)",
        institution: "R. Cloud Software",
        location: "Deoria, India",
        period: "2023–2024",
        badge: "Computer Applications",
        description:
          "Intensive technical program in computer systems, digital document formatting, publishing workflows, and digital graphics management."
      },
      {
        degree: "Intermediate Science (UP Board)",
        institution: "Baba Raghav Das Krishak Inter College",
        location: "Deoria, India",
        period: "2021–2022",
        badge: "Senior Secondary",
        description:
          "Specialized secondary education in science and mathematics, developing logical structuring, creative thinking, and systematic problem solving."
      }
    ]
  },

  // Design Work Categories
  // Each category maps to assets/work/<slug>/01.jpg, 02.jpg ... up to count.
  // If count is 0 or image fails, an elegant placeholder tile with category name and path hint is rendered.
  designCategories: [
    {
      name: "Social Media Posts",
      slug: "social-media",
      count: 8,
      description: "Engaging social creatives, food promos & educational banners"
    },
    {
      name: "Posters",
      slug: "posters",
      count: 18,
      description: "Editorial, movie, product, beauty and promotional posters"
    },
    {
      name: "Banners",
      slug: "banners",
      count: 3,
      description: "High-visibility digital banners, food and consumer product promotions"
    },
    {
      name: "Brochures & Menus",
      slug: "brochures-menus",
      count: 8,
      description: "Trifold brochures, restaurant menu designs, and corporate collateral"
    },
    {
      name: "Logos & Illustrations",
      slug: "logos-illustrations",
      count: 16,
      description: "Brand marks, vector characters, digital art and identity logos"
    },
    {
      name: "Mockups",
      slug: "mockups",
      count: 9,
      description: "Stationery, product packaging, digital devices and apparel mockups"
    },
    {
      name: "Billboards",
      slug: "billboards",
      count: 3,
      description: "Large-format outdoor advertising and high-impact city billboards"
    },
    {
      name: "Presentation Pages (MAAC)",
      slug: "presentation-maac",
      count: 5,
      description: "Editorial presentation slides & portfolio deck design"
    },
    {
      name: "Profile Magazine (Rashmika)",
      slug: "profile-magazine",
      count: 6,
      description: "Celebrity editorial magazine layout, typography and cover art"
    },
    {
      name: "YouTube Thumbnails",
      slug: "youtube-thumbnails",
      count: 5,
      description: "High-CTR, vibrant YouTube thumbnails engineered for maximum attention"
    }
  ],

  // Video Editing Projects (Lightweight facade, loaded on-demand via YouTube)
  videos: {
    long: [
      { id: "L6EvZxMFHTI", title: "Commercial Video Edit & Visual Story", category: "Commercial" },
      { id: "Kt_-z4-lSqw", title: "Cinematic Sequence & Color Grading", category: "Cinematic" },
      { id: "JfvHjLFWhOc", title: "Brand Promo & Dynamic Transitions", category: "Brand Promo" },
      { id: "2zER0-GIfSU", title: "Creative Montage & Audio Sync", category: "Montage" },
      { id: "bwL26x7t0bs", title: "Documentary & Storytelling Cut", category: "Storytelling" },
      { id: "2b9kbbfK4Ps", title: "Motion Graphics Showcase Edit", category: "Motion" },
      { id: "xF1xanbSYJI", title: "Social Campaign Visual Video", category: "Social Campaign" }
    ],
    shorts: [
      { id: "x-D2cjd9O2w", title: "Reel 01 • Fast-Paced Cut" },
      { id: "ry0Ac8Bd_uU", title: "Reel 02 • Motion Typography" },
      { id: "Pve8cQSFLKo", title: "Reel 03 • Trend Beat Sync" },
      { id: "Q6NsxrCVJ4k", title: "Reel 04 • Visual Hook Edit" },
      { id: "aw19mR4zOoc", title: "Reel 05 • Dynamic Story Beat" },
      { id: "b7CaKGz2cyk", title: "Reel 06 • Color Grading Reel" },
      { id: "so9CFqy0FHo", title: "Reel 07 • Product Highlight" },
      { id: "pzb01ZZTU5A", title: "Reel 08 • Quick Tip Animation" },
      { id: "D0MR5WBfgM4", title: "Reel 09 • Fast Sound Design" },
      { id: "DXimTd524x0", title: "Reel 10 • Lifestyle Montage" },
      { id: "QMVHGWXpx9c", title: "Reel 11 • Dramatic Reveal Cut" },
      { id: "3Gg_zKWabgg", title: "Reel 12 • Brand Story Short" },
      { id: "E1q4vqVfmsU", title: "Reel 13 • Creative Graphic Edit" },
      { id: "g_AGVVKoRSU", title: "Reel 14 • Cinematic Short Reel" }
    ],
    local: [
      { title: "Edit 1", src: "assets/videos/video1.mp4" },
      { title: "Edit 2", src: "assets/videos/video2.mp4" },
      { title: "Edit 3", src: "assets/videos/video3.mp4" }
    ]
  },

  // Social Links (Leave empty "" to cleanly hide the corresponding button)
  socialLinks: {
    instagram: "",
    behance: "",
    linkedin: "",
    youtube: "https://www.youtube.com/@AjitSinghCreator",
    github: ""
  }
};

// Export for module systems or attach to global window
if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_CONFIG;
}
