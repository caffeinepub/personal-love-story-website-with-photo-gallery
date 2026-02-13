export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  isLocal?: boolean;
}

export interface LoveStoryContent {
  hero: {
    title: string;
    subtitle: string;
    dedication: string;
  };
  ourStory: {
    title: string;
    paragraphs: string[];
  };
  timeline: {
    title: string;
    entries: TimelineEntry[];
  };
  gallery: {
    title: string;
    items: GalleryItem[];
  };
  closingNote: {
    title: string;
    message: string;
    signature: string;
  };
}

export const loveStoryContent: LoveStoryContent = {
  hero: {
    title: "Forever & Always",
    subtitle: "A Love Story",
    dedication: "To the love of my life, my heart, my everything"
  },
  ourStory: {
    title: "Our Story",
    paragraphs: [
      "From the moment our eyes first met, I knew my life would never be the same. You walked into my world and filled it with light, laughter, and a love I never knew existed. Every day with you is a gift, a beautiful chapter in our endless story.",
      "Through every sunrise and sunset, every challenge and triumph, you've been my constant. Your smile brightens my darkest days, your touch calms my restless soul, and your love gives me strength I never knew I had.",
      "This website is a small tribute to the incredible journey we've shared and the countless memories we've created together. Each photo, each moment captured here, represents a piece of my heart that belongs to you."
    ]
  },
  timeline: {
    title: "Our Journey Together",
    entries: [
      {
        date: "The Beginning",
        title: "When We First Met",
        description: "The day that changed everything. A chance encounter that felt like destiny bringing two souls together."
      },
      {
        date: "First Adventure",
        title: "Our First Trip Together",
        description: "Exploring new places hand in hand, creating memories that would last a lifetime."
      },
      {
        date: "Special Moments",
        title: "Countless Beautiful Days",
        description: "From quiet evenings at home to grand adventures, every moment with you is precious."
      },
      {
        date: "Today & Forever",
        title: "Our Love Grows Stronger",
        description: "With each passing day, my love for you deepens. Here's to our beautiful present and even brighter future."
      }
    ]
  },
  gallery: {
    title: "Our Memories",
    items: [
      {
        id: "1",
        src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
        alt: "Romantic couple moment",
        caption: "A perfect moment frozen in time",
        isLocal: false
      },
      {
        id: "2",
        src: "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80",
        alt: "Together in nature",
        caption: "Adventures together",
        isLocal: false
      },
      {
        id: "3",
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
        alt: "Holding hands",
        caption: "Hand in hand, heart to heart",
        isLocal: false
      },
      {
        id: "4",
        src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80",
        alt: "Sunset together",
        caption: "Watching the world together",
        isLocal: false
      },
      {
        id: "5",
        src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80",
        alt: "Joyful moments",
        caption: "Laughter and love",
        isLocal: false
      },
      {
        id: "6",
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",
        alt: "Romantic embrace",
        caption: "In your arms, I'm home",
        isLocal: false
      }
    ]
  },
  closingNote: {
    title: "To My Love",
    message: "Words can never fully express what you mean to me. You are my best friend, my partner, my soulmate. Thank you for choosing me, for loving me, and for making every day an adventure. I promise to cherish you, support you, and love you with all that I am, today and always.",
    signature: "Forever yours"
  }
};
