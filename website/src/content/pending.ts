/**
 * Unconfirmed public facts and ship-if-silent defaults.
 * Numbers in comments are items from the Day 7 sheet (section B unless marked A).
 * Set `confirmed` to replace a default. Leave it unset to keep the default.
 * Hidden sections are the boolean flags below.
 */

export type Pending<T> = {
  default: T;
  confirmed?: T;
};

export function resolve<T>(item: Pending<T>): T {
  return item.confirmed !== undefined ? item.confirmed : item.default;
}

export type DatedLink = {
  title: string;
  date: string;
  href: string;
};

export type PastTalk = {
  year: string;
  event: string;
  href?: string;
};

/** #9 ADPList profile URL (section A). Found, not yet accepted. Used on Mentoring, Recognition, and About. */
export const adpListUrl: Pending<string> = {
  default: "https://adplist.org/mentors/rahat-khanna-mappmechanic",
};

/**
 * Mar 2, 2018 freeCodeCamp live-comment article. Off.
 * The Feb 11, 2018 graph article stays on Recognition, Home, and Vision.
 */
export const showLiveCommentArticle = false;

const liveCommentArticle: DatedLink = {
  title: "How to Build a Live Comment Feature Using JavaScript and Pusher",
  date: "Mar 2, 2018",
  href: "https://www.freecodecamp.org/news/how-to-build-a-live-comment-feature-using-javascript-and-pusher-747d51e21430/",
};

/**
 * #11a freeCodeCamp articles (section A).
 * The real-time graph page is dated Feb 11, 2018, not Feb 10.
 * The live-comment article stays in this list and is removed by showLiveCommentArticle.
 */
export const freeCodeCampArticles: Pending<DatedLink[]> = {
  default: [
    liveCommentArticle,
    {
      title: "How to Build a Real-Time Graph Using JavaScript and Pusher",
      date: "Feb 11, 2018",
      href: "https://www.freecodecamp.org/news/how-to-build-a-real-time-graph-using-javascript-pusher-d15ccb7a4b82/",
    },
  ],
};

/** #13a Packt book URL (section A). */
export const packtBook: Pending<{ title: string; publisher: string; year: string; href: string }> = {
  default: {
    title: "Getting Started with Ionic",
    publisher: "Packt",
    year: "2016",
    href: "https://www.packtpub.com/en-us/product/getting-started-with-ionic-9781784390570",
  },
};

/** #11b Packt article (Jun 12, 2016). No URL was found, so the link stays off. */
export const packtArticleUrl: Pending<string | null> = {
  default: null,
};

/** #1 Age / first paid client. No age, no client name. */
export const firstWebsitesLine: Pending<string> = {
  default: "I built my first websites as a teenager, starting with my school's.",
};

/** #2 Fintech name. The scene sentence stays off via showFintechScene. */
export const fintechName: Pending<string> = {
  default: "a fintech payments startup",
};

/** #2 Scene from the CTO year. Off. */
export const showFintechScene = false;

/** #2 Scene text. Used only when showFintechScene is true. */
export const fintechScene: Pending<string> = {
  default: "",
};

/**
 * #5 First AI build.
 * The sheet's 2024 line conflicts with the known 2023 start, so this ships with no year.
 */
export const aiBuildLine: Pending<string> = {
  default: "I've been building with AI agents.",
};

/** #6 FrameFoundry. Off. */
export const showFrameFoundry = false;

/** #6 FrameFoundry text. Used only when showFrameFoundry is true. */
export const frameFoundryLine: Pending<string> = {
  default: "",
};

/** #7 Family line. Off. */
export const showFamilyLine = false;

/** #7 Family text. Used only when showFamilyLine is true. */
export const familyLine: Pending<string> = {
  default: "",
};

/** #8 Agentic UX bridge story. The teaser ships without this section. */
export const showBridgeStory = false;

/** #8 Bridge story text. Used only when showBridgeStory is true. */
export const bridgeStory: Pending<string> = {
  default: "",
};

/** #10 /vision field-note date. Null removes the date. */
export const fieldNoteDate: Pending<string | null> = {
  default: null,
};

/**
 * #12 Talk titles. Defaults are the topic names.
 * A confirmed list replaces them in order, one title per topic.
 */
export const talkTitles: Pending<readonly string[]> = {
  default: [
    "Proving the agent did it",
    "Understanding agent swarms and software factories",
    "From large-scale UX to agentic UX",
    "From incident to test case",
    "Builder and teacher story",
  ],
};

/** #12 Topic 5 abstract. Hidden. */
export const showTopicFiveAbstract = false;

/** #12 Topic 5 abstract text. Used only when showTopicFiveAbstract is true. */
export const topicFiveAbstract: Pending<string> = {
  default: "",
};

/** #12 Formats. Hidden. */
export const showSpeakingFormats = false;

/** #12 Formats text. Used only when showSpeakingFormats is true. */
export const speakingFormats: Pending<string> = {
  default: "",
};

/** #12 Optional read-aloud intro. Hidden. */
export const showReadAloudIntro = false;

