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
    resume: "assets/Ajit_Kumar_Singh_Resume_with_Portfolio.pdf",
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
      { label: "CapCut", icon: "Cc", color: "#A3FF12" },
      { label: "Canva", icon: "Ca", color: "#00C4CC" },
      { label: "Branding", icon: "★", color: "#F5F3EF" },
      { label: "Motion", icon: "▶", color: "#A3FF12" },
      { label: "Typography", icon: "T", color: "#F5F3EF" },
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

  // Video Editing Projects (YouTube & Google Drive auto-previewing showcase)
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
    driveFolderUrl: "https://drive.google.com/drive/folders/1uAcaWqKLD_ML-Ci6AHCXnm7TQAH7z8uk?usp=drive_link",
    aiAdFolderUrl: "https://drive.google.com/drive/folders/17GRI7Usd3AU5TB7W8NMJxIGi4FeuBfl1?usp=sharing",
    claudeAiFolderUrl: "https://drive.google.com/drive/folders/1bdX3fRiCdXd0OMSdzDDogxmREK807G5e",
    driveCategories: [
      { id: "all", label: "All Drive Videos" },
      { id: "ai-ads", label: "AI Ad Videos" },
      { id: "claude-ai", label: "3D & 4K Spec Ads" },
      { id: "original", label: "Original Cuts" }
    ],
    driveEdits: [
      // Top-level folder: ai ad video (11 videos)
      {
        id: "1IdQzPyEbwn6TGvs8JACAdrAj3sXZdhx7",
        group: "ai-ads",
        title: "AI Commercial Motion Edit",
        fileName: "1129.mp4",
        category: "AI Video Ad",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1IdQzPyEbwn6TGvs8JACAdrAj3sXZdhx7/preview",
        thumbnailUrl: "assets/video-thumbs/1IdQzPyEbwn6TGvs8JACAdrAj3sXZdhx7.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1IdQzPyEbwn6TGvs8JACAdrAj3sXZdhx7=w800",
        viewUrl: "https://drive.google.com/file/d/1IdQzPyEbwn6TGvs8JACAdrAj3sXZdhx7/view?usp=sharing"
      },
      {
        id: "18zcPfupHpfRGimwg3BvRqnPZHzYQL9et",
        group: "ai-ads",
        title: "AI Ad Reel — Visual Cut #1",
        fileName: "1206 (1).mp4",
        category: "AI Video Ad",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/18zcPfupHpfRGimwg3BvRqnPZHzYQL9et/preview",
        thumbnailUrl: "assets/video-thumbs/18zcPfupHpfRGimwg3BvRqnPZHzYQL9et.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/18zcPfupHpfRGimwg3BvRqnPZHzYQL9et=w800",
        viewUrl: "https://drive.google.com/file/d/18zcPfupHpfRGimwg3BvRqnPZHzYQL9et/view?usp=sharing"
      },
      {
        id: "1rNZ80VgwC-wN7NIubNJt4Zo3BaxiNZWP",
        group: "ai-ads",
        title: "AI Ad Reel — Visual Cut #2",
        fileName: "1206 (2).mp4",
        category: "AI Video Ad",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1rNZ80VgwC-wN7NIubNJt4Zo3BaxiNZWP/preview",
        thumbnailUrl: "assets/video-thumbs/1rNZ80VgwC-wN7NIubNJt4Zo3BaxiNZWP.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1rNZ80VgwC-wN7NIubNJt4Zo3BaxiNZWP=w800",
        viewUrl: "https://drive.google.com/file/d/1rNZ80VgwC-wN7NIubNJt4Zo3BaxiNZWP/view?usp=sharing"
      },
      {
        id: "1vZhL1DUAYbhd6nFQMdg_CVhij6O9EiCr",
        group: "ai-ads",
        title: "AI Ad Reel — Extended Cut",
        fileName: "1206 (2)(1).mp4",
        category: "AI Video Ad",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1vZhL1DUAYbhd6nFQMdg_CVhij6O9EiCr/preview",
        thumbnailUrl: "assets/video-thumbs/1vZhL1DUAYbhd6nFQMdg_CVhij6O9EiCr.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1vZhL1DUAYbhd6nFQMdg_CVhij6O9EiCr=w800",
        viewUrl: "https://drive.google.com/file/d/1vZhL1DUAYbhd6nFQMdg_CVhij6O9EiCr/view?usp=sharing"
      },
      {
        id: "1UxebfKTwd-RYgQOxbpYLybIMqTIDtSIt",
        group: "ai-ads",
        title: "Gemini AI Ad Motion Concept #1",
        fileName: "gemini_generated_video_4ef9ee4a_gwr_video_mvp.mp4",
        category: "AI Promo",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1UxebfKTwd-RYgQOxbpYLybIMqTIDtSIt/preview",
        thumbnailUrl: "assets/video-thumbs/1UxebfKTwd-RYgQOxbpYLybIMqTIDtSIt.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1UxebfKTwd-RYgQOxbpYLybIMqTIDtSIt=w800",
        viewUrl: "https://drive.google.com/file/d/1UxebfKTwd-RYgQOxbpYLybIMqTIDtSIt/view?usp=sharing"
      },
      {
        id: "1pMHzO8ytR1tNk7qnzQtIJJn6DEakDSpJ",
        group: "ai-ads",
        title: "Gemini AI Ad Motion Concept #2",
        fileName: "gemini_generated_video_eef687f9_gwr_video_mvp.mp4",
        category: "AI Promo",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1pMHzO8ytR1tNk7qnzQtIJJn6DEakDSpJ/preview",
        thumbnailUrl: "assets/video-thumbs/1pMHzO8ytR1tNk7qnzQtIJJn6DEakDSpJ.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1pMHzO8ytR1tNk7qnzQtIJJn6DEakDSpJ=w800",
        viewUrl: "https://drive.google.com/file/d/1pMHzO8ytR1tNk7qnzQtIJJn6DEakDSpJ/view?usp=sharing"
      },
      {
        id: "19g90iQB49CWakfqHE6uVojDCxQWAj-Ov",
        group: "ai-ads",
        title: "Gauri Rice — Brand Social Reel",
        fileName: "Video by gauririceofficial [DgPeSudBxCK].mp4",
        category: "Brand Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/19g90iQB49CWakfqHE6uVojDCxQWAj-Ov/preview",
        thumbnailUrl: "assets/video-thumbs/19g90iQB49CWakfqHE6uVojDCxQWAj-Ov.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/19g90iQB49CWakfqHE6uVojDCxQWAj-Ov=w800",
        viewUrl: "https://drive.google.com/file/d/19g90iQB49CWakfqHE6uVojDCxQWAj-Ov/view?usp=sharing"
      },
      {
        id: "10NjIHaEt1-pxnBreUVPJKppEjzjJNaTl",
        group: "ai-ads",
        title: "Kalprishi Foods — Product Ad Reel",
        fileName: "Video by kalprishi.foods [Dejhkf_PRHU].mp4",
        category: "Brand Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/10NjIHaEt1-pxnBreUVPJKppEjzjJNaTl/preview",
        thumbnailUrl: "assets/video-thumbs/10NjIHaEt1-pxnBreUVPJKppEjzjJNaTl.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/10NjIHaEt1-pxnBreUVPJKppEjzjJNaTl=w800",
        viewUrl: "https://drive.google.com/file/d/10NjIHaEt1-pxnBreUVPJKppEjzjJNaTl/view?usp=sharing"
      },
      {
        id: "1RpWm3CgUGRyQU9l6PljcxQA-oTrn6IVK",
        group: "ai-ads",
        title: "OZ Food Store — Promo Ad Reel",
        fileName: "Video by ozfoodstore [DbZ1g83ivY0].mp4",
        category: "Brand Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1RpWm3CgUGRyQU9l6PljcxQA-oTrn6IVK/preview",
        thumbnailUrl: "assets/video-thumbs/1RpWm3CgUGRyQU9l6PljcxQA-oTrn6IVK.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1RpWm3CgUGRyQU9l6PljcxQA-oTrn6IVK=w800",
        viewUrl: "https://drive.google.com/file/d/1RpWm3CgUGRyQU9l6PljcxQA-oTrn6IVK/view?usp=sharing"
      },
      {
        id: "1BWcEiEg0bYc6cMXkUsuyrjN2STi9I_ra",
        group: "ai-ads",
        title: "The Cravana Co — Lifestyle Ad Reel",
        fileName: "Video by thecravanaco [DfIVQ3TOvp7].mp4",
        category: "Brand Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1BWcEiEg0bYc6cMXkUsuyrjN2STi9I_ra/preview",
        thumbnailUrl: "assets/video-thumbs/1BWcEiEg0bYc6cMXkUsuyrjN2STi9I_ra.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1BWcEiEg0bYc6cMXkUsuyrjN2STi9I_ra=w800",
        viewUrl: "https://drive.google.com/file/d/1BWcEiEg0bYc6cMXkUsuyrjN2STi9I_ra/view?usp=sharing"
      },
      {
        id: "1lNj4qnnT2jQI0-Q6RduDP-w_BpNTmTYk",
        group: "ai-ads",
        title: "Vgine Wash — Commercial Ad Reel",
        fileName: "Video by vginewash [DgWyUh4hT8L].mp4",
        category: "Brand Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1lNj4qnnT2jQI0-Q6RduDP-w_BpNTmTYk/preview",
        thumbnailUrl: "assets/video-thumbs/1lNj4qnnT2jQI0-Q6RduDP-w_BpNTmTYk.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1lNj4qnnT2jQI0-Q6RduDP-w_BpNTmTYk=w800",
        viewUrl: "https://drive.google.com/file/d/1lNj4qnnT2jQI0-Q6RduDP-w_BpNTmTYk/view?usp=sharing"
      },
      // Subfolder: claude ai video (7 videos)
      {
        id: "1r2O1EIdZsvE9WvBt16MIp48HRcDC4-ub",
        group: "claude-ai",
        title: "Gemini Spec Ad — 4K (With Sound)",
        fileName: "Gemini Spec Ad - 4K (sound).mp4",
        category: "4K Spec Ad",
        v: 0,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1r2O1EIdZsvE9WvBt16MIp48HRcDC4-ub/preview",
        thumbnailUrl: "assets/video-thumbs/1r2O1EIdZsvE9WvBt16MIp48HRcDC4-ub.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1r2O1EIdZsvE9WvBt16MIp48HRcDC4-ub=w800",
        viewUrl: "https://drive.google.com/file/d/1r2O1EIdZsvE9WvBt16MIp48HRcDC4-ub/view?usp=sharing"
      },
      {
        id: "1XmF36a8oEIyFL8wz17aUiDnROxkryurR",
        group: "claude-ai",
        title: "Spotify Brand Spec Ad — 4K",
        fileName: "Spotify Ad - 4K.mp4",
        category: "4K Spec Ad",
        v: 0,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1XmF36a8oEIyFL8wz17aUiDnROxkryurR/preview",
        thumbnailUrl: "assets/video-thumbs/1XmF36a8oEIyFL8wz17aUiDnROxkryurR.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1XmF36a8oEIyFL8wz17aUiDnROxkryurR=w800",
        viewUrl: "https://drive.google.com/file/d/1XmF36a8oEIyFL8wz17aUiDnROxkryurR/view?usp=sharing"
      },
      {
        id: "1fVmAp24kcjx0aCTrI9jITCXSf8KM5W_H",
        group: "claude-ai",
        title: "The Magical Blue Gummy Bear — 3D Story",
        fileName: "THE_MAGICAL_BLUE_GUMMY_BEAR_3D.mp4",
        category: "3D Animation",
        v: 0,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1fVmAp24kcjx0aCTrI9jITCXSf8KM5W_H/preview",
        thumbnailUrl: "assets/video-thumbs/1fVmAp24kcjx0aCTrI9jITCXSf8KM5W_H.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1fVmAp24kcjx0aCTrI9jITCXSf8KM5W_H=w800",
        viewUrl: "https://drive.google.com/file/d/1fVmAp24kcjx0aCTrI9jITCXSf8KM5W_H/view?usp=sharing"
      },
      {
        id: "1nJ36ompl3X7JKrUhFW20FuKtbp3aLrak",
        group: "claude-ai",
        title: "How Do Airplanes Actually Fly?",
        fileName: "HOW_DO_AIRPLANES_ACTUALLY_FLY.mp4",
        category: "3D Explainer",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1nJ36ompl3X7JKrUhFW20FuKtbp3aLrak/preview",
        thumbnailUrl: "assets/video-thumbs/1nJ36ompl3X7JKrUhFW20FuKtbp3aLrak.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1nJ36ompl3X7JKrUhFW20FuKtbp3aLrak=w800",
        viewUrl: "https://drive.google.com/file/d/1nJ36ompl3X7JKrUhFW20FuKtbp3aLrak/view?usp=sharing"
      },
      {
        id: "1g1yXkRp4cRwkERAApgQTB8A2bwZngP2x",
        group: "claude-ai",
        title: "Newton & Gravity — Visual Explainer",
        fileName: "newton-gravity.mp4",
        category: "3D Explainer",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1g1yXkRp4cRwkERAApgQTB8A2bwZngP2x/preview",
        thumbnailUrl: "assets/video-thumbs/1g1yXkRp4cRwkERAApgQTB8A2bwZngP2x.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1g1yXkRp4cRwkERAApgQTB8A2bwZngP2x=w800",
        viewUrl: "https://drive.google.com/file/d/1g1yXkRp4cRwkERAApgQTB8A2bwZngP2x/view?usp=sharing"
      },
      {
        id: "1ALPmZnI3KZ9oJUV77DvRIVVZrh5zlGHw",
        group: "claude-ai",
        title: "Cristiano Ronaldo — Motion Story Short",
        fileName: "ronaldo.mp4",
        category: "3D Story",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1ALPmZnI3KZ9oJUV77DvRIVVZrh5zlGHw/preview",
        thumbnailUrl: "assets/video-thumbs/1ALPmZnI3KZ9oJUV77DvRIVVZrh5zlGHw.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1ALPmZnI3KZ9oJUV77DvRIVVZrh5zlGHw=w800",
        viewUrl: "https://drive.google.com/file/d/1ALPmZnI3KZ9oJUV77DvRIVVZrh5zlGHw/view?usp=sharing"
      },
      {
        id: "10URytUSiEzSMyOkJXSKPW004ljuLm9oT",
        group: "claude-ai",
        title: "The Last Human on Earth — 3D Short",
        fileName: "THE_LAST_HUMAN_ON_EARTH.mp4",
        category: "3D Story",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/10URytUSiEzSMyOkJXSKPW004ljuLm9oT/preview",
        thumbnailUrl: "assets/video-thumbs/10URytUSiEzSMyOkJXSKPW004ljuLm9oT.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/10URytUSiEzSMyOkJXSKPW004ljuLm9oT=w800",
        viewUrl: "https://drive.google.com/file/d/10URytUSiEzSMyOkJXSKPW004ljuLm9oT/view?usp=sharing"
      },
      // Previously featured Google Drive edits (3 videos)
      {
        id: "1CdXn9b0dis45YwXtHOwaZ28izI9rIl04",
        group: "original",
        title: "Internship Motion & Reel Edit",
        fileName: "intern.mp4",
        category: "9:16 Reel",
        v: 1,
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1CdXn9b0dis45YwXtHOwaZ28izI9rIl04/preview",
        thumbnailUrl: "assets/video-thumbs/1CdXn9b0dis45YwXtHOwaZ28izI9rIl04.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1CdXn9b0dis45YwXtHOwaZ28izI9rIl04=w800",
        viewUrl: "https://drive.google.com/file/d/1CdXn9b0dis45YwXtHOwaZ28izI9rIl04/view?usp=drive_link"
      },
      {
        id: "1zbT_iGF6xGm86TZCjs-Uwe8rh0QlLC7p",
        group: "original",
        title: "The Lion King — 4K Cinematic Edit",
        fileName: "The LIon KIng.mp4",
        category: "4K Edit",
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1zbT_iGF6xGm86TZCjs-Uwe8rh0QlLC7p/preview",
        thumbnailUrl: "assets/video-thumbs/1zbT_iGF6xGm86TZCjs-Uwe8rh0QlLC7p.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1zbT_iGF6xGm86TZCjs-Uwe8rh0QlLC7p=w800",
        viewUrl: "https://drive.google.com/file/d/1zbT_iGF6xGm86TZCjs-Uwe8rh0QlLC7p/view?usp=drive_link"
      },
      {
        id: "1QZQzTu8IMU66wKJ9um0LHJKO5hJCi3rh",
        group: "original",
        title: "Creative Visual Montage",
        fileName: "VN20251121_191606.mp4",
        category: "Visual Edit",
        previewVideoUrl: "",
        embedUrl: "https://drive.google.com/file/d/1QZQzTu8IMU66wKJ9um0LHJKO5hJCi3rh/preview",
        thumbnailUrl: "assets/video-thumbs/1QZQzTu8IMU66wKJ9um0LHJKO5hJCi3rh.jpg",
        fallbackThumbnailUrl: "https://lh3.googleusercontent.com/d/1QZQzTu8IMU66wKJ9um0LHJKO5hJCi3rh=w800",
        viewUrl: "https://drive.google.com/file/d/1QZQzTu8IMU66wKJ9um0LHJKO5hJCi3rh/view?usp=drive_link"
      }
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
