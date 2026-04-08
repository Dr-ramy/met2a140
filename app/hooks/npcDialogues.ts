'use client';

export interface DialogueNode {
  message: string;
  options?: string[];
}

export interface FAQEntry {
  question: string;
  answer: string;
  keywords?: string[];
}

export interface NPCData {
  greeting: string;
  faqs: FAQEntry[];
  voice?: 'female' | 'male';
}

export const npcFAQs: Record<string, NPCData> = {
  npc1: {
    greeting: "Welcome! I'm your practical guide to E-Learning Design. I'm here to provide resources, links, and solutions to common workflow problems.",
    faqs: [
      {
        question: "Where can I find full video courses on Instructional Design?",
        answer: "I highly recommend checking out Devlin Peck's YouTube channel for comprehensive guides on the ADDIE model and portfolio building. Visit: youtube.com/c/DevlinPeck.",
        keywords: ["Video courses", "Instructional design tutorials", "Devlin Peck"]
      },
      {
        question: "How do I solve the problem of 'Scope Creep' during a project?",
        answer: "Scope creep happens when the project keeps expanding. Fix this by using a strict Storyboard template before developing. You can download free templates from elearningcoach.com.",
        keywords: ["Scope creep", "Project problem", "Storyboard templates"]
      },
      {
        question: "Are there websites to test my e-learning courses before publishing?",
        answer: "Yes! Always test your SCORM packages on SCORM Cloud (scorm.com) before uploading them to your actual LMS. It helps identify tracking errors for free.",
        keywords: ["Test course", "SCORM Cloud", "Publishing issues"]
      }
    ],
    voice: 'male'
  },

  wpc2: {
    greeting: "Hi there! I handle Canva troubleshooting. Let's fix your design issues and find the best graphic resources.",
    faqs: [
      {
        question: "My Canva exports look blurry. How do I fix this?",
        answer: "If your text or graphics are blurry, stop exporting as standard PNG. For educational worksheets, always choose 'PDF Print' in the download settings, and select the CMYK color profile if you have Canva Pro.",
        keywords: ["Blurry export", "Canva fix", "PDF Print"]
      },
      {
        question: "Where can I learn advanced Canva tricks for education?",
        answer: "Visit the 'Canva Design School' (designschool.canva.com). They have specific video modules on creating engaging educational materials and slide decks.",
        keywords: ["Canva video tutorials", "Design school", "Learn Canva"]
      },
      {
        question: "How can I share a Canva design as a template for my students?",
        answer: "Don't share the direct edit link. Go to Share > More > 'Template Link'. This gives them a fresh copy without altering your original design.",
        keywords: ["Share template", "Canva links", "Student access"]
      }
    ],
    voice: 'female'
  },

  wpc3: {
    greeting: "Hello, Articulate Storyline developer! I'm here to solve trigger errors, SCORM issues, and share expert resources.",
    faqs: [
      {
        question: "My triggers aren't working in the correct order. What's wrong?",
        answer: "Storyline executes triggers from top to bottom. If a variable changes before a state change, the state might not update. Open your Trigger panel and use the arrows to reorder them logically.",
        keywords: ["Trigger issues", "Fix triggers", "Storyline errors"]
      },
      {
        question: "Where can I find free Storyline templates and community help?",
        answer: "The best resource on the internet is the E-Learning Heroes community (community.articulate.com). It has thousands of free project files, video tutorials, and a forum for debugging.",
        keywords: ["Storyline templates", "E-learning Heroes", "Help forum"]
      },
      {
        question: "My course audio isn't playing automatically on the first slide. Why?",
        answer: "Modern browsers block autoplaying audio. Fix this by adding a 'Start Course' button on the very first slide. This forces user interaction, allowing audio to play on subsequent slides.",
        keywords: ["Audio autoplay fix", "Browser block", "Storyline audio"]
      }
    ],
    voice: 'male'
  },

  prof1: {
    greeting: "Welcome! If you are facing animation or audio sync issues in Powtoon, I have the solutions and video guides you need.",
    faqs: [
      {
        question: "My voiceover doesn't match the Powtoon animations. How to fix it?",
        answer: "This is a common timeline issue. Use the 'Audio per slide' feature instead of 'Entire video' audio. This allows you to sync specific sentences precisely with the entry effects on each slide.",
        keywords: ["Powtoon audio sync", "Timeline fix", "Voiceover issues"]
      },
      {
        question: "Where can I watch tutorials on creating Powtoon explainer videos?",
        answer: "Check out the Powtoon Academy at powtoon.com/tutorials. They offer step-by-step video guides on creating professional educational explainers.",
        keywords: ["Powtoon tutorials", "Video guides", "Learn animation"]
      }
    ],
    voice: 'female'
  },

  prof2: {
    greeting: "Hi! I provide technical support for Animoto and video formatting solutions.",
    faqs: [
      {
        question: "My Animoto video looks cut off on mobile devices. What do I do?",
        answer: "You likely used a 16:9 aspect ratio. If your students are learning on mobile, change the project settings in Animoto to a 1:1 (Square) or 9:16 (Vertical) ratio before exporting.",
        keywords: ["Animoto mobile issue", "Aspect ratio fix", "Video cut off"]
      },
      {
        question: "How can I integrate Animoto videos directly into my LMS or custom web app?",
        answer: "Instead of downloading huge MP4 files, click the 'Share' icon in Animoto and copy the 'Embed Code' (iframe). Paste this HTML code directly into your LMS page to save bandwidth.",
        keywords: ["Embed Animoto", "iframe code", "LMS integration"]
      }
    ],
    voice: 'male'
  },

  prof3: {
    greeting: "Hello! Struggling with data visualization or Piktochart exports? Let's fix that.",
    faqs: [
      {
        question: "The Piktochart infographic is too long to print or export. Solution?",
        answer: "If it's too long, use the 'Blocks' feature. You can download your infographic as 'Blocks' (multiple standard-sized pages) instead of one long image, making it perfect for PDF handouts.",
        keywords: ["Piktochart export fix", "Long infographic", "Print blocks"]
      },
      {
        question: "Is there a specific channel to learn data visualization with Piktochart?",
        answer: "Yes, visit their official YouTube channel (youtube.com/c/Piktochart) for great webinars on how to turn boring statistics into engaging educational charts.",
        keywords: ["Piktochart videos", "Data visualization tutorials", "YouTube"]
      }
    ],
    voice: 'female'
  },

  prof4: {
    greeting: "I am the Integration Specialist. I solve errors that happen when you combine different tools together.",
    faqs: [
      {
        question: "My embedded Powtoon/Canva link is showing a blank grey box in Storyline. Why?",
        answer: "This is usually a CORS (Cross-Origin) security block or an HTTPS issue. Ensure the URL you are embedding starts with 'https://' and not 'http://'. Also, test the published file in a real server, not locally.",
        keywords: ["Blank embed", "Iframe fix", "Integration error", "CORS"]
      },
      {
        question: "How do I compress my final course file if it's too large to upload?",
        answer: "If your zipped course exceeds LMS limits, use tools like Handbrake (handbrake.fr) to compress videos before putting them in Storyline, and use tinypng.com to compress images.",
        keywords: ["File size too large", "Compress course", "Handbrake", "TinyPNG"]
      }
    ],
    voice: 'male'
  },

  prof6: {
    greeting: "Hi! I manage media assets. I can direct you to the best free resource websites and solve media format errors.",
    faqs: [
      {
        question: "Where can I download free, high-quality images and vector graphics legally?",
        answer: "For educational projects, use sites like Freepik.com (vectors), Unsplash.com, or Pexels.com (photos). Always check the Creative Commons license before commercial use.",
        keywords: ["Free images", "Vector websites", "Freepik", "Unsplash"]
      },
      {
        question: "My audio file won't upload to the authoring tool. How to fix the format?",
        answer: "Authoring tools are strict about audio. If you have an M4A or OGG file, it might fail. Use a free online converter like cloudconvert.com to change your audio to standard MP3 or 16-bit WAV.",
        keywords: ["Audio format error", "File won't upload", "Cloudconvert", "MP3 WAV"]
      }
    ],
    voice: 'female'
  },

  prof7: {
    greeting: "Hello! I am your Publishing and Monetization guide. I help you get your content online and ready for sale.",
    faqs: [
      {
        question: "How can I sell my educational materials and worksheets online?",
        answer: "Platforms like Teachers Pay Teachers (teacherspayteachers.com) are excellent for this. Ensure your Canva or Word resources are exported as secured PDFs so they can't be easily edited, protecting your copyright.",
        keywords: ["Sell courses", "Teachers Pay Teachers", "TpT", "Secure PDF"]
      },
      {
        question: "My students are complaining that the LMS logs them out while watching a video. Fix?",
        answer: "This is a 'timeout' error. The LMS thinks they are idle because they aren't clicking anything. Add interactive checkpoints (like a simple quiz question) every 3-4 minutes in your video to keep the session active.",
        keywords: ["LMS timeout fix", "Student logged out", "Interactive video"]
      },
      {
        question: "What is the best way to host a portfolio to showcase my course designs?",
        answer: "You can use Amazon S3 (aws.amazon.com/s3) or Google Cloud Storage to host your Storyline HTML5 outputs cheaply. You can then link these hosted files directly to your personal portfolio website.",
        keywords: ["Host portfolio", "Amazon S3", "Showcase courses"]
      }
    ],
    voice: 'male'
  }
};