/** #12 Read-aloud text. Used only when showReadAloudIntro is true. */
export const readAloudIntro: Pending<string> = {
  default: "",
};

/** #12 Upcoming talks. Hidden until one is accepted and approved. */
export const showUpcomingTalks = false;

/** #12 Upcoming talk text. Used only when showUpcomingTalks is true. */
export const upcomingTalk: Pending<string> = {
  default: "",
};

/**
 * #12 Past talks. Listed without links.
 * Vancouver.dev DevTalks 2024 stays off unless showVancouverDevTalks is true.
 */
export const pastTalks: Pending<PastTalk[]> = {
  default: [
    { year: "2015", event: "JS Remote Conf" },
    { year: "2016", event: "GDG DevFest Bangalore" },
  ],
};

/** #12 Past-talk links. Off. Talks are listed without links. */
export const showPastTalkLinks = false;

/** #12 Vancouver.dev DevTalks 2024. Off until it is confirmed as a public talk Apple approved. */
export const showVancouverDevTalks = false;

/**
 * Home sections under the thesis: arc, profile, speaking, writing, and impact. Off.
 * The thesis and the "what I build" section stay.
 */
export const showHomeBelowThesis = false;

/**
 * Public copy that says dashboard or metrics. Off.
 * Covers Vision (field notes and the hero strip), the Projects principle,
 * and the agent-observability case study. The noindex design system stays as it is.
 */
export const showVisionDashboardWording = false;

/** Rahat OS block on Vision. Off. */
export const showRahatOs = false;

/**
 * Unsourced Flipkart claims. Off.
 * The projects card title "Flipkart Post-Order Systems" and the line
 * "India's largest ecommerce platform" stay hidden until this is true.
 */
export const showFlipkartUnsourcedClaims = false;

/** Hero metric strip on the agent-observability case study. Off. Nothing replaces it. */
export const showCaseStudyMetrics = false;

/**
 * VideoLetter sign-up. Off until a provider is chosen.
 * Contact and the footer stay free of the form while this is false.
 */
export const showVideoLetter = false;

/**
 * Speaker portrait. On, so the speaking page shows a placeholder instead of the site logo.
 * website/public, origin/main, git history, and https://rahatkhanna.me have no photograph.
 * The default file is a plain RK monogram drawn for this page, not /apple-touch-icon.png.
 * Set this to false to hide the portrait. Set headshotSrc.confirmed when a real photo is supplied.
 */
export const showHeadshot = true;

export const headshotSrc: Pending<string> = {
  default: "/headshot-placeholder.png",
  confirmed: "/headshot.jpg",
};

/** #13b Apple Music 100 Best Albums public URL. The line stays; the link stays off. */
export const bestAlbumsUrl: Pending<string | null> = {
  default: null,
};

/** #14 Training line. Off. */
export const showTrainedDevelopersLine = false;

/** #14 Training wording. Used only when showTrainedDevelopersLine is true. */
export const trainedDevelopersLine: Pending<string> = {
  default: "",
};

/** #14 Belief line. Off. */
export const showUnderClaimBelief = false;

/** #14 Belief wording. Used only when showUnderClaimBelief is true. */
export const underClaimBelief: Pending<string> = {
  default: "",
};

/** OK-a ADPList wording. No award name and no "Top". */
export const mentorLine: Pending<string> = {
  default: "Mentor on ADPList, helping engineers move into ML/AI roles.",
};

export const adpListProfileUrl = resolve(adpListUrl);
export const articles = resolve(freeCodeCampArticles).filter(
  (article) => showLiveCommentArticle || article.href !== liveCommentArticle.href,
);
export const book = resolve(packtBook);
export const packtArticleHref = resolve(packtArticleUrl);
export const openingLine = resolve(firstWebsitesLine);
export const fintechLabel = resolve(fintechName);
export const fintechSceneText = resolve(fintechScene);
export const aiLine = resolve(aiBuildLine);
export const frameFoundryText = resolve(frameFoundryLine);
export const familyLineText = resolve(familyLine);
export const bridgeStoryText = resolve(bridgeStory);
export const fieldNoteDateText = resolve(fieldNoteDate);
export const resolvedTalkTitles = resolve(talkTitles);
export const topicFiveAbstractText = resolve(topicFiveAbstract);
export const speakingFormatsText = resolve(speakingFormats);
export const readAloudText = resolve(readAloudIntro);
export const upcomingTalkText = resolve(upcomingTalk);
export const resolvedPastTalks = resolve(pastTalks);
export const headshot = resolve(headshotSrc);

/** A real portrait path. Unset while the speaking page shows the RK monogram. */
export const confirmedHeadshotSrc =
  headshotSrc.confirmed && headshotSrc.confirmed !== "/headshot-placeholder.png"
    ? headshotSrc.confirmed
    : null;
export const albumsHref = resolve(bestAlbumsUrl);
export const trainedDevelopersText = resolve(trainedDevelopersLine);
export const underClaimText = resolve(underClaimBelief);
export const mentorText = resolve(mentorLine);
