export interface WishCardItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  message: string;
}

export interface StoryContent {
  recipientName: string;
  senderName: string;
  birthdayDate: string;
  intro: {
    headline: string;
    buttonText: string;
    subtext: string;
  };
  hero: {
    greeting: string;
    recipient: string;
    supportingCopy: string;
    scrollPrompt: string;
  };
  note: {
    sectionTitle: string;
    paragraphs: string[];
  };
  wishesCards: {
    sectionTitle: string;
    allOpenedMessage: string;
    items: WishCardItem[];
  };
  letter: {
    heading: string;
    salutation: string;
    paragraphs: string[];
    signOff: string;
  };
  wish: {
    headline: string;
    buttonText: string;
    fulfilledMessage: string;
    subtext: string;
  };
  ending: {
    headline: string;
    supportingText: string;
    playfulLine: string;
    replayText: string;
  };
  music: {
    audioUrl: string;
    trackTitle: string;
  };
}

export const storyData: StoryContent = {
  recipientName: "Viona Nathania",
  senderName: "Albert Willyam",
  birthdayDate: "July 26",
  intro: {
    headline: "A small surprise for someone celebrating a special day.",
    buttonText: "Open your surprise",
    subtext: "Best experienced with sound",
  },
  hero: {
    greeting: "Happy Birthday,",
    recipient: "Viona Nathania",
    supportingCopy: "I hope today gives you plenty of reasons to smile.",
    scrollPrompt: "Open your surprise",
  },
  note: {
    sectionTitle: "Just a little note",
    paragraphs: [
      "We may still be getting to know each other, but I’m glad our paths crossed.",
      "You have a way of making conversations feel easy and ordinary days a little more interesting.",
      "So today, I just wanted to make something small for you.",
    ],
  },
  wishesCards: {
    sectionTitle: "A few things I wish for you",
    allOpenedMessage: "And that’s only the beginning. I’m saving a few good wishes for later.",
    items: [
      {
        id: "wish-1",
        number: "01",
        title: "More good days",
        shortLabel: "A wish for you",
        message: "The kind of days that feel light, peaceful, and leave you with plenty of reasons to smile.",
      },
      {
        id: "wish-2",
        number: "02",
        title: "More happy surprises",
        shortLabel: "A wish for you",
        message: "May good things find you, including the ones you never knew you were waiting for.",
      },
      {
        id: "wish-3",
        number: "03",
        title: "Exciting new chapters",
        shortLabel: "A wish for you",
        message: "I hope this year brings new places, new stories, and experiences worth looking forward to.",
      },
      {
        id: "wish-4",
        number: "04",
        title: "Good people around you",
        shortLabel: "A wish for you",
        message: "People who appreciate you, support you, and make it easy for you to be yourself.",
      },
    ],
  },
  letter: {
    heading: "A little birthday note",
    salutation: "Hi Viona Nathania,",
    paragraphs: [
      "Happy birthday!",
      "I know we haven’t known each other for very long, but I’ve genuinely enjoyed getting to know you.",
      "Talking with you has been fun, comfortable, and sometimes unexpectedly capable of making an ordinary day feel better.",
      "I hope this new chapter brings you many good things, kind people, exciting experiences, and plenty of moments that make you genuinely happy.",
      "You deserve to have a wonderful day today.",
      "And maybe, if you don’t mind, I’d be happy to be around for a few of the stories that come next.",
      "Enjoy your special day.",
    ],
    signOff: "— Albert Willyam",
  },
  wish: {
    headline: "One last thing…",
    buttonText: "Make a wish",
    fulfilledMessage: "May good things find their way to you this year.",
    subtext: "Click or press Space to send your wish into the night sky",
  },
  ending: {
    headline: "Happy birthday once again, Viona Nathania.",
    supportingText: "I hope this small surprise made you smile.",
    playfulLine: "Now go enjoy your day—I’ll stop being unusually sweet.",
    replayText: "Play it again",
  },
  music: {
    audioUrl: "/music/serta-mulia.mp3",
    trackTitle: "Serta Mulia — Sal Priadi",
  },
};
