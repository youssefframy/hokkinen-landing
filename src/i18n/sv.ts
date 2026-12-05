// Plain, accurate Swedish translation of en.ts. Must keep the exact same shape.
import type { Copy } from './en';

export const sv: Copy = {
  lang: 'sv',
  meta: {
    title: 'Michael Hokkinen | Väck din kraft. Lev som magi.',
    description:
      'Jag hjälper människor som vuxit ur sitt liv att hitta klarhet och mod för att börja sitt nästa kapitel. Hör av dig, se vad jag tar, lyssna.',
    disclosureTitle: 'Information om länkar',
    disclosureDescription: 'Hur jag tjänar pengar på länkar på den här sidan, och vad sidan inte är.',
    notFoundTitle: 'Tappade frekvensen',
  },
  a11y: { skip: 'Hoppa till innehållet', menu: 'Meny', close: 'Stäng', home: 'Michael Hokkinen, startsidan', language: 'Språk', loading: 'Laddar' },
  nav: {
    story: 'Om mig',
    take: 'Vad jag tar',
    transformations: 'Förvandlingar',
    listen: 'Titta och lyssna',
    contact: 'Kontakt',
    disclosure: 'Information om länkar',
  },
  cta: { contact: 'Kontakt', order: 'Beställ Magic Drops', listen: 'Lyssna', send: 'Skicka meddelande', home: 'Tillbaka hem' },
  perk: { title: 'Gratis personlig coachning ingår', text: 'Köp via min länk så guidar jag dig personligen.' },
  hero: {
    mantra: 'Väck din kraft.',
    line1: 'Det börjar',
    line2: 'inifrån',
    sub: 'Jag hjälper dig att ta tillbaka din hälsa i dina egna händer.',
    alt: 'En man sitter på en klippa ovanför ett hav av moln i soluppgången och blickar ut.',
  },
  follow: {
    title: 'Följ med',
    intro: 'Jag finns där du redan scrollar. Välj en.',
    followers: 'följare',
    rows: {
      youtube: { name: 'YouTube', meta: '@Michael33a' },
      instagram: { name: 'Instagram', meta: 'Vardag och DM' },
      tiktok: { name: 'TikTok', meta: 'Kort och ärligt' },
      podcast: { name: 'The Michael Show', meta: 'Podcast på Spotify' },
      facebook: { name: 'Facebook', meta: 'Community' },
    },
  },
  story: {
    mantra: 'Lita på din plan.',
    title: 'Jag vaknade 2012 och fortsatte.',
    lede: 'Jag hjälper människor som vuxit ur sitt liv att hitta klarhet och mod för att börja sitt nästa kapitel.',
    // PLACEHOLDER: ersätt med Michaels egen Om mig-text.
    paragraphs: [
      'Det året öppnades något. Sedan dess har jag vandrat genom det mystiska, det psykologiska och livets enkla medicin, och skrattat mycket på vägen.',
      'I flera år var min hud högljudd. Eksem bestämde stämningen under de flesta av mina dagar. Jag blev nyfiken, valde ett enkelt protokoll och gav det trettio dagar med kameran på.',
      'Trettio dagar senare såg jag annorlunda ut och kände mig annorlunda. Jag är ingen läkare och jag säger inte vad som kommer att hända för dig. Jag berättar vad som hände för mig.',
    ],
    alt: 'Michael på scen i en paljettkappa med pälskant och headset, mitt i en mening.',
  },
  gold: {
    figure: '30',
    line: 'dagar. Så länge gav jag det.',
    note: 'Ett protokoll. En kamera. Min egen hud.',
  },
  take: {
    mantra: 'Lev som magi, med en rutin.',
    kicker: 'Vad jag tar',
    intro: 'Det här är den jag använder själv. Det här är mina anteckningar, inte medicinska råd.',
    // PLACEHOLDER: bekräfta raden med Michael.
    name: 'Magic Drops',
    line: 'En del av min dagliga rutin. Jag håller det enkelt.',
  },
  transformations: {
    mantra: 'Lita på din plan.',
    title: 'Förvandlingar',
    intro: 'Verkliga människor. Verkliga upplevelser.',
    before: 'Före',
    after: 'Efter',
    note: 'Individuella upplevelser. Resultaten varierar. Inte medicinska råd.',
    more: 'Fler förvandlingar',
    carousel: { label: 'Före- och efterbilder', prev: 'Föregående', next: 'Nästa', pause: 'Pausa', play: 'Spela', slide: '{n} av {total}' },
    closing: { big: 'Och många fler på väg.', ask: 'Vad väntar du på?' },
    // Berättelser från Michael. Ordningen matchar storyMedia i src/data/transformations.ts.
    stories: [
      {
        title: '60 dagar med Magic Drops. Hans historia.',
        lines: [
          'I flera år har hudproblem varit en del av hans liv.',
          'Han bestämde sig för att prova något annorlunda och började använda dropparna dagligen.',
          'Efter 60 dagar märkte han en synlig förbättring av sin hud.',
          'Gud skapar inget problem utan en lösning.',
        ],
        tagline: 'En verklig person. En verklig upplevelse. 60 dagar.',
      },
      {
        title: '10 dagar. En märkbar skillnad.',
        lines: [
          'Min personliga erfarenhet av Magic Drops.',
          'Jag har kämpat med hudproblem, särskilt vid hårfästet och bakom öronen.',
          'Jag bestämde mig för att prova Magic Drops och dokumentera min upplevelse.',
          'Något jag märkte överraskade mig.',
          'Redan under de första 10 dagarna hade hudproblemen bakom öronen och i hårbotten förbättrats synligt.',
          'Efter 30 dagar fortsatte jag att märka positiva förändringar.',
          'Jag delar min personliga erfarenhet eftersom jag tror på att vara öppen med vad jag provar och vilka resultat jag får.',
        ],
        tagline: '30 dagar. Min resa. Min upplevelse.',
        cta: { lead: 'Vill du prova själv?', link: 'Köp via min länk', tail: 'och få GRATIS personlig vägledning av mig!' },
        small: 'Individuella upplevelser och resultat kan variera.',
      },
      {
        title: '2 månader. En synlig förändring.',
        lines: [
          'Ett föräldraperspektiv och ett barns resa.',
          'Barnet hade synliga hudproblem på foten och benet.',
          'Efter 2 månaders användning av dropparna märkte familjen en synlig skillnad i huden.',
          'Varje resa är olika, men det är uppmuntrande att se förändringar som dessa.',
        ],
        tagline: 'En verklig upplevelse. 2 månader. En familjs berättelse.',
      },
    ],
  },
  listen: {
    mantra: 'Lev som magi.',
    title: 'Titta och lyssna',
    intro: 'Samtal om förvandling, resor och ett och annat skratt.',
    video: { label: 'The Michael Show #22', guest: 'med Clayton Thomas', play: 'Spela upp video', open: 'Titta på YouTube' },
    podcastTitle: 'The Michael Show',
    podcastLine: 'Nya avsnitt på Spotify.',
    podcastPlay: 'Ladda spelaren',
    podcastOpen: 'Öppna i Spotify',
  },
  contact: {
    mantra: 'Väck din kraft.',
    title: 'Kontakta mig',
    p: 'Berätta vilket kapitel du lämnar och vad du hoppas på i nästa. Jag läser varje meddelande och svarar själv.',
    form: {
      name: 'Namn',
      email: 'E-post',
      message: 'Meddelande',
      sending: 'Skickar',
      ok: 'Mottaget. Jag svarar snart.',
      error: 'Det gick inte att skicka. Försök igen om en stund.',
      invalid: 'Fyll i alla fält med en giltig e-postadress.',
    },
  },
  footer: {
    big: 'Lev som magi.',
    links: 'På andra ställen',
    merch: 'Merch',
    protocol: 'Protokoll och böcker',
    disclosure: 'Information om länkar',
    medical: 'Jag är ingen läkare. Allt på den här sidan är min egen erfarenhet och är inte medicinska råd. Prata med en kvalificerad yrkesperson innan du ändrar vad du tar.',
    rights: 'Michael Hokkinen',
  },
  disclosurePage: {
    title: 'Information om länkar',
    affiliateH: 'Affiliatelänkar',
    affiliateP: 'Vissa länkar på den här sidan går till The ROOT Brands via min personliga värvningslänk. Det påverkar inte priset du betalar.',
    medicalH: 'Inte medicinska råd',
    medicalP: 'Jag delar min egen erfarenhet. Jag påstår inte att något jag tar behandlar, botar eller förebygger ett tillstånd, och inget här ersätter råd från en läkare. Om du tar medicin eller har ett hälsotillstånd, prata med en kvalificerad yrkesperson först.',
    creditsH: 'Fotokrediter',
    creditsP: 'Fotografierna på den här sidan är platshållare från Unsplash tills jag lägger in mina egna.',
  },
  notFound: {
    title: 'Tappade frekvensen.',
    p: 'Den här sidan är en rak linje. Låt oss ställa in oss igen.',
  },
};
