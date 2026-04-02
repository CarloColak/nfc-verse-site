export const revalidate = 86400;
const verses = [
  { reference: "Genesis 1:1", text: "In the beginning God created the heavens and the earth.", theme: "blue" },
  { reference: "Genesis 1:27", text: "So God created mankind in his own image.", theme: "yellow" },
  { reference: "Genesis 28:15", text: "I am with you and will watch over you wherever you go.", theme: "green" },
  { reference: "Exodus 14:14", text: "The Lord will fight for you; you need only to be still.", theme: "red" },
  { reference: "Exodus 33:14", text: "My Presence will go with you, and I will give you rest.", theme: "peach" },
  { reference: "Deuteronomy 31:6", text: "Be strong and courageous. Do not be afraid; the Lord your God goes with you.", theme: "lavender" },
  { reference: "Deuteronomy 31:8", text: "The Lord himself goes before you and will be with you.", theme: "cream" },
  { reference: "Joshua 1:9", text: "Be strong and courageous. Do not be afraid; the Lord your God will be with you wherever you go.", theme: "blue" },
  { reference: "1 Samuel 16:7", text: "People look at the outward appearance, but the Lord looks at the heart.", theme: "yellow" },
  { reference: "2 Samuel 22:31", text: "As for God, his way is perfect: The Lord’s word is flawless.", theme: "green" },
  { reference: "1 Chronicles 16:11", text: "Look to the Lord and his strength; seek his face always.", theme: "red" },
  { reference: "2 Chronicles 7:14", text: "If my people humble themselves and pray and seek my face, then I will hear from heaven.", theme: "peach" },
  { reference: "Nehemiah 8:10", text: "The joy of the Lord is your strength.", theme: "lavender" },
  { reference: "Job 19:25", text: "I know that my redeemer lives.", theme: "cream" },
  { reference: "Psalm 16:8", text: "I keep my eyes always on the Lord. With him at my right hand, I will not be shaken.", theme: "blue" },
  { reference: "Psalm 18:2", text: "The Lord is my rock, my fortress and my deliverer.", theme: "yellow" },
  { reference: "Psalm 23:1", text: "The Lord is my shepherd, I lack nothing.", theme: "green" },
  { reference: "Psalm 23:4", text: "I will fear no evil, for you are with me.", theme: "red" },
  { reference: "Psalm 27:1", text: "The Lord is my light and my salvation—whom shall I fear?", theme: "peach" },
  { reference: "Psalm 27:14", text: "Wait for the Lord; be strong and take heart and wait for the Lord.", theme: "lavender" },
  { reference: "Psalm 34:8", text: "Taste and see that the Lord is good.", theme: "cream" },
  { reference: "Psalm 34:17", text: "The righteous cry out, and the Lord hears them.", theme: "blue" },
  { reference: "Psalm 37:4", text: "Take delight in the Lord, and he will give you the desires of your heart.", theme: "yellow" },
  { reference: "Psalm 37:5", text: "Commit your way to the Lord; trust in him and he will do this.", theme: "green" },
  { reference: "Psalm 46:1", text: "God is our refuge and strength, an ever-present help in trouble.", theme: "red" },
  { reference: "Psalm 46:10", text: "Be still, and know that I am God.", theme: "peach" },
  { reference: "Psalm 51:10", text: "Create in me a pure heart, O God.", theme: "lavender" },
  { reference: "Psalm 55:22", text: "Cast your cares on the Lord and he will sustain you.", theme: "cream" },
  { reference: "Psalm 56:3", text: "When I am afraid, I put my trust in you.", theme: "blue" },
  { reference: "Psalm 62:6", text: "Truly he is my rock and my salvation; he is my fortress, I will not be shaken.", theme: "yellow" },
  { reference: "Psalm 73:26", text: "God is the strength of my heart and my portion forever.", theme: "green" },
  { reference: "Psalm 84:11", text: "No good thing does he withhold from those whose walk is blameless.", theme: "red" },
  { reference: "Psalm 91:1", text: "Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty.", theme: "peach" },
  { reference: "Psalm 91:4", text: "He will cover you with his feathers, and under his wings you will find refuge.", theme: "lavender" },
  { reference: "Psalm 103:2", text: "Praise the Lord, my soul, and forget not all his benefits.", theme: "cream" },
  { reference: "Psalm 118:24", text: "This is the day the Lord has made; let us rejoice and be glad in it.", theme: "blue" },
  { reference: "Psalm 119:105", text: "Your word is a lamp for my feet, a light on my path.", theme: "yellow" },
  { reference: "Psalm 121:1-2", text: "I lift up my eyes to the mountains—where does my help come from? My help comes from the Lord.", theme: "green" },
  { reference: "Psalm 139:14", text: "I praise you because I am fearfully and wonderfully made.", theme: "red" },
  { reference: "Psalm 143:8", text: "Show me the way I should go, for to you I entrust my life.", theme: "peach" },
  { reference: "Proverbs 3:5-6", text: "Trust in the Lord with all your heart and lean not on your own understanding.", theme: "lavender" },
  { reference: "Proverbs 4:23", text: "Above all else, guard your heart, for everything you do flows from it.", theme: "cream" },
  { reference: "Proverbs 16:3", text: "Commit to the Lord whatever you do, and he will establish your plans.", theme: "blue" },
  { reference: "Proverbs 18:10", text: "The name of the Lord is a fortified tower; the righteous run to it and are safe.", theme: "yellow" },
  { reference: "Ecclesiastes 3:1", text: "There is a time for everything, and a season for every activity under the heavens.", theme: "green" },
  { reference: "Isaiah 26:3", text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.", theme: "red" },
  { reference: "Isaiah 40:8", text: "The grass withers and the flowers fall, but the word of our God endures forever.", theme: "peach" },
  { reference: "Isaiah 40:29", text: "He gives strength to the weary and increases the power of the weak.", theme: "lavender" },
  { reference: "Isaiah 40:31", text: "Those who hope in the Lord will renew their strength.", theme: "cream" },
  { reference: "Isaiah 41:10", text: "Do not fear, for I am with you; do not be dismayed, for I am your God.", theme: "blue" },
  { reference: "Isaiah 43:2", text: "When you pass through the waters, I will be with you.", theme: "yellow" },
  { reference: "Isaiah 54:17", text: "No weapon forged against you will prevail.", theme: "green" },
  { reference: "Isaiah 55:8-9", text: "My thoughts are not your thoughts, neither are your ways my ways.", theme: "red" },
  { reference: "Isaiah 58:11", text: "The Lord will guide you always; he will satisfy your needs.", theme: "peach" },
  { reference: "Jeremiah 17:7", text: "Blessed is the one who trusts in the Lord, whose confidence is in him.", theme: "lavender" },
  { reference: "Jeremiah 29:11", text: "For I know the plans I have for you, plans to give you hope and a future.", theme: "cream" },
  { reference: "Jeremiah 33:3", text: "Call to me and I will answer you.", theme: "blue" },
  { reference: "Lamentations 3:22-23", text: "His mercies never come to an end; they are new every morning.", theme: "yellow" },
  { reference: "Ezekiel 36:26", text: "I will give you a new heart and put a new spirit in you.", theme: "green" },
  { reference: "Micah 6:8", text: "Act justly and to love mercy and to walk humbly with your God.", theme: "red" },
  { reference: "Nahum 1:7", text: "The Lord is good, a refuge in times of trouble.", theme: "peach" },
  { reference: "Zephaniah 3:17", text: "The Lord your God is with you, the Mighty Warrior who saves.", theme: "lavender" },
  { reference: "Matthew 5:14", text: "You are the light of the world.", theme: "cream" },
  { reference: "Matthew 6:21", text: "For where your treasure is, there your heart will be also.", theme: "blue" },
  { reference: "Matthew 6:33", text: "Seek first his kingdom and his righteousness.", theme: "yellow" },
  { reference: "Matthew 7:7", text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", theme: "green" },
  { reference: "Matthew 11:28", text: "Come to me, all you who are weary and burdened, and I will give you rest.", theme: "red" },
  { reference: "Matthew 17:20", text: "If you have faith as small as a mustard seed, nothing will be impossible for you.", theme: "peach" },
  { reference: "Matthew 19:26", text: "With God all things are possible.", theme: "lavender" },
  { reference: "Matthew 22:37", text: "Love the Lord your God with all your heart and with all your soul and with all your mind.", theme: "cream" },
  { reference: "Matthew 22:39", text: "Love your neighbor as yourself.", theme: "blue" },
  { reference: "Matthew 28:20", text: "Surely I am with you always, to the very end of the age.", theme: "yellow" },
  { reference: "Mark 9:23", text: "Everything is possible for one who believes.", theme: "green" },
  { reference: "Mark 10:27", text: "With God all things are possible.", theme: "red" },
  { reference: "Luke 1:37", text: "For no word from God will ever fail.", theme: "peach" },
  { reference: "Luke 6:31", text: "Do to others as you would have them do to you.", theme: "lavender" },
  { reference: "Luke 11:9", text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", theme: "cream" },
  { reference: "Luke 18:1", text: "Always pray and do not give up.", theme: "blue" },
  { reference: "John 1:5", text: "The light shines in the darkness, and the darkness has not overcome it.", theme: "yellow" },
  { reference: "John 3:16", text: "For God so loved the world that he gave his one and only Son.", theme: "green" },
  { reference: "John 8:12", text: "I am the light of the world. Whoever follows me will never walk in darkness.", theme: "red" },
  { reference: "John 10:10", text: "I have come that they may have life, and have it to the full.", theme: "peach" },
  { reference: "John 11:25", text: "I am the resurrection and the life.", theme: "lavender" },
  { reference: "John 13:34", text: "Love one another. As I have loved you, so you must love one another.", theme: "cream" },
  { reference: "John 14:6", text: "I am the way and the truth and the life.", theme: "blue" },
  { reference: "John 14:27", text: "Peace I leave with you; my peace I give you.", theme: "yellow" },
  { reference: "John 15:5", text: "If you remain in me and I in you, you will bear much fruit.", theme: "green" },
  { reference: "John 15:13", text: "Greater love has no one than this: to lay down one’s life for one’s friends.", theme: "red" },
  { reference: "John 16:33", text: "Take heart! I have overcome the world.", theme: "peach" },
  { reference: "Acts 1:8", text: "You will receive power when the Holy Spirit comes on you.", theme: "lavender" },
  { reference: "Romans 5:8", text: "God demonstrates his own love for us in this: While we were still sinners, Christ died for us.", theme: "cream" },
  { reference: "Romans 8:18", text: "Our present sufferings are not worth comparing with the glory that will be revealed.", theme: "blue" },
  { reference: "Romans 8:28", text: "In all things God works for the good of those who love him.", theme: "yellow" },
  { reference: "Romans 8:31", text: "If God is for us, who can be against us?", theme: "green" },
  { reference: "Romans 10:9", text: "If you declare with your mouth, ‘Jesus is Lord,’ and believe in your heart, you will be saved.", theme: "red" },
  { reference: "Romans 12:2", text: "Be transformed by the renewing of your mind.", theme: "peach" },
  { reference: "1 Corinthians 10:13", text: "God is faithful; he will not let you be tempted beyond what you can bear.", theme: "lavender" },
  { reference: "1 Corinthians 13:4-7", text: "Love is patient, love is kind. It always protects, always trusts, always hopes, always perseveres.", theme: "cream" },
  { reference: "2 Corinthians 5:7", text: "For we live by faith, not by sight.", theme: "blue" },
  { reference: "Philippians 4:6-7", text: "Do not be anxious about anything, but in every situation, by prayer, present your requests to God.", theme: "yellow" },
];

const themes = {
  blue: { background: "#DCE6F1", foreground: "#5A8FD8" },
  yellow: { background: "#F7EDB8", foreground: "#C89B1E" },
  red: { background: "#F4D6D6", foreground: "#C76565" },
  green: { background: "#DCECD8", foreground: "#5E9B63" },
  peach: { background: "#F6DDD2", foreground: "#D07A5C" },
  lavender: { background: "#E6DDF3", foreground: "#7C69B8" },
  cream: { background: "#F4EFE7", foreground: "#B38A5A" },
};

function getVerseOfDay() {
  const startUtc = Date.UTC(2026, 0, 1);
  const now = new Date();

  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );

  const diffInDays = Math.floor((todayUtc - startUtc) / (1000 * 60 * 60 * 24));
  const index = ((diffInDays % verses.length) + verses.length) % verses.length;

  return verses[index];
}

function getFontSize(text: string) {
  const length = text.length;

  if (length <= 35) return "64px";
  if (length <= 55) return "56px";
  if (length <= 80) return "48px";
  if (length <= 110) return "42px";
  return "36px";
}

function getLineHeight(text: string) {
  const length = text.length;

  if (length <= 55) return "0.98";
  if (length <= 90) return "1.02";
  return "1.06";
}

export default function Home() {
  const verse = getVerseOfDay();
  const theme = themes[verse.theme as keyof typeof themes];

  return (
    <main
      style={{
        backgroundColor: theme.background,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "430px",
          height: "100%",
          margin: "0 auto",
          padding: "56px 34px 42px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div />

        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <h1
            style={{
              color: theme.foreground,
              fontFamily: "serif",
              fontWeight: 700,
              fontSize: getFontSize(verse.text),
              lineHeight: getLineHeight(verse.text),
              letterSpacing: "-0.05em",
              margin: 0,
              maxWidth: "310px",
              textWrap: "balance",
            }}
          >
            {verse.text}
          </h1>
        </div>

        <div style={{ paddingBottom: "8px" }}>
          <p
            style={{
              color: theme.foreground,
              margin: 0,
              textAlign: "center",
              letterSpacing: "0.22em",
              fontSize: "16px",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            {verse.reference}
          </p>
        </div>
      </section>
    </main>
  );
}