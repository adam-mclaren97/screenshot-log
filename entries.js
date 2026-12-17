/* ============================================================
   THE ONLY FILE YOU EDIT EACH WEEK.
   Add a new { ... } block to CAPTURES for every screenshot.
   ============================================================ */

var SITE = {
  name:        "The Whole Frame",
  sub:         "A media archive for a more attentive internet",
  tagline:     "Same feeds. Bigger questions.",
  blurb:       "Once a day, without scrolling to find something better, I photograph the first thing X puts in my feed — the whole screen, not just the post.",
  footerLeft:  "Documenting the feed",
  footerRight: "Still scrolling. Still a story.",
  formUrl:     "https://forms.gle/jKN2fTKTCrWELA1k8"
};
/* The five demands. Every capture gets exactly one.
   Change a label here and it changes everywhere on the site. */
var DEMANDS = [
  { key: "provoke",  label: "Provoke"  },
  { key: "alarm",    label: "Alarm", note: "Every capture in this group arrived as urgent. Read together, almost none of them required anything of me. Urgency here is a tone, not a call to act." },
  { key: "amuse",    label: "Amuse"    },
  { key: "distract", label: "Distract" },
  { key: "sell",     label: "Sell"     }
];
/* Optional. Gives a tag a proper name and a paragraph of its own.
   A tag with no entry here still works — it just shows as itself. */
var TAG_NOTES = {
  "the-second-item": {
    title: "The Second Item",
    ask:   "Open X right now. What is the item directly under the first post?",
    note:  "The item directly beneath the first post is an invitation to place " +
           "a bet. Kalshi, FanDuel, DraftKings, NYRA, Novig. The subject above " +
           "the slot changes every day — a murder trial, a trailcam, a tennis " +
           "loss, a Zelda joke. What sits below it is a category rather than a " +
           "company, and the offers climbed from a brand name to two thousand " +
           "dollars, and from sports predictions to leveraged trading with a " +
           "clock running. Then the category widened. Some days the slot held " +
           "nothing to bet on at all: a satellite dish, a football highlight, " +
           "a presidential simulator I actually clicked. One morning it held " +
           "nicotine pouches at a Cyber Monday discount, which is a different " +
           "product making the same offer. And on the hundredth day the slot " +
           "traded places with the thing above it. Kalshi was the first post, " +
           "not the second, and not as an advertisement — as a football " +
           "account I had chosen to follow. The company spent a semester " +
           "buying the space underneath whatever caught my eye, and ended up " +
           "owning the thing that catches it. One reader has answered so " +
           "far. My professor, John Drew, opened one of these captures and " +
           "the first thing he noticed was the advertisement: \"Trade gold " +
           "markets on Kalshi.\" Not the post it was sitting under. One " +
           "glance, and the slot won."
  },
  "always-live": {
    title: "Always Live",
    ask:   "Is there a live banner at the top of your feed as you read this? What is in it?",
    note:  "A live module docked above the feed. For three days it carried Al " +
           "Jazeera English. One day it was gone. Then an NFL scoreboard. Then " +
           "it became a row that reordered itself. Then a listening room with " +
           "forty-three people in it and a title I could not finish reading. I " +
           "wrote that the slot was the constant and the broadcast the " +
           "variable. The archive proved me half wrong. The slot goes missing " +
           "too, a dozen times now, sometimes for days together, and the feed " +
           "closes over the gap as though nothing had been there. When it " +
           "comes back it is a hockey pregame, a basketball tip-off, a college " +
           "football halftime, and every so often Al Jazeera English again, " +
           "now in a smaller wording. The only thing that has never changed is " +
           "that I have never once opened it."
  },
  "borrowed-frame": {
    title: "Secondhand",
    ask:   "Find a post in your feed that is someone else's material reposted. How many hands had it been through?",
    note:  "What reaches me is rarely anyone's own. A comment section " +
           "screenshotted into a post. A clip carrying another account's " +
           "watermark. A quote of a quote of a video someone else filmed. A " +
           "Spanish match shown by an Arabic broadcaster, clipped by a stranger, " +
           "reposted by a betting brand. By the time it arrives the material has " +
           "passed through two or three hands, and each one has added a line " +
           "telling me what it means."
  },
   "parody": {
    title: "The Label",
    ask:   "Does a parody or commentary labeled account appear in your feed today? Is the label still there when someone quotes it?",
    note:  "X marks some accounts as parody or commentary, in small grey type " +
           "beneath the name. The disclosure survives in the original and disappears in the " +
           "repost, which is the version that travels."
  }
};

/* ============================================================
   BEYOND THE FEED — the short guided path.
   Change the four ids in `steps` to change the sequence.
   The "Outside the frame" line under each capture is the first
   sentence of that capture's own record, so there is nothing
   to keep in step here. To override one, write it as
   { id: "048", outside: "..." } instead of just "048".
   ============================================================ */
var BEYOND = {
  title: "Beyond the Feed",

  cardText: "Four captures and an ending. A short path through the " +
            "collection that looks at what was around me, not only what " +
            "was on the screen.",

  intro: [
    "This archive records the first thing X put in my feed each day. " +
    "It also, without meaning to, records where I was standing when it " +
    "arrived.",
    "This is a short walk through four of those mornings and evenings. " +
    "Same captures, same annotations, read in a different order and with " +
    "the room around them left in."
  ],

  steps: ["032", "055", "087", "086"],

  closingId:   "009a",
  closingLine: "The feed kept going. I had somewhere else to be.",

  feedback: {
    label:  "Leave feedback",
    prompt: "What stayed with you, and did the ending feel right?"
  }
};

var CAPTURES = [

  {
    id:    "001",
    week:  1,
    date:  "2026-08-25",
    time:  "17:29",
    title: "Anger Looking for a Target",
    dek:   "A single scroll. A larger story.",
    image: "images/week-01-anger-looking-for-a-target.PNG",
    alt:   "An X post reading 'They fucked my generation over so hard bruh', quoting a statistic about 1990 income versus 2026 purchasing power, followed by replies assigning blame to different causes.",
    tags:  ["polarization", "framing", "attention"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,
    preview: "I captured the complaint first. The replies underneath turned it " +
             "into an argument about who to blame.",

        pins: [
      { x: 43.3, y: 22.6, label: "FOREGROUND", text: "Anger with no object named" },
      { x: 42.7, y: 41.2, label: "MEASUREMENT", text: "1.3M views, 102 replies - one reply per 12,000 views" },
      { x: 38.9, y: 74.2, label: "RESPONSE", text: "Each reply supplies a different culprit" }
    ],

    record: "At 11:18 a.m. I opened a post from 8/25 with 1.3M views. The quoted " +
            "statistic compares a $50K income in 1990 to $130K in 2026.",

    remark: "The original post names no cause. Within three replies the thread has " +
            "supplied three: generational passivity, bad timing, and immigration. " +
            "The feed does not resolve the disagreement; it stacks the answers and " +
            "keeps scrolling."
  },
     {
    id:    "002",
    week:  1,
    date:  "2026-08-26",
    time:  "12:37",
    title: "A Countdown and a Trial",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-002.PNG",
    alt:   "A Fox News US post reporting that Vanity Fair cut ties with journalist Brittany Romano over a viral video from the Lindsay Clancy murder trial, with a photo of Romano outside the courthouse.",
    tags:  ["media", "framing", "attention", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,
    preview: "A delivery countdown runs in the status bar above a story about " +
             "a murder trial.",

    pins: [
      { x: 44.8, y: 14.3, label: "SOURCE", text: "One outlet reporting on another's staffing" },
      { x: 76.4, y: 31.7, label: "FRAMING", text: "The subject is a facial expression" },
      { x: 66.1, y: 58.3, label: "EVIDENCE", text: "A still frame used to prove a state of mind" },
      { x: 49.5, y: 82.6, label: "ABSENCE", text: "The frame ends before the engagement does" }
    ],
    detail: {
      image: "images/capture-002-detail.png",
      caption: "The status bar, enlarged. A delivery countdown runs above the trial."
    },
    record: "At 4:52 p.m. on 8/26 I opened a Fox News US post from 12:37 with " +
            "63K views. A DoorDash delivery timer was counting down at the top " +
            "of the screen.",

    remark: "Three children are dead and a jury is deciding whether their mother knew what she was doing. What left the courtroom and reached my phone was four seconds of a reporter's face, and then a second story about the magazine that fired her for it. Each version is easier to have an opinion about than the one before it. That may be why each one travels further.",
  },
      {
    id:    "003",
    week:  1,
    date:  "2026-08-27",
    time:  "09:55",
    title: "Diagnosis Below the Fold",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-003.png",
    alt:   "An X post quoting criticism of male experts in a postpartum mental-health murder trial appears above several replies calling the exchange engagement bait.",
    tags:  ["clancy-trial", "postpartum-mental-health", "engagement-bait", "thread", "pre-rule"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I captured the accusation before noticing that the replies were diagnosing the post itself as bait. The screenshot preserves both the provocation and the warning I had not yet read.",

    pins: [
      { x: 75.1, y: 20.4, label: "FRAMING", text: "Correction escalates irony into criminal severity" },
      { x: 65.5, y: 33, label: "ABSENCE", text: "Expertise is invoked but never shown" },
      { x: 66.1, y: 40.5, label: "MEASUREMENT", text: "Likes outnumber replies by over a thousand to one" },
      { x: 43, y: 58.9, label: "RESPONSE", text: "Replies shift attention from trial to bait" }
    ],

    record: "At 12:15 p.m. I was in my room at home, scrolling through X. I do not follow any of the visible accounts. I opened this post deliberately because it matched my original focus on rage bait, so it was selected rather than served — one of the captures I took before settling on the first-item rule. I read only the post and the quoted post before taking the screenshot; I noticed the replies afterward.",

    remark: "It appears to be about gendered expertise in a postpartum mental-health murder trial. The interaction is actually organized around a claim's capacity to travel: one account compresses the issue into an accusation, another intensifies it, and the replies reclassify the exchange as bait. Because I captured it before reading those replies, the feed secured my attention through moral conflict before presenting doubts about provenance. My own selection is part of the record because, at this stage, I was actively looking for content that fit my existing idea of rage bait."
  },
     {
    id:    "004",
    week:  1,
    date:  "2026-08-28",
    time:  "09:16",
    title: "Morning Paper, Instant Verdict",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-004.png",
    alt:   "An X post angrily responds to a New York Post report about the Lindsay Clancy trial, accompanied by family photographs and a courtroom portrait.",
    tags:  ["clancy-trial", "motherhood", "tabloid-framing", "solo", "pre-rule"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "My morning paper offered a verdict before I had left bed. I stayed for the replies, not the article.",

    pins: [
      { x: 46.6, y: 20.7, label: "FRAMING", text: "Praise is removed from its legal context" },
      { x: 69.2, y: 36.3, label: "SOURCE", text: "Tabloid headline becomes the evidence" },
      { x: 50, y: 59.9, label: "EVIDENCE", text: "Family photos precede facts from the trial" },
      { x: 65, y: 81.5, label: "MEASUREMENT", text: "Likes outnumber replies by more than six hundred to one" }
    ],

    record: "At 9:16 a.m. I had just woken up and was in bed, mindlessly scrolling through X, which I sometimes call reading the morning paper. The post is from 8/27 at 14:18 with 335K views, 28K likes and 45 replies. I do not follow either account, and I captured it because it fit my earlier rule of collecting rage bait rather than because it came first. I stayed with it long enough to read many replies. I did not open the linked article, and the New York Post is a publication I already did not particularly like.",

    remark: "It appears to be about whether describing an accused woman as a good mother can coexist with the deaths of her children. It is actually organized around removing a defense lawyer's phrase from its courtroom function and presenting it as a new moral offense. The family photographs make the stakes intimate, while the quote-post format supplies a verdict before readers reach the article. I joined that structure by reading the replies without opening the source, and my existing dislike of the New York Post meant I did not arrive as a neutral reader. The article became optional while judgment continued."
  },
     {
    id:    "005",
    week:  1,
    date:  "2026-08-29",
    time:  "08:52",
    title: "A Verdict in a Glance",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-005.png",
    alt:   "An X quote post judges a woman shown in a courtroom video still and repeats another account's claims about her expression.",
    tags:  ["clancy-trial", "courtroom-image", "visual-judgment", "solo", "pre-rule"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I had gone looking for rage bait. This post asked me to treat a glance as evidence, and I stopped there.",

    pins: [
      { x: 94, y: 19.1, label: "EVIDENCE", text: "A small correction lends authority to a leap" },
      { x: 56.7, y: 33.2, label: "FRAMING", text: "An imagined moment replaces observed behavior" },
      { x: 56.2, y: 38.4, label: "ABSENCE", text: "No testimony appears alongside the verdict" },
      { x: 65.8, y: 44.1, label: "SOURCE", text: "Two accounts reinforce the same reading" }
    ],

    record: "At 8:52 a.m. I was in bed, having just woken up. I was scrolling X's For You feed looking for an example of rage bait; I do not follow either account. The quoted post is 13 hours old, and the outer post's engagement counts are below the bottom of the frame. I stayed with the post for a while and noticed its definitive language and the invitation to imagine a scene involving her children. I took the screenshot without reading the replies.",

    remark: "The post appears to concern a woman's expression in a courtroom image. In my feed, that expression becomes the basis for a judgment about her character, while the imagined scene involving her children supplies an emotional force the image cannot verify. I had been searching for rage bait, so my decision to save this particular post is part of the story the archive tells. Placed beside my other captures of the trial, it shows how the same case can repeatedly become a prompt for immediate judgment."
  },
     {
    id:    "006",
    week:  1,
    date:  "2026-08-30",
    time:  "08:53",
    title: "The Collapse Joke",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-006.png",
    alt:   "An X post imagines an absurd future after an AI bubble bursts, with a pink liked heart and several replies visible below.",
    tags:  ["ai-bubble", "economic-anxiety", "satire", "thread"],
    demand:   "amuse",
    obscured: true,
    cutOff:   false,

    preview: "The first time I let the top of my feed choose the capture, it gave me a joke about several anxieties at once. I liked it before saving it.",

    pins: [
      { x: 55.2, y: 12.7, label: "FRAMING", text: "A followed repost carries an unfollowed voice" },
      { x: 41.7, y: 31, label: "FOREGROUND", text: "Absurdity makes the collapse easy to laugh at" },
      { x: 66.6, y: 39.3, label: "EVIDENCE", text: "My like predates the rule I follow now" },
      { x: 77.7, y: 80.6, label: "RESPONSE", text: "The replies enter the frame unread" }
    ],
    record: "On August 30 at 8:53 a.m. I was in bed after waking up and scrolling X. This was my first capture under the rule of saving what appeared first in my feed. The post is from 8/27 at 22:09 with 1.4M views, 108K likes and 259 replies. An account I follow had reposted it; I do not follow the original poster. I read the post quickly, liked it, and took the screenshot without reading the replies.",

    remark: "On its surface, this is a joke about an imagined economic and technological collapse. For me, its effect was to make several worrying topics funny enough to take in at once. Unlike the earlier captures I selected for their anger, this one reached me through an account I follow when I let the feed choose. The visible like also records a limit of my method at that point: I had reacted before capturing, because I had not yet settled on my rule to screenshot first."
  },
     {
    id:    "007",
    week:  2,
    date:  "2026-08-31",
    time:  "11:31",
    title: "Who Decides the Point",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-007.png",
    alt:   "An X post comments on reactions to the Lindsay Clancy trial above a quoted news update containing a Fox News video still.",
    tags:  ["clancy-trial", "jury-deliberations", "framing", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "The first post in my feed brought me back to a case already in this collection. I read its argument without watching the report beneath it.",

    pins: [
      { x: 49.2, y: 17.9, label: "FRAMING", text: "An unnamed group becomes the opposing side" },
      { x: 60.9, y: 29.2, label: "ABSENCE", text: "The people being criticized never speak here" },
      { x: 68.7, y: 38.8, label: "SOURCE", text: "A court update becomes a prompt for an argument" },
      { x: 45.3, y: 57.1, label: "EVIDENCE", text: "The video remains unwatched at time of capture" },
      { x: 65.8, y: 77.6, label: "MEASUREMENT", text: "The most argued capture yet" }
    ],
    record: "On August 31 at 11:31 a.m. I was in my kitchen drinking coffee and waiting for my toast. This was the first post on my For You feed. The post is from 8/30 at 21:43 with 774K views, 33K likes and 428 replies. I do not follow either account. I read both posts before taking the screenshot but did not watch the video.",

    remark: "This appears to be about the Clancy trial and the jury's deliberations. The main post uses that update to set up an argument with people it describes but does not show speaking for themselves. I encountered the argument before hearing anything in the attached video. This is another Clancy-related capture, though its recurrence alone cannot tell me why X placed it first that morning."
  },
     {
    id:    "008",
    week:  2,
    date:  "2026-09-01",
    time:  "15:20",
    title: "Party Lines, Betting Lines",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-008.png",
    alt:   "An X For You feed shows a political image carousel comparing Democrats and Republicans above an NYRA Bets advertisement.",
    tags:  ["trump-support", "partisan-framing", "nyra", "the-second-item", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "The feed kept a simple rhythm during my break from drumming: choose a political side, then place a bet.",

    pins: [
      { x: 68.4, y: 19, label: "INTERRUPTION", text: "Live news coverage sits above the algorithm offering" },
      { x: 39.4, y: 29.5, label: "FOREGROUND", text: "A morning greeting delivers a partisan test" },
      { x: 76.4, y: 37.9, label: "FRAMING", text: "Politics becomes a two-column scorecard" },
      { x: 75.6, y: 55.3, label: "ABSENCE", text: "The scorecard offers no sources or qualifications" },
      { x: 44.8, y: 65.6, label: "MEASUREMENT", text: "Likes outnumber replies about fifty-five to one" },
      { x: 30.3, y: 80.6, label: "SURROUNDINGS", text: "The next choice comes with a deposit match" }
    ],

    record: "On September 1 at 3:20 p.m. I was taking a break from practicing drums when I refreshed my For You feed. This was the first post displayed. The post is four hours old with 401K views, 4.9K likes and 88 replies. I do not follow the account. I paused to examine the visible images and the advertisement beneath them. I had not liked or otherwise interacted with the post before taking the screenshot.",

    remark: "On the surface, this is an endorsement of Trump accompanied by a two-column account of American politics. To me, the comparison looked like a Fox News graphic assembled from every hot-button phrase at once; its attempt to explain everything was part of the absurdity. X then placed a horse-racing promotion immediately beneath it, making political identity and gambling feel like consecutive forms of choosing a side. I had stepped away from practicing drums, but the feed supplied its own rhythm: position, reaction, wager."
  },
     {
    id:    "009",
    week:  2,
    date:  "2026-09-02",
    time:  "14:01",
    title: "Anyway, Bet on Horses",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-009.png",
    alt:   "An X feed shows a caption criticizing Olivia Rodrigo's singing above a quoted performance video, with a partially visible NYRA Bets advertisement underneath.",
    tags:  ["olivia-rodrigo", "music", "nyra", "the-second-item", "solo"],
    demand:   "amuse",
    obscured: false,
    cutOff:   false,

    preview: "Apparently, not caring for her music still leaves room for caring about someone criticizing it. And X would once again like to know whether I fancy a bet.",

    pins: [
      { x: 71.2, y: 26.8, label: "FRAMING", text: "Someone else's verdict gets here before the music" },
      { x: 84.5, y: 47.8, label: "ABSENCE", text: "My existing taste enters the picture unseen" },
      { x: 60.9, y: 83.9, label: "SURROUNDINGS", text: "Different day, same invitation to gamble" }
    ],

    record: "On September 2 at 2:01 p.m. I was taking a break at work. This was the first post in my For You feed. The post is ten hours old with 1.2M views, 7K likes and 186 replies; the quoted Variety post is fourteen hours old. I had not liked or otherwise interacted with it before taking the screenshot. I am not certain whether I follow the posting account.",

    remark: "I don't particularly care for Olivia Rodrigo's music, but a post criticizing her singing still caught my attention during a work break. That made me wonder whether my lack of interest could itself become a reason to look: I might skip a performance and stop for someone mocking it. I don't know whether X made that calculation, but I noticed myself considering the invitation. Beneath it was the same NYRA Bets offer that appeared under the previous day's political comparison. New subject, same horse-racing proposal."
  },
     {
    kind:    "gap",
    id:      "009a",
    week:    2,
    date:    "2026-09-03",
    title:   "Otherwise Occupied",
    reason:  "No capture. Anniversary.",
    preview: "I spent the day with my girlfriend. For once, 'For You' didn't get a turn.",
    record:  "September 3 was my anniversary with my girlfriend. I got caught up in the day and did not open X. No screenshot was taken.",
    remark:  "Most entries show what appeared when I gave X my attention. This one marks a day when I never opened the app. I was not deliberately taking a digital break; I was busy with my anniversary. Leaving this space in the collection acknowledges that my attention also has somewhere else to be."
  },
     {
    id:    "010",
    week:  2,
    date:  "2026-09-04",
    time:  "14:17",
    title: "Misplaced Priority",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-010.png",
    alt:   "X's For You feed shows a Tennis Letter post about Aryna Sabalenka complaining about marijuana smoke at the U.S. Open, followed by a TMZ Clancy mistrial announcement with a partially visible courtroom photograph.",
    tags:  ["us-open", "clancy-trial", "adjacency", "solo"],
    demand:   "distract",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "X put tennis first. I noticed Clancy first and nearly scrolled past the screenshot I was supposed to take.",
        
    pins: [
      { x: 29.8, y: 31.4, label: "FRAMING", text: "First in my feed, second in my attention" },
      { x: 48.2, y: 64.4, label: "INTERRUPTION", text: "The story I keep seeing returns" },
      { x: 58.3, y: 71.6, label: "FOREGROUND", text: "This is where I actually start reading" }
    ],

    record: "On September 4 at 2:17 p.m. I opened X while eating in my kitchen at home. The Tennis Letter, an account I follow, supplied the first post in my feed; it is 52 minutes old with 151K views, 3.1K likes and 107 replies. Below it, two hours old, TMZ announced a mistrial in the Lindsay Clancy case. I noticed the Clancy announcement first and nearly scrolled toward it before remembering to take the screenshot.",

    remark: "After days of Clancy posts dominating my feed, the mistrial announcement was the update I actually wanted to see. X gave the first spot to a tennis interruption instead. I follow The Tennis Letter, but that does not mean everything it posts takes priority for me. My attention went straight to the trial update below, and I nearly forgot the capture because I wanted to keep reading. For You and what I wanted were briefly out of order."
  },
     {
    id:    "011",
    week:  2,
    date:  "2026-09-05",
    time:  "04:42",
    title: "Still Taking Bets",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-011.png",
    alt:   "An X feed screenshot with an Uber arrival indicator shows a sarcastic Clancy quote post above a courtroom photograph, followed by a partially visible DraftKings advertisement.",
    tags:  ["clancy-trial", "draftkings", "the-second-item", "bachelor-weekend", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I made it through a casino visit without gambling. While I waited for my Uber, X supplied another Clancy argument and one more opportunity to reconsider.",
        
    pins: [
      { x: 49.7, y: 3, label: "SURROUNDINGS", text: "My ride home shares a space with another argument" },
      { x: 74.4, y: 24.3, label: "FRAMING", text: "Yesterday I wanted today's news; today I get another jab" },
      { x: 44.3, y: 75.3, label: "EVIDENCE", text: "I had already liked it before I captured it" },
      { x: 76.7, y: 80.1, label: "INTERRUPTION", text: "I leave the casino; the pitch follows" }
    ],

    record: "On September 5 at 4:42 a.m. I was waiting for an Uber outside an Airbnb, returning to my hotel near the casino during my best friend's bachelor weekend. I had not yet slept. The post is ten hours old with 191K views, 18K likes and 55 replies, and it was already liked when I captured it. I follow neither TruthHurts nor Jay Gatling. I had not gambled at the casino and did not take up the DraftKings offer.",

    remark: "The previous day, I wanted the Clancy mistrial update ahead of tennis; now the case is back on top with another commentator adding disgust. Wanting to follow a story apparently comes with plenty of chances to rehearse a reaction. Beneath that, DraftKings offers to extend an evening in which I had already declined to gamble. Its placement does not tell me whether the ad had anything to do with my casino visit, but the coincidence gives this capture its punchline. I was waiting for a ride back to my hotel, and my feed still had suggestions for the night."
  },
     {
    id:    "012",
    week:  2,
    date:  "2026-09-06",
    time:  "17:54",
    title: "Someone Else's Feed",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-012.png",
    alt:   "X's For You feed shows Jason Burne praising a quoted trailcam video of an elk beside a stream at sunset, with a US Open tennis video partially visible below.",
    tags:  ["trailcam", "wildlife", "us-open", "solo", "pre-schedule"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "For a second, I thought I had opened someone else's feed. Then tennis appeared underneath, and I recognized the place.",

    pins: [
      { x: 32.4, y: 31.8, label: "FRAMING", text: "Even a quiet scene arrives with a superlative" },
      { x: 36.5, y: 47.7, label: "FOREGROUND", text: "This much calm feels like someone else's feed" },
      { x: 26.9, y: 61.3, label: "MEASUREMENT", text: "7k likes, 20 replies - nothing to argue about" },
      { x: 60.6, y: 69, label: "SURROUNDINGS", text: "Tennis tells me I am back home" }
    ],

    record: "On September 6 at 5:54 p.m. I opened X after returning home from my best friend's bachelor weekend and lying down in bed to relax. The post is three hours old with 376K views, 7K likes and 20 replies. Below it is a US Open post. I follow neither Jason Burne nor trailcam, but I do follow the US Open.",

    remark: "After a run of provocative content, a quiet wildlife scene felt like my feed had deliberately offered me a break. I cannot know whether that was the intention, but the change was strong enough to make this briefly feel like someone else's feed. The tennis post underneath brought me back to familiar territory. What stays with me is how unfamiliar calm had become: an animal beside a stream felt more out of place than another argument about the Clancy trial."
  },
     {
    id:    "013",
    week:  3,
    date:  "2026-09-07",
    time:  "13:35",
    title: "Break's Over",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-013.png",
    alt:   "X's For You feed shows Quetzal recommending a quoted trailcam video of a cougar beside a pool of water as relief from rage bait, with a pink liked heart and a Game of Thrones complaint below.",
    tags:  ["trailcam", "game-of-thrones", "relief", "solo", "pre-schedule"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "A second day of animals, this time explicitly recommended as a break from rage bait. Then Game of Thrones appears underneath. Apparently my break has terms and conditions.",

    pins: [
      { x: 56.7, y: 25.3, label: "FRAMING", text: "A user describes the pattern I am documenting" },
      { x: 21, y: 39.8, label: "SOURCE", text: "Same wildlife account, another person showing me in" },
      { x: 63.7, y: 63, label: "EVIDENCE", text: "I liked the break before I recorded it" },
      { x: 80.8, y: 63.1, label: "MEASUREMENT", text: "39k likes, 20 replies - the highest ratio in the archive" },
      { x: 52.3, y: 76.9, label: "INTERRUPTION", text: "My grudge is waiting directly below" }
    ],

    record: "On September 7 at 1:35 p.m. I was at home about to get ready for work when I opened X. The post is six hours old with 1M views, 39K likes and 20 replies; it quotes a trailcam post from the previous day. I recognized trailcam from the previous day's capture, this time quoted by a different account. I liked the post before capturing and left the like visible. I follow none of the accounts shown.",

    remark: "Yesterday's wildlife felt like someone else's feed; today the same account returns, and the person quoting it says outright that animal videos cleanse you between rage-bait and Nazi posts. Someone inside the feed is describing the pattern I am trying to document, and treating it as an ordinary feature of the place. I left my like visible because the break was welcome. Then the post underneath reminded me how much I dislike the ending of Game of Thrones. My feed gave me a breather and put an old grudge within thumb's reach."
  },
     ,{
    id:    "014",
    week:  3,
    date:  "2026-09-08",
    time:  "19:16",
    title: "Back to Our Program",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-014.png",
    alt:   "X's For You feed shows Collin Rugg commenting on a Clancy juror's account of jury disagreement above an interview clip, followed by a partially visible Kalshi cryptocurrency-market advertisement.",
    tags:  ["clancy-trial", "jurors", "kalshi", "the-second-item", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Two days of wildlife, then straight back to Clancy with a trading ad " +
             "underneath. I opened X to get my capture; I stayed to check whether " +
             "someone really said that.",

    pins: [
      { x: 55, y: 29, label: "FOREGROUND",   text: "My first reaction is that context is missing" },
      { x: 22, y: 36, label: "FRAMING",      text: "The caption picks a side before I listen" },
      { x: 56, y: 49, label: "EVIDENCE",     text: "I watch this after taking the screenshot" },
      { x: 39, y: 63, label: "MEASUREMENT",  text: "1.2M views, 30K likes, 2.7K replies. The heart is empty: I watched, I did not endorse" },
      { x: 44, y: 70, label: "SURROUNDINGS", text: "The animals leave; the money pitch returns" }
    ],

    record: "On September 8, 2026, at 7:16 p.m., I opened X in my bedroom after " +
            "dinner with my girlfriend to take my daily capture. I do not follow " +
            "Collin Rugg. I took the screenshot before watching the attached " +
            "interview clip, then watched it to check the quotation.",

    remark: "After two days of wildlife, my feed returned to Clancy with a caption I " +
            "thought must be taking someone out of context. Watching the attached " +
            "clip afterward, I heard the quoted words, although that alone did not " +
            "settle what the surrounding interview might add. My skepticism still " +
            "kept me watching: I did not have to accept the framing for the post to " +
            "hold my attention. Underneath, Kalshi supplied another invitation to " +
            "put money into play. Apparently the nature break was over, and the " +
            "sponsors were back."
  },
     ,{
    id:    "015",
    week:  3,
    date:  "2026-09-09",
    time:  "08:34",
    title: "Zelda Before Work",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-015.png",
    alt:   "X's For You feed shows a live Al Jazeera English banner above a post by TiredAndOnFire quoting Ag0at's tweet about Nintendo adding sprint to an Ocarina of Time remake, with gameplay footage in the quoted post, followed by a partially visible FanDuel Sports advertisement.",
    tags:  ["zelda", "breath-of-the-wild", "remake", "fanduel", "the-second-item", "morning-feed", "always-live"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I opened X right after waking up and landed on a Zelda debate with a " +
             "gambling ad waiting underneath. I came for the daily capture; I stayed " +
             "because the argument was so dramatic over something I find funny.",

    pins: [
      { x: 80, y: 20, label: "INTERRUPTION", text: "A live news channel has been sitting above all of this the whole time" },
      { x: 30, y: 28, label: "FOREGROUND",   text: "This is the part that makes me stop" },
      { x:  8, y: 32, label: "FRAMING",      text: "The wording turns a small change into a crisis" },
      { x:  8, y: 40, label: "EVIDENCE",     text: "The quoted post gives the argument something to hang on" },
      { x:  8, y: 66, label: "MEASUREMENT",  text: "988K views, 5.5K likes, 334 replies. The heart is empty" },
      { x: 70, y: 75, label: "SURROUNDINGS", text: "Before I can leave the joke, the feed offers me money" }
    ],
        
    record: "On September 9, 2026, at 8:34 a.m., I opened X in bed right after waking " +
            "up, before getting ready for work, to take my daily capture. I do not " +
            "follow either account in the main post. I read the post as it appeared in " +
            "my For You feed and took the screenshot there.",

    remark: "This one stands out from some of my other captures because it is not " +
            "trying to alarm me or pull me into political outrage. It works because I " +
            "already like Breath of the Wild, so the idea that its influence on Zelda " +
            "is some irreversible disaster feels funny to me rather than upsetting. At " +
            "the same time, the feed still follows the post with a familiar money " +
            "pitch. Even when the content shifts from controversy to fandom, the " +
            "commercial rhythm underneath it stays the same. The joke is about Zelda, " +
            "but the structure of the feed still pushes me from amusement toward " +
            "consumption. And above all of it, unopened, a live news channel had been " +
            "waiting since before I started reading. One frame held a live news channel, a joke " +
            "about Zelda, and a bet. Forget all that, though — apparently I should go " +
            "gamble."
  },
     ,{
    id:    "016",
    week:  3,
    date:  "2026-09-10",
    time:  "15:46",
    title: "Same Case, Different Villain",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-016.png",
    alt:   "An X feed shows a live Al Jazeera English banner above a post by Jayson Blair questioning a Clancy holdout juror's motives, quoting a post with an interview video, followed by a partially visible US Open tennis post.",
    tags:  ["clancy-trial", "jurors", "us-open", "always-live", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I finished playing drums and opened X to find the Clancy argument " +
             "waiting for me again. At least the next item wants me to watch tennis " +
             "instead of bet on it.",

    pins: [
      { x: 70, y: 20, label: "INTERRUPTION", text: "The same live channel, pinned here for the second day running" },
      { x: 78, y: 26, label: "SOURCE",       text: "Former New York Times reporter, resigned in 2003 over fabricated stories." },
      { x:  8, y: 30, label: "FRAMING",      text: "An earlier capture's hero becomes today's suspect" },
      { x:  8, y: 46, label: "EVIDENCE",     text: "The accusation arrives before the quote is finished" },
      { x:  8, y: 73, label: "MEASUREMENT",  text: "73K views, 424 replies, 226 likes — more argument than approval" },
      { x: 79, y: 78, label: "SURROUNDINGS", text: "I expect a betting pitch; tennis appears instead" }
    ],

    record: "On September 10, 2026, I opened X after finishing drum practice, while " +
            "still sitting behind my kit. This was the first post in my For You feed, " +
            "and I captured it at 3:46 p.m. I follow neither Jayson Blair nor the " +
            "quoted account, Ivanka Gog. I do follow the US Open.",

    remark: "Two days earlier, my feed presented the Clancy holdout juror as a " +
            "patriot; now it presents him as someone whose motives deserve suspicion. " +
            "Yesterday's Zelda post gave me a day away, but apparently this argument " +
            "still has a seat reserved for me. The position changes while the " +
            "invitation stays familiar: decide which person deserves my distrust. " +
            "The account making the accusation belongs to Jayson Blair, who resigned " +
            "from the New York Times in 2003 after fabricating stories. I did not " +
            "know that while I was scrolling, and the frame does not say it. My feed " +
            "asked me to judge one man's good faith without telling me anything about " +
            "the man asking. Above the whole thing, the same live channel is docked " +
            "for the second day running, still unopened. Below it, the US Open " +
            "occupies the space where I have started expecting a gambling ad. I am " +
            "now noticing the absence of a sales pitch, which says something about " +
            "how familiar those pitches have become."
  },
     ,{
    id:    "017",
    week:  3,
    date:  "2026-09-11",
    time:  "10:05",
    title: "Coffee, Then Complaints",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-017.png",
    alt:   "An X For You feed shows a live Al Jazeera English banner above Clete Torres reacting to a quoted post about a Clancy juror's comments on autopsy evidence, with a captioned interview video, followed by a partially visible gaming post.",
    tags:  ["clancy-trial", "jurors", "wolverine", "always-live", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I finished breakfast and found another Clancy reaction waiting for me. " +
             "Below it, the subject changed to Wolverine, but the invitation to " +
             "disapprove stayed familiar.",

    pins: [
      { x: 70, y: 20, label: "INTERRUPTION", text: "Third day running, same channel, same place" },
      { x: 50, y: 34, label: "FRAMING",      text: "Someone else's disbelief sets up my reading" },
      { x:  8, y: 44, label: "EVIDENCE",     text: "The crime's severity shapes how I receive this" },
      { x:  8, y: 50, label: "ABSENCE",      text: "This excerpt leaves my questions about context unanswered" },
      { x: 90, y: 68, label: "TECHNIQUE",    text: "Burned-in captions, highlighted word by word. Built to be watched with the sound off" },
      { x:  8, y: 76, label: "MEASUREMENT",  text: "283K views, 979 reposts, 16K likes, 55 replies. This one travelled rather than argued" },
      { x: 60, y: 83, label: "SURROUNDINGS", text: "Different stakes arrive in the same scrolling motion" }
    ],

    record: "On September 11, 2026, at 10:05 a.m., I was at the dining table " +
            "finishing coffee after breakfast. This was the first post I saw that " +
            "day. I follow none of the accounts shown. A partially visible gaming " +
            "post appeared beneath the Clancy post.",

    remark: "This appears to be another update about the Clancy jurors, but I " +
            "encountered it as another reaction to their words. The horrific nature " +
            "of the crime matters to how I understand the reported comment, and I " +
            "found it difficult to make sense of that response from this excerpt " +
            "alone. The surrounding commentary supplies disbelief more readily than " +
            "context. The clip itself is subtitled with the current word highlighted, " +
            "which is how a video is built when it expects to be watched silently, " +
            "in passing. Below it was a complaint about Wolverine, a game I have no " +
            "interest in playing. The subjects have very different stakes, yet my " +
            "next move through the feed was another opportunity to encounter " +
            "someone's dissatisfaction. For the second day in a row, the slot beneath " +
            "the first post held no wager. The pattern I have been tracking may be " +
            "narrower than I thought, or this week is simply different."
  },
     ,{
    id:    "018",
    week:  3,
    date:  "2026-09-12",
    time:  "10:39",
    title: "Heartbreak Has a Sponsor",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-018.png",
    alt:   "An X feed shows The Tennis Letter's post about Frances Tiafoe leaving the court after a loss, above a large DraftKings Sports advertisement featuring Matt Leinart, a bonus offer and fine-print gambling disclaimers.",
    tags:  ["tiafoe", "tennis", "draftkings", "the-second-item", "solo"],
    demand:   "sell",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "I had already watched the loss and joined the conversation. My feed " +
             "brought the disappointment back, with a much harder-to-miss invitation " +
             "to gamble underneath.",

    pins: [
      { x: 85, y: 14.5, label: "ABSENCE",      text: "Three days of a live news banner sat here. Today, nothing" },
      { x: 88, y: 21,   label: "FOREGROUND",   text: "My earlier attention finds its way back here" },
      { x:  8, y: 48,   label: "MEASUREMENT",  text: "509K views, 14K likes, 831 reposts, 113 replies" },
      { x: 80, y: 52,   label: "SURROUNDINGS", text: "The usual second item returns, labeled as an ad" },
      { x:  8, y: 71,   label: "FRAMING",      text: "The offer is set in the largest type anywhere on the screen" },
      { x:  8, y: 91,   label: "TECHNIQUE",    text: "The helpline number is printed at a fraction of the size of the offer" }
    ],

    record: "On September 12, 2026, at 10:39 a.m., I was sitting in my living room " +
            "on a Saturday off work, before attending my friend's wedding. The " +
            "Tiafoe post appeared first when I opened X. I had watched the match " +
            "live and interacted with posts about him after his loss. I follow The " +
            "Tennis Letter.",

    remark: "I like Tiafoe, so this reminder of his loss reached a disappointment I " +
            "already felt. Having watched the match and interacted with related " +
            "posts, I could recognize my own activity in what appeared first. What " +
            "stood out was how much space DraftKings occupied underneath. Yesterday " +
            "I wondered whether the pattern I had been tracking was narrower than I " +
            "thought; today the wager returned taking more of the frame than the post " +
            "I came for. The advertisement also carries its own warning: a gambling " +
            "helpline number sits in the fine print, in type a fraction the size of " +
            "the offer above it. I cannot tell whether these items were deliberately " +
            "paired, but together they move from my investment in a player to an " +
            "invitation to invest money in sports. The news banner that had sat at " +
            "the top of the last three captures was not there at all. My feed had " +
            "changed the emotion while keeping the sales pitch."
  },
     ,{
    id:    "019",
    week:  3,
    date:  "2026-09-13",
    time:  "16:54",
    title: "A Kitchen Time Machine",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-019.png",
    alt:   "An X feed shows a live Green Bay versus Minnesota scoreboard above solelynostalgia's quote post featuring the What's New, Scooby-Doo? theme, with a partially visible Kalshi sports advertisement below.",
    tags:  ["scooby-doo", "nostalgia", "kalshi", "the-second-item", "always-live", "solo"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I opened X because I owed the project a capture. A few seconds later, I " +
             "was five again, standing in a kitchen where we were supposed to be " +
             "making stew.",

    pins: [
      { x: 60, y: 20,   label: "INTERRUPTION", text: "The live slot is still here. Last week a news channel, today a football game" },
      { x: 80, y: 28,   label: "FRAMING",      text: "A stranger's reaction arrives before the song does" },
      { x:  8, y: 50,   label: "FOREGROUND",   text: "My kitchen briefly becomes a time machine" },
      { x:  8, y: 71.5, label: "MEASUREMENT",  text: "351K views, 16K likes, 1.9K reposts, and 5 replies. Nothing here to argue about" },
      { x: 65, y: 76,   label: "SURROUNDINGS", text: "The second item returns, two days running. It calls itself trading, not betting" }
    ],

    record: "On September 13, 2026, at 4:54 p.m., I was in the kitchen getting ready " +
            "to make stew with my girlfriend, on the Sunday after our friend's " +
            "wedding. I opened X to take my daily capture and listened to a song I " +
            "had not heard in years. My girlfriend also commented on how good it was. " +
            "I follow neither solelynostalgia nor the quoted account, culture, and I " +
            "do not follow Kalshi.",

    remark: "I had forgotten how good the \"What's New, Scooby-Doo?\" theme was until " +
            "it interrupted an ordinary afternoon of getting dinner ready. Suddenly I " +
            "felt five again, and my girlfriend joined in appreciating a song that " +
            "neither the screenshot nor its engagement totals can explain my " +
            "attachment to. This is something my original search for rage bait would " +
            "have passed over: a recommendation that made the room I was already in " +
            "more enjoyable. Sixteen thousand likes and five replies. The captures " +
            "that angered me collected arguments; this one collected agreement and " +
            "nothing left to say. Football sat above it, and Kalshi waited below, " +
            "keeping the familiar commercial invitation in place. Where a live news " +
            "channel had sat for three days, a live football game now sits. The slot " +
            "did not disappear; it changed what it was broadcasting. For once, " +
            "though, the second item can wait. I am still listening to the first."
  },
     ,{
    id:    "020",
    week:  4,
    date:  "2026-09-14",
    time:  "10:31",
    title: "One Laugh, Then Out",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-020.png",
    alt:   "An X feed shows an Al Jazeera live banner mid-redraw above a post about Ben Shelton containing a screenshot of a comment section mocking him, with a quoted remark about Alcaraz, and the edge of an unidentifiable next post below.",
    tags:  ["ben-shelton", "tennis", "mockery", "borrowed-frame", "always-live", "solo"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Yesterday my feed brought back a childhood favorite. Today it found a " +
             "player I am happy to laugh at. Both worked on me.",

    pins: [
      { x: 70, y: 20,   label: "INTERRUPTION", text: "The live slot returns, caught mid-redraw as I pressed the shutter" },
      { x: 45, y: 28,   label: "FRAMING",      text: "My existing opinion does some of the work" },
      { x: 90, y: 32,   label: "TECHNIQUE",    text: "A screenshot of a comment section, inside a post, inside my screenshot" },
      { x: 90, y: 45,   label: "FOREGROUND",   text: "I arrive already willing to laugh. Every line inverts a stock football phrase" },
      { x:  8, y: 90.5, label: "MEASUREMENT",  text: "26K views, 1.3K likes, 2 replies — while one comment inside the image has 27.6K" },
      { x: 30, y: 95.5, label: "ABSENCE",      text: "I expect gambling before I can identify anything" }
    ],

    record: "On September 14, 2026, at 10:31 a.m., I was finishing my coffee after " +
            "making breakfast. I opened X specifically to take my daily capture. I " +
            "read the post, laughed, took the screenshot, and left without scrolling " +
            "farther. I follow no account in the frame.",

    remark: "A joke at Ben Shelton's expense was an easy way to get a laugh out of me " +
            "because I already was not a huge fan. Like the previous day's " +
            "Scooby-Doo post, it met me with something I was ready to enjoy, though " +
            "this time that enjoyment came from mockery. What I did not notice while " +
            "laughing is that I was looking at a screenshot of a comment section, " +
            "posted inside someone else's post, inside my own screenshot. Three " +
            "frames deep, and only the outermost one is mine. The jokes themselves " +
            "are a template: each line inverts a stock football phrase, so the " +
            "humor comes from the format rather than from anything about Shelton. " +
            "One of those comments has 27,600 likes; the post that screenshotted " +
            "them has 1,300. The post got my attention for a moment, and then I " +
            "closed the app. Looking back, I am also ready to assume that the barely " +
            "visible next post is another gambling advertisement. I cannot establish " +
            "that from this screenshot; what it preserves is the point where a " +
            "pattern in my archive has become an expectation I bring to the feed."
  },
     ,{
    id:    "021",
    week:  4,
    date:  "2026-09-15",
    time:  "18:39",
    title: "Read Twice, Click Never",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-021.png",
    alt:   "An X feed shows a row of live broadcast banners above a CNN post reporting a change to an FBI hiring disqualification, with the headline printed into a large photograph of Kash Patel, and the top edge of a Starlink advertisement below.",
    tags:  ["kash-patel", "fbi-hiring", "cnn", "starlink", "always-live", "expectations", "solo"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I read the headline twice and the article zero times. Patel's face had " +
             "already set my expectations before I understood the reported decision.",

    pins: [
      { x: 58, y: 20,   label: "INTERRUPTION", text: "The live slot is now a row. Al Jazeera, and another sliding in behind it" },
      { x:  8, y: 30,   label: "FRAMING",      text: "I bring an expectation of absurdity to this" },
      { x: 80, y: 36.5, label: "ABSENCE",      text: "My unanswered questions stay behind a link I never opened" },
      { x:  8, y: 48,   label: "TECHNIQUE",    text: "The headline is printed into the image, so the post is complete without the article" },
      { x:  8, y: 70,   label: "FOREGROUND",   text: "A familiar face gives my attention a destination" },
      { x:  8, y: 90.5, label: "MEASUREMENT",  text: "901K views, 5.4K likes, 1.3K reposts, 458 replies" },
      { x: 72, y: 95.5, label: "SURROUNDINGS", text: "The slot below is an advertisement again, this time for satellite internet" }
    ],

    record: "On September 15, 2026, at 6:39 p.m., I was at my girlfriend's house, " +
            "hanging out after she returned from work. I read the headline twice but " +
            "did not open the article or investigate the reported decision further. " +
            "I do not follow CNN.",

    remark: "CNN's post presented an FBI hiring decision whose stated rationale I " +
            "could not connect to the policy change from the caption alone. Patel's " +
            "face was enough to make me stop, because I associate posts about him " +
            "with something absurd, and this fit that expectation. The headline is " +
            "also printed into the image itself, so the post carries its whole claim " +
            "without the article attached. I read it twice because it was there to be " +
            "read twice. I chose not to spend more of my evening investigating it, " +
            "which is one way I limit how much attention I give politics on X. That " +
            "choice also left my first impression largely untested. Below it, the " +
            "slot held an advertisement again, satellite internet rather than a " +
            "wager. Above it, the live banner had become a row, with a second " +
            "broadcast sliding in behind Al Jazeera. The post held me long enough to " +
            "react, while the explanation I might have needed remained in an article " +
            "I never opened."
  },
     ,{
    id:    "022",
    week:  4,
    date:  "2026-09-16",
    time:  "08:37",
    title: "The Argument Shrinks",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-022.png",
    alt:   "An X post pairs captioned images of Macklemore and Ed Sheeran above a quoted post containing a cropped article excerpt and a link, followed by engagement counts and part of an unrelated post.",
    tags:  ["ed-sheeran", "macklemore", "framing", "text-in-image", "solo"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "The controversy had already filled my feed. This version made the " +
             "argument smaller and easier to pass along, with roughly 850 likes for " +
             "every reply.",

    pins: [
      { x: 86, y: 18.5, label: "SOURCE",       text: "Unlike most sources in this archive, this one states its politics in its name" },
      { x:  8, y: 30,   label: "TECHNIQUE",    text: "The claim is printed into the picture. It cannot be quoted back or corrected" },
      { x:  8, y: 40,   label: "FRAMING",      text: "Two captions make a complicated dispute look settled" },
      { x:  8, y: 71,   label: "EVIDENCE",     text: "The supporting article is cropped on both sides. I cannot read it" },
      { x:  8, y: 80.5, label: "MEASUREMENT",  text: "310K views, 40K likes, 3.5K reposts, 47 replies. Roughly 850 likes per reply" },
      { x: 72, y: 85,   label: "SURROUNDINGS", text: "The slot below is not an advertisement today, just an unrelated post" }
    ],

    record: "On September 16, 2026, at 8:37 a.m., I was in bed with my coffee, " +
            "getting ready for a twelve-hour shift. I opened X only to take my daily " +
            "capture. Posts about this controversy had been appearing frequently in " +
            "my feed. I follow none of the accounts shown and did not recognize the " +
            "subject of the next post.",

    remark: "I was already familiar with this controversy from its repeated " +
            "appearances in my feed, so another post about it was unsurprising. What " +
            "stood out was how the meme assigned each person a simplified position, " +
            "giving me a ready-made argument before I examined the smaller excerpt " +
            "beneath it. Its captions are the creator's framing, which I cannot " +
            "treat as a transcript of what either person said. They are also printed " +
            "into the picture itself, which means they travel as an image rather " +
            "than as text anyone can quote back or correct. The article excerpt that " +
            "might have supplied context is cropped on both sides; I cannot read a " +
            "full sentence of it in the frame. I expected more discussion, but the " +
            "displayed likes and reposts far outnumbered replies. Those counts show " +
            "activity without explaining why people participated, and three and a " +
            "half thousand reposts against forty-seven replies describes something " +
            "passed along rather than argued over. The live banner that has opened " +
            "most of this week's captures was not there today. This capture makes me " +
            "notice how easily a controversy can keep circulating while the space " +
            "given to its context gets smaller."
  },
     ,{
    id:    "023",
    week:  4,
    date:  "2026-09-17",
    time:  "21:26",
    title: "Finally, My Side",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-023.png",
    alt:   "An X feed shows a live football banner with an Al Jazeera banner behind it, above a reposted Verstappen onboard clip captioned inside the video, a quoted complaint about the same moment, and a NYRA Bets advertisement below.",
    tags:  ["max-verstappen", "f1", "nyra-bets", "the-second-item", "text-in-image", "borrowed-frame", "solo", "always-live"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "My feed usually finds an F1 opinion I disagree with. On a week without " +
             "racing, it finally gave me something I could enjoy without arguing.",

    pins: [
      { x: 50, y: 20,   label: "INTERRUPTION", text: "The live row has reordered. Football first now, the news channel pushed to the edge" },
      { x: 70, y: 30,   label: "FRAMING",      text: "My favorite driver makes this an easy welcome" },
      { x:  8, y: 35,   label: "TECHNIQUE",    text: "The claim is printed into the clip, and the clip is someone else's" },
      { x:  8, y: 50,   label: "FOREGROUND",   text: "For once, being a fan requires no argument from me" },
      { x:  8, y: 68,   label: "EVIDENCE",     text: "The post I enjoyed is a rebuttal. The argument is in the frame; I am on the winning side of it" },
      { x:  8, y: 75.5, label: "MEASUREMENT",  text: "11K views, 199 likes, and the reply and repost counters are blank" },
      { x: 72, y: 80,   label: "SURROUNDINGS", text: "The slot returns to a wager. Seven of eleven now" }
    ],

    record: "On September 17, 2026, at 9:26 p.m., I was in bed at home. It was a week " +
            "without an F1 race, and I encountered a positive post about Max " +
            "Verstappen, my favorite driver. A live football banner and part of an " +
            "Al Jazeera banner appeared above it, with a NYRA Bets advertisement " +
            "below. I follow none of the accounts shown.",

    remark: "With no race that week, a positive Verstappen post gave me a little of " +
            "the F1 activity I was missing. I usually notice racing posts because " +
            "someone's opinion clashes with mine, so agreeing felt like a welcome " +
            "change. Looking at it again, the argument is still in the frame: the " +
            "post is a reply to the complaint quoted beneath it, and what I enjoyed " +
            "was being on the winning side of it rather than being spared it. The " +
            "clip is not the poster's either, and the line explaining what to look " +
            "for is printed into the video rather than written beside it. The " +
            "football banner above concerned teams I had no interest in, and the " +
            "news channel that led this row all last week had been pushed to its " +
            "edge. I cannot know whether the timing was deliberate, but the " +
            "recommendation felt well placed in my evening. The numbers are the " +
            "strangest part: eleven thousand views, one hundred and ninety-nine " +
            "likes, and both the reply and repost counters empty. It reached a lot " +
            "of people and nobody said anything or passed it on. Then NYRA Bets " +
            "offered a different kind of racing involvement; being pleased with the " +
            "first item still came with the usual second invitation."
  },
     ,{
    id:    "024",
    week:  4,
    date:  "2026-09-18",
    time:  "10:11",
    title: "The Seats Become Evidence",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-024.png",
    alt:   "An X quote-post comments on luxury seating above a caption attributing concertgoers' reactions to Macklemore saying Free Palestine, with a video still of spectators gesturing and a partial NFL post below.",
    tags:  ["macklemore", "palestine", "privilege", "borrowed-frame", "expectations", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I have spent years interacting with posts about Israel and Palestine. " +
             "This one reached that familiar interest through a concert clip where " +
             "even the seating became part of the argument.",

    pins: [
      { x: 89, y: 20.7, label: "FRAMING",      text: "The seating becomes an argument about privilege" },
      { x:  8, y: 29,   label: "EVIDENCE",     text: "The caption asserts a cause the footage alone cannot show" },
      { x: 88, y: 34.5, label: "SOURCE",       text: "Two accounts tell me what to see before the video plays" },
      { x:  8, y: 55,   label: "FOREGROUND",   text: "I have a stake in this argument, and the feed found it" },
      { x:  8, y: 78.5, label: "MEASUREMENT",  text: "3.8M views, 183K likes, 11K reposts, 226 replies. The largest reach in this archive" },
      { x: 55, y: 83,   label: "SURROUNDINGS", text: "Football arrives, and I expect a betting pitch that never comes" }
    ],

    record: "On September 18, 2026, at 10:11 a.m., I was at home in my recliner with " +
            "my coffee. The first post concerned audience reactions at a Macklemore " +
            "performance, with an NFL post partially visible below. I have interacted " +
            "with posts about Israel and Palestine for years. I follow none of the " +
            "accounts shown.",

    remark: "I recognized this as another appearance of the music controversy already " +
            "circulating through my feed, but the luxury-box comment widened the " +
            "argument. I read it as connecting the spectators' apparent privilege to " +
            "their political stance, although their seats cannot establish their " +
            "beliefs or make them representative of an entire conflict. The caption " +
            "above the clip does something similar: it names a cause for what the " +
            "people in the video are doing, and the footage on its own cannot show " +
            "that. By the time it reached me, somebody had filmed it, somebody had " +
            "told me what it meant, and somebody else had added what their seats " +
            "proved. My own history matters here too: I have spent years giving this " +
            "subject attention, so its return hardly feels random. Like the earlier " +
            "Sheeran meme, this post gives a complicated dispute a compact frame that " +
            "attracts far more likes than replies, without those counts telling me " +
            "why people responded. It is also the furthest-traveled thing in my " +
            "archive, by a wide margin. Below it, football resumes, and I catch " +
            "myself anticipating a gambling advertisement that has not actually " +
            "appeared."
  },
     ,{
    id:    "025",
    week:  4,
    date:  "2026-09-19",
    time:  "21:50",
    title: "One Familiar, One Stranger",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-025.png",
    alt:   "An X feed shows Philip Lewis relaying an AP sentence about Ed Sheeran's comments on Gaza, with Variety-watermarked concert footage, followed by a partially visible Entertainment Tonight post about Brittany Broski's fashion inspiration.",
    tags:  ["ed-sheeran", "palestine", "recommendations", "borrowed-frame", "expectations", "solo"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "The first post continued an argument I was already invested in. The " +
             "second seemed to assume I knew who Brittany Broski was.",

    pins: [
      { x: 78, y: 18.5, label: "SOURCE",      text: "An AP wire sentence relayed by someone else, over footage belonging to Variety" },
      { x: 91, y: 25,   label: "FRAMING",     text: "The headline sounds firmer than my reading of his response" },
      { x: 90, y: 35,   label: "EVIDENCE",    text: "The commentary reached me first. The thing being commented on arrived a week later" },
      { x: 90, y: 50,   label: "FOREGROUND",  text: "Hearing him directly still leaves me dissatisfied" },
      { x:  8, y: 79,   label: "MEASUREMENT", text: "1.2M views, 6.8K likes, 1.7K reposts, 600 replies. Eleven likes per reply, where the memes ran past eight hundred" },
      { x: 80, y: 83.5, label: "ABSENCE",     text: "I expect advertising, but no ad label appears" }
    ],

    record: "On September 19, 2026, at 9:50 p.m., I was at home relaxing in my " +
            "bedroom. A Philip Lewis post containing a video of Ed Sheeran appeared " +
            "above an Entertainment Tonight post about Brittany Broski. I watched the " +
            "Sheeran video. I follow none of the accounts shown.",

    remark: "After several captures of other people arguing about Sheeran, I finally " +
            "heard him address the issue himself, and I still felt he was sitting on " +
            "the fence. The caption presented a forceful statement, but watching the " +
            "response left me with the impression that he was trying to satisfy " +
            "everyone. The order is worth noting: my feed gave me a week of " +
            "commentary about what he said before it gave me him saying it. The post " +
            "itself belongs to nobody in the frame either. The sentence is an AP wire " +
            "lede, the footage carries a Variety watermark, and the account relaying " +
            "both adds nothing of its own. The numbers differ from the earlier posts " +
            "about this controversy as well. Six hundred replies against six thousand " +
            "eight hundred likes is roughly eleven likes per reply, where the meme " +
            "and the crowd clip both ran past eight hundred. People passed those " +
            "along; they argued with this one. Below it, the feed moved into celebrity " +
            "fashion coverage about someone I did not recognize, making its sense of " +
            "my interests suddenly feel much less precise. I initially called that " +
            "second post an advertisement, although there is no visible ad label: " +
            "repeated commercial placements have started shaping what I expect to " +
            "find there. Both posts involve entertainment figures, but my investment " +
            "in the first comes from the political issue, and that interest does not " +
            "automatically carry over to the second."
  },
     ,{
    id:    "026",
    week:  4,
    date:  "2026-09-20",
    time:  "11:30",
    title: "Two-Hour Atletico Fan",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-026.png",
    alt:   "An X feed shows an Al Jazeera live banner above a Kalshi FC post about a disputed challenge in Atletico Madrid versus Real Madrid, with broadcast replay and referee-review footage, above a partially visible FanDuel advertisement.",
    tags:  ["madrid-derby", "football", "kalshi", "fanduel", "the-second-item", "always-live", "borrowed-frame", "solo"],
    demand:   "sell",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "I was a Barcelona supporter spending two hours rooting for Atletico. " +
             "FanDuel offered to make that temporary allegiance a financial " +
             "commitment.",

    pins: [
      { x: 48, y: 6,    label: "RECORD",       text: "The phone documenting my feed is also powering the work on this project" },
      { x: 76, y: 20,   label: "INTERRUPTION", text: "Al Jazeera leads the row again, now counting 267 live broadcasts" },
      { x: 86, y: 25.7, label: "SOURCE",       text: "A prediction market delivering football content, with no ad label. I chose to follow it" },
      { x: 60, y: 30,   label: "FRAMING",      text: "The verdict is decided for me before the replay starts" },
      { x:  8, y: 40,   label: "EVIDENCE",     text: "The radio incident finally becomes something I can examine" },
      { x:  8, y: 50,   label: "TECHNIQUE",    text: "A Spanish match, an Arabic broadcast, a clipper's watermark, a betting brand — and an advertisement inside the footage" },
      { x:  8, y: 57.5, label: "MEASUREMENT",  text: "27K views, 185 likes, 23 replies, 22 reposts" },
      { x: 82, y: 61.5, label: "SURROUNDINGS", text: "The second betting company in the frame, and the only one labeled as an advertisement" }
    ],

    record: "On September 20, 2026, at 11:30 a.m., I was in the passenger seat while " +
            "my brother drove us to New Jersey for a lacrosse game. I was listening " +
            "to Atletico Madrid versus Real Madrid on the radio and using my personal " +
            "hotspot for work on this project. I recognized the incident from the " +
            "commentary and took the screenshot midway through my first viewing of " +
            "the clip. I follow Kalshi FC but not FanDuel Sports.",

    remark: "As a Barcelona supporter I do not usually root for Atletico, but my " +
            "dislike of Real Madrid made the arrangement easy for two hours. This " +
            "clip gave me something the radio could not: a chance to examine the " +
            "challenge myself, although I arrived with a clear preference about which " +
            "team should benefit. Unlike recommendations from strangers, this one " +
            "came from an account I already follow, placing my own choices inside the " +
            "pattern I am documenting. The more I look at the frame, the less of it " +
            "is not for sale. Kalshi supplied the football discussion and carries no " +
            "ad label. FanDuel appeared directly underneath, labeled. And an " +
            "advertisement for a sports channel runs across the top of the broadcast " +
            "footage itself. Three invitations, one of them disclosed. The clip " +
            "belongs to nobody here either: a Spanish match, shown by an " +
            "Arabic-language broadcaster, clipped by an account asking me to follow " +
            "it, reposted by a prediction market. My later thought that I should have " +
            "put money on Atletico shows how easily I could imagine turning a " +
            "sporting preference into a wager; it does not establish that the ad " +
            "caused that thought."
  },
     ,{
    id:    "027",
    week:  5,
    date:  "2026-09-21",
    time:  "08:31",
    title: "Still Enjoying Sunday",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-027.png",
    alt:   "An X feed displays a Seattle Seahawks victory graphic featuring celebrating players and defensive statistics, beneath an Al Jazeera live banner and above a partially visible Kalshi promotion offering credit with a code.",
    tags:  ["seahawks", "nfl", "kalshi", "the-second-item", "fandom", "always-live", "solo"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "Yesterday I borrowed Atletico for two hours. This is my team, and I am " +
             "happy to let Sunday's win follow me into Monday.",

    pins: [
      { x: 65, y: 20,   label: "INTERRUPTION", text: "The live slot is back to one, and back to Al Jazeera" },
      { x: 88, y: 25.7, label: "SOURCE",       text: "This is a relationship I choose to maintain" },
      { x:  8, y: 32,   label: "TECHNIQUE",    text: "The club publishes its own highlight graphic. What I follow is also a marketing channel" },
      { x:  8, y: 42,   label: "FRAMING",      text: "These numbers give my team pride something concrete" },
      { x:  8, y: 60,   label: "FOREGROUND",   text: "Yesterday's win still improves my Monday morning" },
      { x:  8, y: 84,   label: "MEASUREMENT",  text: "50K views, 3K likes, 260 reposts, 16 replies" },
      { x: 55, y: 88.5, label: "ABSENCE",      text: "If this carries an Ad label, the compose button is sitting on top of it" },
      { x:  8, y: 93,   label: "SURROUNDINGS", text: "I celebrate yesterday while Kalshi sells me tonight, with a code" }
    ],

    record: "On September 21, 2026, at 8:31 a.m., I was in bed looking at X after a " +
            "Seahawks win the previous day. I am a longtime Seahawks fan and follow " +
            "the team's account. Their post appeared beneath an Al Jazeera live " +
            "banner and above a partially visible Kalshi promotion for Monday Night " +
            "Football.",

    remark: "This was an easy recommendation to welcome: my team had won, and I was " +
            "still enjoying it. Unlike the previous capture's temporary Atletico " +
            "allegiance, my attachment to the Seahawks needed no explanation beyond " +
            "being a fan. What the team sent me is a produced graphic, with its own " +
            "statistics and its own branded nickname for the defense, so the account " +
            "I follow out of loyalty is also a marketing channel. The Kalshi " +
            "promotion underneath shifted from yesterday's result to tonight's " +
            "opportunity to put money down, and it has moved on from naming itself " +
            "to offering fifty-five dollars with a code. I cannot see whether it " +
            "carries an Ad label, because the compose button sits exactly where that " +
            "label appears in my earlier captures of the same account. Neither " +
            "appearance surprised me, which is itself a change worth recording: the " +
            "betting invitation has become almost as predictable as the sports " +
            "content I actively follow. The first post worked perfectly well on its " +
            "own; enjoying a win already gave me a reason to look."
  },
     ,{
    id:    "028",
    week:  5,
    date:  "2026-09-22",
    time:  "19:52",
    title: "Funny Until Further Notice",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-028.png",
    alt:   "An X feed shows a post pairing a photograph of Trump standing behind Mamdani with a still from a horror film, beneath a live-news banner drawing over itself, and above a Google Pixel advertisement.",
    tags:  ["trump-mamdani", "political-humor", "advertising", "always-live", "solo"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I can appreciate the joke without feeling better about the situation. " +
             "Below it, the sales pitch survives a change of product: today, a phone " +
             "instead of a bet.",

    pins: [
      { x: 66, y: 20, label: "INTERRUPTION", text: "Caught mid-redraw again, two banners drawing over each other" },
      { x: 65, y: 28, label: "FOREGROUND",   text: "I find this funny and still feel uneasy" },
      { x:  8, y: 35, label: "FRAMING",      text: "The comparison casts politics as a horror scene" },
      { x:  8, y: 45, label: "ABSENCE",      text: "No words here to argue with. The claim is made entirely by placing two pictures side by side" },
      { x:  8, y: 51, label: "MEASUREMENT",  text: "749K views, 122K likes, 10K reposts, 39 replies. Over three thousand likes for every reply" },
      { x: 60, y: 60, label: "SURROUNDINGS", text: "Different product, same slot — and this one calls itself a statement, not a distraction" }
    ],

    record: "On September 22, 2026, at 7:52 p.m., I captured this at home after " +
            "dinner while hanging out with my girlfriend. I do not follow any of the " +
            "accounts shown.",

    remark: "Trump and Mamdani have provided some funny photographs together, and " +
            "this comparison makes use of that. I can see the humor, but what is " +
            "happening in the country and the world makes it harder to enjoy without " +
            "reservation. The post gives me a way to laugh at something I am also " +
            "uneasy about. It does that without writing anything down. Unlike the " +
            "meme I captured a fortnight ago, there are no captions here at all; the " +
            "argument is made entirely by putting two pictures next to each other, " +
            "which leaves nothing to quote back or dispute. The numbers behave " +
            "accordingly. A hundred and twenty-two thousand likes against " +
            "thirty-nine replies is over three thousand to one, and ten thousand " +
            "people passed it on. My other political captures collected hundreds of " +
            "replies; this one collected almost none. A political joke travels like " +
            "a joke, not like politics. Meanwhile, Google occupies the space where I " +
            "have become accustomed to seeing gambling advertisements, and sells a " +
            "phone as a statement rather than a distraction. That adds a useful " +
            "distinction to my running thread: the invitation to buy keeps appearing " +
            "even when the invitation to gamble does not."
  },
     ,{
    id:    "029",
    week:  5,
    date:  "2026-09-23",
    time:  "08:10",
    title: "Count Me Out",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-029.png",
    alt:   "An X feed shows sarcastic commentary quoting a Variety announcement of a Vice TV documentary series about the public's response to athletes, with a studio portrait of Jake Paul, beneath an Al Jazeera live banner and above a partially visible post about Rockstar Games.",
    tags:  ["everybody-hates", "celebrity", "gta6", "always-live", "thread"],
    demand:   "provoke",
    obscured: false,
    cutOff:   false,

    preview: "Apparently, disliking someone is a reason to watch a whole show about " +
             "them. I am happy to leave it at disliking them.",

    pins: [
      { x: 77, y: 20,   label: "INTERRUPTION", text: "The live counter reads 8.4K today. It has also read 6, 8, 188 and 267" },
      { x: 70, y: 34.4, label: "FRAMING",      text: "The joke groups unlike grievances together" },
      { x:  8, y: 42,   label: "ABSENCE",      text: "The post names no one. The only face shown belongs to one man, and the list sits above him" },
      { x:  8, y: 50,   label: "TECHNIQUE",    text: "A network has commissioned a series about the public's reaction to athletes. The reaction is the product" },
      { x:  8, y: 62,   label: "FOREGROUND",   text: "One familiar face is enough for me" },
      { x:  8, y: 74.5, label: "MEASUREMENT",  text: "870K views, 16K likes, 617 reposts, 30 replies" },
      { x: 80, y: 79,   label: "SURROUNDINGS", text: "My feed offers another kind of entertainment" }
    ],

    record: "On September 23, 2026, at 8:10 a.m., I took this screenshot at home " +
            "while drinking my morning coffee. I did not read through who would " +
            "appear in the series before capturing it, and I did not check any of " +
            "the claims made in the commentary above it.",

    remark: "A documentary about disliked athletes seems to assume that having an " +
            "opinion about someone means wanting to spend more time with them. The " +
            "announcement itself is worth pausing on: a network has commissioned a " +
            "series in which the public's reaction is the subject rather than " +
            "anything the athletes did. That is close to what this collection has " +
            "been documenting, except here it has been sold as entertainment. Seeing " +
            "one of the Paul brothers had the opposite effect on me; I already knew I " +
            "was not particularly interested. The commentary above reinforced that " +
            "impression, although it names nobody, I did not investigate its claims, " +
            "and the only person pictured is the one the announcement happens to " +
            "illustrate. The counts are worth noting too. Sixteen thousand likes " +
            "against thirty replies is the shape my funny captures make, not my " +
            "angry ones. I was being invited to be indignant and declined; most " +
            "people seem to have treated it as a joke. This belongs in the collection " +
            "because inflammatory material does not always produce an intense " +
            "response from me. Sometimes it just gets dismissed. The post underneath " +
            "offered something more amusing, and I expect that subject to keep " +
            "returning as its release approaches."
  },
     ,{
    id:    "030",
    week:  5,
    date:  "2026-09-24",
    time:  "18:06",
    title: "Are You Serious?",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-030.png",
    alt:   "An X post shows a footballer aiming a corner flag like a weapon during a celebration, captioned with a reference to a booking, beneath an Al Jazeera live banner and above a Kalshi advertisement offering up to two thousand dollars with a sign-up code.",
    tags:  ["football", "israel-palestine", "kalshi", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "provoke",
    obscured: false,
    cutOff:   false,

    preview: "My disbelief was directed at the celebration. That does not mean I " +
             "thought the referee was making a geopolitical statement.",

    pins: [
      { x: 60, y: 20,   label: "INTERRUPTION", text: "The live row carries a second item now, two faces instead of a broadcast" },
      { x: 86, y: 25.7, label: "SOURCE",       text: "French broadcast footage, clipped by one account, posted by another" },
      { x:  8, y: 29,   label: "FRAMING",      text: "Nationality is the first word, and it frames everything after it" },
      { x:  8, y: 36,   label: "ABSENCE",      text: "The caption trails off before giving the referee's reason" },
      { x:  8, y: 43,   label: "FOREGROUND",   text: "My disbelief starts with the celebration itself" },
      { x:  8, y: 54.5, label: "MEASUREMENT",  text: "124K views, 979 likes, 130 reposts. The reply counter is redrawing and unreadable" },
      { x: 65, y: 59,   label: "SURROUNDINGS", text: "The same advertiser, the same slot" },
      { x: 78, y: 72,   label: "EVIDENCE",     text: "Trade on sports, then $55 with a code, now up to $2,000. The same account, sixteen days apart" }
    ],

    record: "On September 24, 2026, at 6:06 p.m., I captured this while hanging out " +
            "at my girlfriend's house. A football clip appeared above a Kalshi " +
            "advertisement.",

    remark: "My first reaction to the celebration was, are you serious? Given the " +
            "Israel-Palestine conflict, pretending to fire a weapon felt incredibly " +
            "tone deaf to me. But my understanding was that the second yellow " +
            "concerned removing the corner flag, which made the discussion I " +
            "encountered about the booking feel tangled up with a different " +
            "argument. I can object to the celebration while still wanting people to " +
            "distinguish their political interpretation from the referee's reason for " +
            "penalizing it. The caption does not help with that. It begins with " +
            "nationality, mentions the booking second, and trails off before saying " +
            "why the card was shown, which leaves the connection for me to make " +
            "rather than making it. Below that, Kalshi offers an incentive to trade " +
            "on sports. It is the same account I first captured offering nothing but " +
            "its own name: trade on crypto, then trade on sports, then fifty-five " +
            "dollars with a code, now up to two thousand. Sixteen days, one slot, and " +
            "the number keeps going up. Apparently having an emotional investment in " +
            "football still leaves room for a financial one."
  },
     ,{
    id:    "031",
    week:  5,
    date:  "2026-09-25",
    time:  "08:32",
    title: "Picking Up Where We Left",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-031.png",
    alt:   "An X feed shows a quote post disputing a description of a footballer's corner-flag celebration, quoting a caption that gives the referee's reason, with the same broadcast clip captured the previous day, followed by a partially visible Kalshi FC post mocking Vinicius.",
    tags:  ["football", "israel-palestine", "kalshi-fc", "always-live", "borrowed-frame", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I spent last night engaging with this argument, and it was waiting for " +
             "me after breakfast. My capture rule changes what I select, but it does " +
             "not erase what I do between captures.",

    pins: [
      { x: 89, y: 30,   label: "FOREGROUND",  text: "The rebuttal keeps the argument centered on intent" },
      { x:  8, y: 38,   label: "FRAMING",     text: "Today the caption supplies the reason yesterday's left out, and ends in emoji that restate it" },
      { x:  8, y: 47,   label: "EVIDENCE",    text: "The same footage as yesterday, under a different person's name" },
      { x:  8, y: 58,   label: "ABSENCE",     text: "Neither caption mentions removing the corner flag" },
      { x:  8, y: 67.7, label: "MEASUREMENT", text: "270K views, 7.2K likes, 140 reposts, 107 replies. Yesterday's version of the same clip reached half as many" },
      { x: 79, y: 72,   label: "SOURCE",      text: "This time I follow the account underneath, and it is selling nothing" }
    ],

    record: "On September 25, 2026, at 8:32 a.m., I captured this at home after " +
            "breakfast while relaxing before my day off. I had engaged extensively " +
            "with discussion of the same celebration the previous evening. Of the " +
            "accounts shown, I follow only Kalshi FC.",

    remark: "The celebration returned the next morning with an argument about what " +
            "the player was pretending to do. To me, that reframing encouraged " +
            "another round of disagreement while leaving out what I understood to be " +
            "the separate issue of removing the corner flag. What interests me more " +
            "is the difference between the two days. Yesterday's caption stopped " +
            "before saying why the card was shown; this one says the referee thought " +
            "he was mimicking a gun, and then repeats that claim in emoji. The " +
            "footage is the same both times, down to the broadcaster's watermark, " +
            "but yesterday it carried one person's name across the bottom and today " +
            "it carries another's. The fuller version also traveled further: two " +
            "hundred and seventy thousand views against yesterday's hundred and " +
            "twenty-four. Having spent time engaging with the discussion the night " +
            "before, I was not surprised to encounter it again, although that alone " +
            "cannot establish why X selected it. Below it, Kalshi FC made fun of one " +
            "of my least favorite players, giving me an easy change of mood. In the " +
            "previous capture Kalshi appeared with a direct financial offer; here an " +
            "account I choose to follow earns my attention through a football joke."
  },
     ,{
    id:    "032",
    week:  5,
    date:  "2026-09-26",
    time:  "20:03",
    title: "Club Before Country",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-032.png",
    alt:   "An X feed shows a parody account's translated post praising Barcelona's contribution to Spain above a player-rating lineup graphic, with an active phone timer at the top and a partially visible Novig betting advertisement below.",
    tags:  ["barcelona", "international-football", "novig", "the-second-item", "always-live", "borrowed-frame", "thread", "parody"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I dislike international breaks, but I will gladly make time for " +
             "Barcelona praise. Novig will have to compete with that and the pasta.",

    pins: [
      { x: 48, y: 6,    label: "RECORD",       text: "The timer is for the pasta. X has my attention, but it has to share" },
      { x: 75, y: 30,   label: "SOURCE",       text: "The app tells me this is a parody account and that these are not the original words" },
      { x:  8, y: 36,   label: "FRAMING",      text: "Club loyalty decides how I read this performance" },
      { x:  8, y: 50,   label: "EVIDENCE",     text: "Someone else's ratings, screenshotted in as proof" },
      { x:  8, y: 60,   label: "FOREGROUND",   text: "International duty still gives me something to celebrate" },
      { x:  8, y: 77.5, label: "MEASUREMENT",  text: "59K views, 2.8K likes, 84 reposts, 26 replies" },
      { x: 62, y: 82,   label: "SURROUNDINGS", text: "A fifth betting company, new to me, offering $25 in credits to start" }
    ],

    record: "On September 26, 2026, at 8:03 p.m., I took this screenshot while " +
            "cooking pasta with my girlfriend. The active timer at the top of the " +
            "screen was for the pasta. I do not follow any of the accounts shown.",

    remark: "I can dislike international breaks and still enjoy seeing Barcelona's " +
            "players perform well for Spain. This post gives me exactly that " +
            "opening, turning a national-team performance into something I can " +
            "appreciate through my club loyalty. Two things in the frame should have " +
            "slowed me down and did not. X labels the account as a parody, and " +
            "labels the caption as translated from Spanish, so the name is not a " +
            "person and the words are not the ones that were written. I read both " +
            "lines and went to the joke anyway. The evidence underneath is also " +
            "somebody else's: a ratings card from another service, screenshotted in " +
            "to support the claim. Novig appears below with a familiar invitation " +
            "from a company I had never heard of, which makes five now, and my " +
            "enthusiasm for football still does not translate into wanting to bet on " +
            "it. The pasta timer adds something neither post accounts for: I am also " +
            "making dinner with my girlfriend. X has some of my attention here, but " +
            "it has to share."
  },
     ,{
    id:    "033",
    week:  5,
    date:  "2026-09-27",
    time:  "09:41",
    title: "Hard to Cheer",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-033.png",
    alt:   "An X post criticizes a celebration beside a video still of USC football players near an end zone, beneath an Al Jazeera live banner and above an A24 documentary advertisement.",
    tags:  ["usc-football", "player-safety", "celebrations", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Last night I kept engaging because this bothered me. This morning the " +
             "same subject was waiting, much like the earlier argument over the " +
             "corner-flag celebration.",

    pins: [
      { x: 89, y: 30,   label: "FRAMING",      text: "Agreement keeps me engaged with an upsetting subject" },
      { x:  8, y: 38,   label: "FOREGROUND",   text: "My enjoyment stops at celebrating another player's injury" },
      { x:  8, y: 48,   label: "ABSENCE",      text: "The person I am worried about is outside this frame" },
      { x:  8, y: 57,   label: "MEASUREMENT",  text: "1.7M views, 7.5K likes, 959 reposts, 317 replies. Twenty-four likes per reply, where last week's political joke ran past three thousand" },
      { x: 55, y: 61.5, label: "SURROUNDINGS", text: "Not a wager this time, but still a sale — a film called You Can See Everything, under a complaint about what this frame leaves out" }
    ],

    record: "On September 27, 2026, at 9:41 a.m., I captured this while hanging out " +
            "in bed at home. I had interacted extensively with posts about the hit " +
            "the previous night. I do not follow any of the accounts shown.",

    remark: "I like football, but moments like this make me uncomfortable with what " +
            "I am watching for entertainment. The celebration after the hit bothered " +
            "me because I was thinking about what an injury could mean for the other " +
            "player long after the game ended. He is not in the video. The complaint " +
            "is about how people behaved toward someone the frame does not show, " +
            "which is most of why the clip is hard to watch. Unlike posts that draw " +
            "me in through disagreement, this one echoes my concern and still brings " +
            "me back into an upsetting discussion. The replies bear that out: three " +
            "hundred and seventeen of them against seven and a half thousand likes, " +
            "where the political joke I captured five days ago collected thirty-nine " +
            "replies against a hundred and twenty-two thousand. People argue with " +
            "this kind of post and pass the other kind along. I had already given the " +
            "subject plenty of attention the night before, so its return felt " +
            "familiar after the corner-flag controversy, even though I cannot " +
            "establish why X selected it. The slot underneath sold me a film rather " +
            "than a bet. Sports keeps dominating these captures, but the shift from " +
            "enjoying Barcelona's performance to worrying about a player's future " +
            "shows how little the topic alone says about the experience."
  },
     ,{
    id:    "034",
    week:  6,
    date:  "2026-09-28",
    time:  "10:01",
    title: "Right Sport, Wrong Team",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-034.png",
    alt:   "An X feed shows a post quoting song lyrics in capitals with rows of crying emojis above a large Fanatics advertisement featuring Detroit Lions clothing from an NFL and lululemon collection, with both posts' engagement counts visible.",
    tags:  ["clairo", "fanatics", "nfl", "advertising", "thread"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "The second item was the first thing I noticed. Fanatics got my interest " +
             "in football right and my team wrong.",

    pins: [
      { x: 76, y: 18.5, label: "ABSENCE",      text: "Someone else's lyrics, with nobody credited" },
      { x: 68, y: 39,   label: "SURROUNDINGS", text: "A different product occupies the familiar sales slot" },
      { x:  8, y: 43.4, label: "FRAMING",      text: "Your team, your style — addressed to a fan of a different team" },
      { x:  8, y: 55,   label: "FOREGROUND",   text: "Second in order, first to catch my eye" },
      { x:  8, y: 70,   label: "TECHNIQUE",    text: "An NFL and lululemon collection, sold by Fanatics, officially licensed. Four brands in one tile" },
      { x:  8, y: 89,   label: "MEASUREMENT",  text: "The ad: 4.3M views, 75 likes. The post above it: 588K views, 60K likes. Seven times the reach, and almost nobody reacted" }
    ],

    record: "On September 28, 2026, at 10:01 a.m., I captured this at home in my " +
            "kitchen after eating breakfast. I do not follow any of the accounts " +
            "shown. I stayed only briefly, took the screenshot, and left the app.",

    remark: "Song lyrics were a change from the sports posts that had been " +
            "dominating my feed, but the Fanatics advertisement was where my eyes " +
            "went first. The first post still determines what I capture, while the " +
            "size and placement of what follows can determine what I actually " +
            "notice. As a Seahawks fan, being offered Lions gear made the " +
            "advertisement feel broadly relevant and personally off. That mismatch " +
            "makes me question how closely the advertising matches the interests " +
            "reflected elsewhere in my feed, although this screenshot cannot explain " +
            "how the ad was selected. The two sets of counters are the most " +
            "interesting thing here. The advertisement reports four point three " +
            "million views and seventy-five likes. The post above it reports five " +
            "hundred and eighty-eight thousand views and sixty thousand likes. The " +
            "paid item reached seven times as many people and produced almost no " +
            "response at all. It got my attention without giving me much reason to " +
            "stay, let alone shop, and apparently that is true of nearly everyone " +
            "else it reached."
  },
     ,{
    id:    "035",
    week:  6,
    date:  "2026-09-29",
    time:  "19:15",
    title: "Already Sold",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-035.png",
    alt:   "An X feed shows a fan account relaying reported GTA 6 features credited to Game Informer, illustrated with watermarked game imagery, beneath an Al Jazeera live banner and above a partially visible quote post defending the game against criticism.",
    tags:  ["gta6", "gaming", "anticipation", "always-live", "borrowed-frame", "thread"],
    demand:   "sell",
    obscured: false,
    cutOff:   false,

    preview: "I opened X to get a screenshot and found more reasons to want something " +
             "I already wanted. Apparently, even the wind deserves a preview.",

    pins: [
      { x: 86, y: 25.7, label: "SOURCE",       text: "A magazine's preview, relayed by a fan account, illustrated with the magazine's own images" },
      { x:  8, y: 35,   label: "FRAMING",      text: "Technical detail gives my anticipation somewhere to go" },
      { x: 73, y: 43,   label: "ABSENCE",      text: "I captured and annotated a post I had not finished reading" },
      { x:  8, y: 58,   label: "FOREGROUND",   text: "I need very little convincing here" },
      { x:  8, y: 74.3, label: "MEASUREMENT",  text: "263K views, 6.9K likes. Yesterday's paid advertisement reached sixteen times as many people and collected seventy-five" },
      { x: 72, y: 78.8, label: "SURROUNDINGS", text: "The next post gives my enthusiasm an opponent" }
    ],

    record: "On September 29, 2026, at 7:15 p.m., I took this screenshot while " +
            "hanging out at my girlfriend's house. I opened X because I realized I " +
            "still needed a capture. The first post's text was collapsed behind a " +
            "Show more link, and I did not expand it before capturing.",

    remark: "I am already sold on GTA 6, but I am still eager for details that give " +
            "me more to anticipate. A post about its wind system can hold my " +
            "attention because I bring that excitement with me; it does not have to " +
            "build my interest from scratch. None of this is labeled as " +
            "advertising. The information is a magazine's preview, the pictures are " +
            "that magazine's own promotional images, and the account passing both " +
            "along is a fan. Yesterday's capture had an advertisement that announced " +
            "itself, reached four point three million people and collected " +
            "seventy-five likes. This one reached two hundred and sixty-three " +
            "thousand and collected nearly seven thousand. The thing that says it is " +
            "selling gets scrolled past; the thing that does not gets believed. The " +
            "next post shifts from features to defending the game against criticism, " +
            "placing me on a side I am already inclined to support. Capturing the " +
            "whole frame shows two ways of sustaining my interest in the same " +
            "product: give me something to look forward to, then something to defend."
  },
     ,{
    id:    "036",
    week:  6,
    date:  "2026-09-30",
    time:  "11:43",
    title: "Saved by the Doorbell",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-036.png",
    alt:   "An X feed shows a political quote-post exchange about United States intervention in Latin America with a cartoon reaction image, beneath a purple live listening-room banner and above a partially visible Kalshi advertisement.",
    tags:  ["us-foreign-policy", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "X had an argument ready for me, but the store doorbell had other plans. " +
             "When I returned, the post was gone from my feed.",

    pins: [
      { x: 14, y: 6,    label: "RECORD",       text: "Captured on my work break. When I came back, this post was gone from my feed" },
      { x: 50, y: 16.7, label: "INTERRUPTION", text: "The live slot is a listening room today, not a broadcast" },
      { x: 82, y: 25.7, label: "SOURCE",       text: "Three accounts deep, and the first one is not here" },
      { x:  8, y: 33,   label: "FRAMING",      text: "Each caption treats the other position as obvious nonsense" },
      { x:  8, y: 50,   label: "FOREGROUND",   text: "The kind of argument I would normally join" },
      { x:  8, y: 71.5, label: "MEASUREMENT",  text: "1.7M views, 186K likes, 18K reposts, 453 replies" },
      { x: 65, y: 76,   label: "SURROUNDINGS", text: "Politics above, the same $2,000 offer below. Six days unchanged" }
    ],

    record: "On September 30, 2026, at 11:43 a.m., I took this screenshot in the back " +
            "room during my first break at work, with about twenty minutes left in my " +
            "capture window. The doorbell rang, and I returned to work. When I " +
            "reopened X, the post was no longer in my feed. I do not follow the " +
            "accounts in the posts and am unsure whether I follow anyone featured in " +
            "the live banner.",

    remark: "After several sports-heavy captures, my feed returned to a political " +
            "disagreement presented through a mocking cartoon exchange. I would " +
            "normally spend time with something like this, but I had opened X to meet " +
            "my capture deadline, and the doorbell cut that visit short. What makes " +
            "this entry worth keeping is what happened next: when I opened the app " +
            "again, the post was not there. The screenshot is now the only place I " +
            "can look at it. That is the simplest argument for doing any of this. A " +
            "feed is not a thing you can return to, so the only way to examine one " +
            "twice is to take it out of the feed first. Like the pasta timer in an " +
            "earlier capture, the interruption also shows that my attention answers " +
            "to things outside the app. Above the post, the live slot had become a " +
            "listening room rather than a news channel, with forty-three people in it " +
            "and a title I could not finish reading. Below it, Kalshi repeated the " +
            "same two-thousand-dollar offer I captured six days ago, in football " +
            "language, underneath an argument about foreign policy. Neither the " +
            "argument nor the advertisement kept me from getting back to work."
  },
     ,{
    id:    "037",
    week:  6,
    date:  "2026-10-01",
    time:  "18:24",
    title: "At Least I Know Him",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-037.png",
    alt:   "An X For You feed shows a purple live listening-room banner, a text post about two people I do not recognize, and a large Digger advertisement featuring Tom Cruise with a shovel, with both posts' engagement counts visible.",
    tags:  ["digger", "advertising", "unfamiliarity", "always-live", "thread"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Those could be made-up people for all I know. At least the " +
             "advertisement has some idea of what I am interested in.",

    pins: [
      { x: 37, y: 13.9, label: "FRAMING",      text: "The tab says For You. I do not recognize anyone in this conversation" },
      { x: 84, y: 32.3, label: "ABSENCE",      text: "I lack the backstory this conversation assumes" },
      { x: 73, y: 39.6, label: "SURROUNDINGS", text: "The second item finally matches something I want" },
      { x:  8, y: 44,   label: "TECHNIQUE",    text: "The ad asks for a tap twice, in the text and burned into the poster" },
      { x:  8, y: 60,   label: "FOREGROUND",   text: "I already want to see this film" },
      { x: 70, y: 88.5, label: "SOURCE",       text: "Served from a domain that is not the studio's" },
      { x:  8, y: 90.4, label: "MEASUREMENT",  text: "The ad: 7.5M views, 2.6K likes. The post above it: 152K views, 3.6K likes. Forty-nine times the reach, fewer likes" }
    ],

    record: "On October 1, 2026, at 6:24 p.m., I took this screenshot at my " +
            "girlfriend's house while she was packing for our trip to Atlantic City " +
            "to see Phish. I had previously shown interest in seeing Digger. I do " +
            "not follow any of the accounts shown.",

    remark: "The first post drops me into a disagreement about people I do not " +
            "recognize, with none of the context I would need to understand it. The " +
            "tab above it says For You. I have no idea what in my activity made this " +
            "seem like a relevant opening for my feed. The advertisement below makes " +
            "more sense to me because I already want to see the movie, and it asks " +
            "for a tap twice over, once in the text and once printed into the " +
            "poster. After repeatedly finding gambling offers in that second " +
            "position, this is an invitation that actually connects with my " +
            "interests. The counters complicate it further. The advertisement " +
            "reports seven and a half million views and two thousand six hundred " +
            "likes. The post above it reports a hundred and fifty-two thousand views " +
            "and three thousand six hundred likes. The paid item reached nearly " +
            "fifty times as many people and collected fewer reactions, which is the " +
            "second time I have caught both sets of numbers on the same screen " +
            "saying the same thing. The contrast complicates how I read the feed: " +
            "the recommended conversation leaves me outside, while the paid " +
            "placement gives me something familiar."
  },
     ,{
    id:    "038",
    week:  6,
    date:  "2026-10-02",
    time:  "11:05",
    title: "There's Always Time for This",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-038.png",
    alt:   "An X For You feed showing a new MLB tab, a purple banner reporting that another account is listening, a post mocking a complaint to UEFA above four stacked football match stills, and the beginning of an HPE post about AI and networks.",
    tags:  ["real-madrid", "football", "rivalry", "fandom", "always-live", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I have a four-hour drive ahead and only opened X to get my capture. " +
             "Apparently, there is still time for Real Madrid slander.",

    pins: [
      { x: 71, y: 13.9, label: "INTERRUPTION", text: "A new tab since yesterday. The app changed, not just the feed" },
      { x: 75, y: 20,   label: "SOURCE",       text: "The live slot now reports what another user is listening to" },
      { x: 86, y: 30,   label: "FOREGROUND",   text: "My club loyalty makes this an easy sell" },
      { x: 86, y: 42,   label: "EVIDENCE",     text: "Four stills with years printed on them, arguing by arrangement alone" },
      { x: 86, y: 62,   label: "FRAMING",      text: "I welcome the bias because it matches mine" },
      { x:  8, y: 84,   label: "MEASUREMENT",  text: "169K views, 1.2K likes, 158 reposts, 22 replies" },
      { x: 50, y: 88.5, label: "SURROUNDINGS", text: "Yesterday this slot knew exactly what I wanted. Today it is selling enterprise networking" }
    ],

    record: "On October 2, 2026, at 11:05 a.m., I took this screenshot just before " +
            "getting on the road to Atlantic City. I had remembered I needed my " +
            "daily capture and expected to spend the next four hours driving. I do " +
            "not follow any of the accounts shown.",

    remark: "The post uses old match images to frame Real Madrid's complaint as " +
            "hypocrisy, and I am a very willing audience for that argument. As a " +
            "Barcelona supporter, I will always make time for something at Madrid's " +
            "expense. Unlike the unfamiliar names in my previous capture, this needs " +
            "very little introduction to get my attention. That also makes my own " +
            "participation harder to ignore: I regularly engage with this kind of " +
            "content, so its return is hardly surprising. Two things above the post " +
            "changed overnight. There is a new MLB tab in my feed that was not there " +
            "yesterday, so the application itself altered without telling me. And " +
            "the live banner, which has carried a news channel, a football " +
            "scoreboard and a listening room on different days, now reports what " +
            "another user is listening to. Below the post, the slot that offered me " +
            "a film I already wanted to see yesterday is selling enterprise " +
            "networking today. Capturing the first post removes my choice of what to " +
            "save, but it does not remove the preferences I bring to the feed."
  },
     ,{
    id:    "039",
    week:  6,
    date:  "2026-10-03",
    time:  "19:01",
    title: "Back in Another World",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-039.png",
    alt:   "An X feed shows a live baseball score banner, a post naming Red Dead Redemption characters above a quoted trailcam photograph of two deer touching noses, and a Kalshi advertisement offering odds on the 2027 NFL champion.",
    tags:  ["red-dead-redemption", "trailcam", "kalshi", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "distract",
    obscured: false,
    cutOff:   false,

    preview: "I am waiting for Phish, and two deer briefly take me back to Red Dead " +
             "Redemption 2. Apparently, staying at a casino does not excuse me from " +
             "the usual gambling invitation.",

    pins: [
      { x: 55, y: 20,   label: "INTERRUPTION", text: "Yesterday a baseball tab appeared. Today baseball is in the live slot" },
      { x:  8, y: 30,   label: "FRAMING",      text: "My favorite game gives these animals a backstory" },
      { x: 83, y: 32.5, label: "SOURCE",       text: "The same wildlife account I captured on September 7, reaching me through someone else this time" },
      { x:  8, y: 55,   label: "TECHNIQUE",    text: "An automatic camera photographing whatever walks past, stamped with its time and its maker" },
      { x:  8, y: 67,   label: "MEASUREMENT",  text: "1.4K views, 165 likes, 13 reposts, 1 reply. The quietest first item in the archive, where the loudest reached 3.8 million" },
      { x: 65, y: 71.6, label: "SURROUNDINGS", text: "The casino weekend follows me onto my screen" },
      { x: 76, y: 90,   label: "EVIDENCE",     text: "The wager it offers me includes my own team" }
    ],

    record: "On October 3, 2026, at 7:01 p.m., I took this screenshot inside the " +
            "venue in Atlantic City while waiting for Phish to take the stage. I was " +
            "staying at Harrah's casino that weekend. Red Dead Redemption 2 is my " +
            "favorite game.",

    remark: "Trailcam posts have offered breaks from the more contentious material " +
            "in my collection before, but this one arrives with a reference that " +
            "makes it especially personal. Someone else turns two deer into " +
            "characters from my favorite game, and I immediately understand the " +
            "connection. It is the same wildlife account I captured on September 7, " +
            "the first account in this archive to come back, and it came back " +
            "through somebody else rather than directly. There is something I like " +
            "about what that account does: a camera left in a field, photographing " +
            "whatever walks past, stamping each frame with the time and the make of " +
            "the camera. Its comparatively low engagement complicates my impression " +
            "that the first slot usually belongs to something already attracting a " +
            "large audience. Fourteen hundred views is the quietest thing my feed " +
            "has opened with; the loudest reached three point eight million. Below " +
            "it, Kalshi offers another opportunity to bet while I am spending the " +
            "weekend at a casino, and the market it shows me includes my own team. I " +
            "cannot tell whether that placement has anything to do with my location, " +
            "but the invitation feels particularly redundant here."
  },
     ,{
    id:    "040",
    week:  7,
    date:  "2026-10-04",
    time:  "11:07",
    title: "Someone Check on Domino's",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-040.png",
    alt:   "An X feed shows a live football score banner, a fan account reacting to Domino's Pizza UK posting a Red Dead Redemption 2 scene of a rider on horseback, and a partially visible Starlink advertisement offering a referral payment.",
    tags:  ["red-dead-redemption", "dominos", "fandom", "advertising", "starlink", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I am picturing the Domino's intern finishing Red Dead Redemption 2 and " +
             "needing a moment on the company account. Honestly, I understand.",

    pins: [
      { x: 60, y: 32.3, label: "FRAMING",      text: "Someone else's disbelief brings the brand to me" },
      { x: 70, y: 39.7, label: "SOURCE",       text: "A pizza company posting like a player, with nothing to sell" },
      { x:  8, y: 42,   label: "FOREGROUND",   text: "I recognize the feeling behind the joke" },
      { x:  8, y: 58,   label: "EVIDENCE",     text: "Red Dead for the second day running, from a wildlife account yesterday and a pizza chain today" },
      { x:  8, y: 70,   label: "MEASUREMENT",  text: "50K views, 5.2K likes, 276 reposts, 14 replies" },
      { x: 70, y: 74.5, label: "SURROUNDINGS", text: "The second slot changes advertisers again" },
      { x:  8, y: 90,   label: "TECHNIQUE",    text: "This one does not ask me to buy. It asks me to sell, for a hundred dollars a head" }
    ],

    record: "On October 4, 2026, at 11:07 a.m., I took this screenshot while relaxing " +
            "in the hotel room after another late night seeing Phish. My girlfriend " +
            "and I were about to head down for brunch, and I opened X to get my " +
            "daily capture. I do not follow any of the accounts shown.",

    remark: "Red Dead Redemption 2 returns to the top of my feed, this time through " +
            "a pizza company apparently having feelings about Arthur Morgan. I " +
            "immediately imagine an intern finishing the game and taking those " +
            "feelings to the company account, although I have no idea who actually " +
            "wrote it. Yesterday a wildlife photograph connected with my favorite " +
            "game; today a pizza chain does. Two days, two first items, the same " +
            "game, and neither account has anything to do with games. What strikes " +
            "me about the Domino's post is that it is not selling anything. No " +
            "pizza, no offer, no link, just a screenshot and a line a player would " +
            "write. The quote post questions why Domino's is involved while also " +
            "carrying its name into my feed. I can notice that commercial benefit " +
            "and still think the whole exchange is hilarious. The advertisement " +
            "below asks for something different again. Starlink sold me satellite " +
            "internet a few weeks ago; this time it offers me a hundred dollars for " +
            "every person I bring it. The slot has stopped asking me to buy and " +
            "started asking me to recruit."
  },
     ,{
    id:    "041",
    week:  7,
    date:  "2026-10-05",
    time:  "11:02",
    title: "Fine, You Have My Attention",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-041.png",
    alt:   "An X feed shows Kalshi Tennis reporting a disqualification and Djokovic's advancement above a muted broadcast clip carrying several sponsor logos, followed by a partially visible political advertisement urging Texans to plan to vote.",
    tags:  ["tennis", "djokovic", "medvedev", "kalshi-tennis", "brand-as-peer", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Kalshi finally brings me something I actually want: tennis drama " +
             "involving two of my favorite players. Djokovic advancing certainly " +
             "helps.",

    pins: [
      { x: 83, y: 18.5, label: "SOURCE",       text: "A betting company is now my tennis reporter" },
      { x:  8, y: 24,   label: "FRAMING",      text: "The alarm meets an audience already taking sides" },
      { x:  8, y: 31,   label: "FOREGROUND",   text: "My favorite player benefits, and that shapes my reaction" },
      { x:  8, y: 48,   label: "TECHNIQUE",    text: "Four sponsors visible inside the footage before anyone sells me anything" },
      { x:  8, y: 59,   label: "MEASUREMENT",  text: "204K views, 1.8K likes, 196 reposts, 39 replies" },
      { x: 68, y: 63.4, label: "SURROUNDINGS", text: "The paid slot is political today, and addressed to Texans" }
    ],

    record: "On October 5, 2026, at 11:02 a.m., I took this screenshot in the hotel " +
            "room after another night seeing Phish. I was waiting for room service " +
            "and opened X to see what appeared. I do not follow any of the accounts " +
            "shown.",

    remark: "I read this as another Medvedev controversy, with the added benefit of " +
            "my favorite player advancing. My loyalty to Djokovic makes me receptive " +
            "to an outcome that the post packages as a scandal. Across earlier " +
            "captures, Kalshi repeatedly appeared beneath something I wanted to see. " +
            "Here its tennis account supplies the thing I am interested in, at the " +
            "top of the screen, with no Ad label and nothing to buy. The company " +
            "whose advertisements I have been documenting for six weeks is now my " +
            "news source. The clip it posted is not short of selling either: a fund " +
            "manager, a watchmaker, a liquor brand and the tournament's own sponsors " +
            "are all visible in the footage before anyone addresses me directly. " +
            "Below it, the paid slot has changed character. Every previous occupant " +
            "offered me a product; today it is a political advertisement telling " +
            "Texans to make a plan to vote. There was no live banner at the top at " +
            "all. All of this complicates my focus on the second slot: my " +
            "relationship with this recurring name also develops outside its " +
            "advertisements."
  },
     ,{
    id:    "042",
    week:  7,
    date:  "2026-10-06",
    time:  "18:07",
    title: "The Promise of More",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-042.png",
    alt:   "An X feed shows Kalshi FC sharing a video of an emotional Lionel Messi seen through a vehicle window, with a purple live listening-room banner above and a Kalshi advertisement offering odds on the 2027 NFL champion below.",
    tags:  ["messi", "argentina", "kalshi", "kalshi-fc", "the-second-item", "brand-as-peer", "always-live", "borrowed-frame", "thread"],
    demand:   "provoke",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "For over half my life, whenever Messi wore blue and white, I was " +
             "Argentinian. His tears started before mine.",

    pins: [
      { x: 81, y: 25.7, label: "SOURCE",       text: "A betting company again, the day after it brought me tennis" },
      { x:  8, y: 30,   label: "FRAMING",      text: "Three sirens and the word NEW, for a man crying" },
      { x:  8, y: 42,   label: "FOREGROUND",   text: "I bring half my life to this moment" },
      { x:  8, y: 56,   label: "TECHNIQUE",    text: "Footage from somewhere else, carrying another account's name" },
      { x:  8, y: 63,   label: "MEASUREMENT",  text: "16K views, 1.2K likes, 92 reposts, 5 replies. Posted twenty-six minutes before I saw it" },
      { x: 65, y: 67.6, label: "SURROUNDINGS", text: "The same company above and below. One labeled, one not" },
      { x: 76, y: 89,   label: "EVIDENCE",     text: "My team, priced at eight percent" }
    ],

    record: "On October 6, 2026, at 6:07 p.m., I took this screenshot while " +
            "preparing to watch Argentina play. At the time, I understood this to " +
            "be Messi's final game for Argentina. I had watched him represent the " +
            "team for more than half of my twenty-nine years. I follow Kalshi FC.",

    remark: "This post catches me preparing for a goodbye that feels personal, " +
            "despite never having met the person leaving. I bring years of watching " +
            "Messi to a short clip: the international title in 2021, the World Cup " +
            "in 2022, and the places and people that surround those memories. The " +
            "post itself arrives dressed as breaking news, three siren emojis and the " +
            "word NEW, for footage of a man crying that belongs to another account " +
            "entirely. Yesterday Kalshi supplied tennis news I wanted; today it's" +
            "football account supplies a moment that reaches much further into my " +
            "life, with its own betting advertisement directly underneath. The same " +
            "company occupies both halves of my screen, and only the lower half is " +
            "labeled as advertising. The repeated branding becomes especially " +
            "noticeable when the feeling attached to the post is something no " +
            "betting offer can account for. Every moment of Messi magic came with " +
            "the promise of more; that evening, I was trying to imagine being left " +
            "with only my memory."
  },
     ,{
    id:    "043",
    week:  7,
    date:  "2026-10-07",
    time:  "11:10",
    title: "There Goes My Paycheck",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-043.png",
    alt:   "An X feed shows a parody account pairing a joke about generational wealth and rent with a video of older people dancing, followed by a partially visible Kalshi advertisement for a leveraged perpetuals exchange.",
    tags:  ["housing", "wages", "kalshi", "the-second-item", "borrowed-frame", "thread"],
    demand:   "amuse",
    obscured: false,
    cutOff:   false,

    preview: "I am on the clock laughing about how little of my paycheck feels like " +
             "mine. Kalshi has a suggestion for whatever is left.",

    pins: [
      { x: 65, y: 20.7, label: "SOURCE",       text: "Labeled a parody account. I read past it, as I did three weeks ago" },
      { x: 87, y: 25,   label: "FOREGROUND",   text: "I read this while earning the money" },
      { x:  8, y: 32,   label: "FRAMING",      text: "The caption assigns these people a role the footage cannot support" },
      { x:  8, y: 61.5, label: "MEASUREMENT",  text: "808K views, 42K likes, 3.1K reposts, 263 replies" },
      { x: 65, y: 66,   label: "SURROUNDINGS", text: "A joke about rent, and then somewhere to put what is left" },
      { x:  8, y: 70.6, label: "EVIDENCE",     text: "No longer sports. Leveraged trading, on the first US perpetuals exchange" },
      { x:  8, y: 85,   label: "TECHNIQUE",    text: "More exposure starts with one slider. The example shown is bitcoin at six times" }
    ],

    record: "On October 7, 2026, at 11:10 a.m., I took this screenshot during my " +
            "first break at work. I was still on the clock when I opened X. The post " +
            "made me chuckle.",

    remark: "The joke about rent lands while I am at work earning money to support " +
            "myself, which makes it difficult to leave at just a laugh. Its " +
            "exaggerated generational contrast gives a familiar frustration a " +
            "recognizable target, without establishing anything about the people in " +
            "the video, who are simply dancing. X labels the account as a parody and " +
            "I read past that too. Then Kalshi occupies the next slot, and what it " +
            "is selling has changed. The earlier placements offered sports " +
            "predictions, then fifty-five dollars with a code, then two thousand, " +
            "then odds on a football champion. This one offers the first United " +
            "States perpetuals exchange, with the line more exposure starts with one " +
            "slider and bitcoin shown at six times. Earlier gambling ads often sat " +
            "beneath sports I enjoyed; this one sits beneath anxiety about having " +
            "enough, and asks for more than any of them. The placement does not " +
            "establish deliberate coordination, but it changes how I read the " +
            "invitation: apparently, my paycheck still has somewhere else to go."
  },
     ,{
    id:    "044",
    week:  7,
    date:  "2026-10-08",
    time:  "21:01",
    title: "Loyalty Has a Jersey",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-044.png",
    alt:   "An X feed shows NBA Centel, labeled as a parody account, claiming Embiid injured Jaylen Brown above a basketball clip carrying another account's watermark, with live sports scores overhead and a partially visible Kalshi trading advertisement below.",
    tags:  ["celtics-sixers", "rivalry", "parody", "kalshi", "the-second-item", "borrowed-frame", "always-live", "thread"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "Apparently, years of rooting for someone come with a jersey " +
             "requirement. Let's go Celtics.",

    pins: [
      { x: 65, y: 28,   label: "SOURCE",       text: "I follow this account, and it is labeled parody. This time I noticed before I believed it" },
      { x:  8, y: 32,   label: "FRAMING",      text: "My rivalry makes this version easy to enjoy" },
      { x:  8, y: 50,   label: "FOREGROUND",   text: "My attachment to a player meets its team limit" },
      { x:  8, y: 70,   label: "TECHNIQUE",    text: "A parody account posting another aggregator's clip" },
      { x:  8, y: 76,   label: "MEASUREMENT",  text: "273K views, 8.7K likes, 469 reposts, 141 replies" },
      { x: 65, y: 80.5, label: "SURROUNDINGS", text: "The same leveraged-trading advertisement as yesterday, word for word" }
    ],

    record: "On October 8, 2026, at 9:01 p.m., I took this screenshot while relaxing " +
            "in bed. I follow NBA Centel. I had supported Jaylen Brown for years and " +
            "encountered this post as a Celtics fan who dislikes the 76ers.",

    remark: "I read this through the sting of believing one of my favorite players " +
            "had joined my least favorite team. The joke about Embiid gave that " +
            "frustration somewhere to go, and my Celtics loyalty made me willing to " +
            "laugh along. But the account is visibly labeled parody, so this capture " +
            "preserves my reaction without establishing that the trade or injury " +
            "happened as described. That distinction matters because a story that " +
            "fits my rivalry can feel satisfying before I question it. It is the " +
            "third parody account to open my feed in three weeks, and the first one " +
            "I noticed before I reacted. The clip is not the account's either; it " +
            "carries another aggregator's name across the bottom. Underneath, Kalshi " +
            "repeats yesterday's trading invitation word for word, the first time " +
            "the same advertisement has run on consecutive days in this collection. " +
            "The subject changes, but the commercial follow-up stays familiar."
  },
     ,{
    id:    "045",
    week:  7,
    date:  "2026-10-09",
    time:  "08:45",
    title: "Same Hate, Different Messenger",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-045.png",
    alt:   "An X feed shows Green Machine commenting on a quoted NBA Centel post and basketball video, with no parody label visible on the quoted account, followed by a partially visible discussion of a Star Wars game.",
    tags:  ["celtics-sixers", "fandom", "parody", "borrowed-frame", "star-wars", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Apparently, yesterday's Sixers slander needs a second opinion. A fellow " +
             "Celtics fan will do nicely.",

    pins: [
      { x: 55, y: 23,   label: "FOREGROUND",   text: "A stranger supplies the agreement I already want" },
      { x: 87, y: 27.5, label: "ABSENCE",      text: "Yesterday this account carried a parody label. Quoted here, it does not" },
      { x:  8, y: 33,   label: "SOURCE",       text: "Yesterday's first post returns inside someone else's reaction" },
      { x:  8, y: 69,   label: "TECHNIQUE",    text: "Three layers: an aggregator's clip, a parody account's claim, a fan's reaction" },
      { x:  8, y: 75,   label: "MEASUREMENT",  text: "15K views, 263 likes, 4 reposts. Yesterday's original reached 273K" },
      { x: 76, y: 79.6, label: "SURROUNDINGS", text: "Another interest takes the usual advertiser's place" }
    ],

    record: "On October 9, 2026, at 8:45 a.m., I took this screenshot while sitting " +
            "in my recliner with my morning coffee. I recognized the NBA Centel post " +
            "from the previous day's capture. I do not follow any of the accounts " +
            "shown.",

    remark: "I do not have much new to say about the Sixers, and this capture does " +
            "not need me to manufacture another argument. The same post returns with " +
            "a Celtics fan's reaction attached, giving me another opportunity to " +
            "enjoy an opinion I already share. What changes is the packaging, and " +
            "the change matters more than the joke. Yesterday NBA Centel appeared " +
            "with a parody label under its name, which is the only reason I stopped " +
            "short of believing it. Today the identical post reaches me quoted " +
            "inside somebody else's, and that label is gone. Same account, same " +
            "words, same video, two mornings apart, and the disclosure only survives " +
            "in the version nobody passed along. The quote reached fifteen thousand " +
            "people; the original reached two hundred and seventy-three thousand. " +
            "Below it, Star Wars gaming replaces the gambling invitation, putting " +
            "two of my interests together without a visible paid advertisement. " +
            "Sometimes the feed holds my attention simply by giving me more of what " +
            "I already like, and sometimes it quietly removes the part that told me " +
            "not to trust it."
  },
     ,{
    id:    "046",
    week:  7,
    date:  "2026-10-10",
    time:  "19:21",
    title: "My Completely Unbiased Opinion",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-046.png",
    alt:   "An X feed shows Kalshi FC quoting Real Madrid TV's complaints about refereeing above a broadcast clip carrying a rival fan account's badge, followed by a partially visible Kalshi advertisement displaying NFL championship markets.",
    tags:  ["real-madrid", "rivalry", "kalshi", "kalshi-fc", "the-second-item", "brand-as-peer", "borrowed-frame", "thread", "parody"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "In my completely unbiased opinion, Madrid's complaints are excellent " +
             "entertainment. Kalshi supplies the material and then offers somewhere " +
             "to put my money.",

    pins: [
      { x: 78, y: 18.5, label: "FRAMING",      text: "Two sirens and BREAKING, for a club channel's opinion" },
      { x:  8, y: 27,   label: "FOREGROUND",   text: "Their frustration becomes my entertainment" },
      { x:  8, y: 34,   label: "ABSENCE",      text: "The dispute it invokes cannot be settled by this screenshot" },
      { x:  8, y: 57,   label: "SOURCE",       text: "Real Madrid's own channel, clipped by a rival's fan account, posted by a betting company" },
      { x:  8, y: 63,   label: "MEASUREMENT",  text: "301K views, 3.9K likes, 482 reposts, 172 replies" },
      { x: 65, y: 67.3, label: "SURROUNDINGS", text: "The same company supplies the story and the offer, for the second time" }
    ],

    record: "On October 10, 2026, at 7:21 p.m., I took this screenshot while hanging " +
            "out at my girlfriend's house with her and her roommate. I read the post " +
            "as a Barcelona supporter and found Madrid's complaints funny. I follow " +
            "Kalshi FC.",

    remark: "I see this as Madrid blaming referees for its problems, and I am very " +
            "willing to enjoy that interpretation. After two captures built around " +
            "disliking the Sixers, the target changes while my role stays familiar: " +
            "a rival fan finding satisfaction in another team's frustration. The " +
            "Negreira reference brings an existing dispute into the post, but this " +
            "screenshot cannot settle the allegations behind it. What it can show is " +
            "how the complaint reached me. The footage is Real Madrid's own channel. " +
            "The clip carries the badge of a Barcelona fan account. Then a betting " +
            "company posted it with two sirens and the word BREAKING, as though a " +
            "club channel's opinion were news. Every hand it passed through pushed " +
            "it the same way I was already leaning. Underneath, Kalshi occupies the " +
            "second position too, back to selling sports after two days of leveraged " +
            "trading. I do not need to bet for the first part to work on me."
  },
     ,{
    id:    "047",
    week:  7,
    date:  "2026-10-11",
    time:  "11:40",
    title: "Greatness Gets Graded Differently",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-047.png",
    alt:   "An X feed shows Dray contrasting reactions to Griezmann and Messi above a quoted Kalshi FC free-kick highlight carrying Major League Soccer's badge, with a live football score above and a partially visible Kalshi crypto-market advertisement below.",
    tags:  ["messi", "griezmann", "football", "kalshi", "kalshi-fc", "the-second-item", "brand-as-peer", "borrowed-frame", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Even a highlight of someone else scoring gives me a reason to defend " +
             "Messi. Being this good for this long apparently raises the price of " +
             "getting any credit.",

    pins: [
      { x: 82, y: 32.3, label: "FRAMING",      text: "Another player's highlight becomes a defense of my favorite" },
      { x:  8, y: 38,   label: "SOURCE",       text: "A betting company's post, carried inside somebody's criticism of it" },
      { x:  8, y: 46,   label: "FOREGROUND",   text: "I arrive already convinced the standard is unfair" },
      { x:  8, y: 66,   label: "TECHNIQUE",    text: "The league's own clip, with a broadcaster and four sponsors already in it" },
      { x:  8, y: 72.4, label: "MEASUREMENT",  text: "4.6K views, 295 likes, 20 reposts, 1 reply" },
      { x: 65, y: 76.8, label: "SURROUNDINGS", text: "Back to crypto, the same words it opened with in September" }
    ],

    record: "On October 11, 2026, I took this screenshot at home while relaxing " +
            "before going to play drums. I follow Kalshi FC but do not follow Dray, " +
            "the account quoting it. I remembered taking this in the afternoon; the " +
            "screenshot clock reads 11:40, and I have kept the displayed time " +
            "without resolving the difference.",

    remark: "This is a Griezmann highlight that I end up reading as a conversation " +
            "about Messi. The quote post names a double standard I already believe " +
            "exists: exceptional performances become so familiar that people find " +
            "reasons to dismiss them. That makes the post satisfying to agree with, " +
            "although this frame alone cannot establish how consistently different " +
            "players receive different treatment. Kalshi's role shifts again, and " +
            "this time it arrives by being argued with. Its football post is the " +
            "thing Dray is objecting to, and it reaches me anyway, in full, inside " +
            "the objection. Underneath, its paid advertisement is back to crypto " +
            "markets, which is exactly what it was selling in my capture from " +
            "September 8. Five weeks, seven different offers, and the slot has " +
            "returned to where it started. Even when the commentary challenges its " +
            "framing, the brand remains visible in both parts of my feed."
  },
     ,{
    id:    "048",
    week:  8,
    date:  "2026-10-12",
    time:  "10:10",
    title: "Business as Usual",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-048.png",
    alt:   "An X feed shows a text post criticizing a reported DHS raid on a member of Congress's home, followed by a large Kalshi cryptocurrency advertisement occupying most of the screen, showing a leveraged Ethereum position and an install button.",
    tags:  ["politics", "dhs", "congress", "kalshi", "the-second-item", "thread"],
    demand:   "alarm",
    obscured: false,
    cutOff:   false,

    preview: "My coffee comes with a reminder of what frightens me about this " +
             "country. Most of the screen is still available for a trading offer.",

    pins: [
      { x:  8, y: 23,   label: "ABSENCE",      text: "No source, no article, and no name. I supplied the name myself" },
      { x: 70, y: 26.3, label: "FOREGROUND",   text: "Being unsurprised does not make this less frightening" },
      { x:  8, y: 30.1, label: "MEASUREMENT",  text: "64K views, 3.8K likes, 772 reposts, 156 replies" },
      { x: 72, y: 38,   label: "SURROUNDINGS", text: "My greatest concern gets a fifth of the space this does" },
      { x:  8, y: 60,   label: "TECHNIQUE",    text: "Ethereum at 4.8 times, a live chat beside the chart, and an Install button with five stars" },
      { x:  8, y: 85,   label: "EVIDENCE",     text: "Plus ten, plus two hundred, plus five hundred, plus a thousand" }
    ],

    record: "On October 12, 2026, at 10:10 a.m., I took this screenshot while " +
            "sitting in my recliner with my morning coffee. I read the post as " +
            "referring to a specific member of Congress; the post itself names no " +
            "one, links to nothing, and shows no evidence that the raid happened as " +
            "described. I found it frightening and unsurprising.",

    remark: "After several captures centered on sports, this post returns me to " +
            "political fears that feel much harder to put down. I encounter the " +
            "reported raid through a commentator whose interpretation matches my " +
            "alarm, with no supporting article or source visible in the frame, and " +
            "with the person involved identified only by my own assumption. What " +
            "the frame does show clearly is how little room the thing that " +
            "frightened me was given. The post is four lines of text. The " +
            "advertisement beneath it is roughly five times as tall, and it has " +
            "become an app install: Ethereum at nearly five times leverage, a live " +
            "chat running beside the chart, five stars, half a million reviews, and " +
            "a column of gains stacking up from ten dollars to a thousand. The same " +
            "brand that accompanied football arguments now sits beneath something I " +
            "understand as a threat to democratic life. To me, the transition feels " +
            "absurdly indifferent: whatever is happening in the country, there is " +
            "still an invitation to trade."
  },
     ,{
    id:    "049",
    week:  8,
    date:  "2026-10-13",
    time:  "19:26",
    title: "Good News, Same Offer",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-049.png",
    alt:   "An X feed shows a post announcing an end to New York City's horse-carriage industry above a large Kalshi baseball trading advertisement with a worked example, a promotional code and small-print risk warnings, beneath an Al Jazeera live banner.",
    tags:  ["horse-carriages", "politics", "mamdani", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "sell",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "Yesterday I was frightened. Today I feel encouraged. Kalshi has an " +
             "offer for either occasion.",

    pins: [
      { x: 88, y: 25.7, label: "SOURCE",       text: "I chose to hear from this account" },
      { x:  8, y: 30,   label: "FOREGROUND",   text: "I welcome a change I have wanted for years" },
      { x:  8, y: 39.5, label: "MEASUREMENT",  text: "237K views, 12K likes, 947 reposts, 685 replies" },
      { x: 65, y: 44,   label: "SURROUNDINGS", text: "Yesterday under fear, today under relief. The same advertiser, the same size" },
      { x:  8, y: 61,   label: "EVIDENCE",     text: "Trade twenty-five, get fifty-five, with the same code I captured in September" },
      { x:  8, y: 80,   label: "TECHNIQUE",    text: "The example stakes a thousand dollars. Cash out anytime, it says" },
      { x:  8, y: 92,   label: "FRAMING",      text: "The risk warning is the smallest type on the screen, as the helpline was in September" }
    ],

    record: "On October 13, 2026, at 7:26 p.m., I took this screenshot during a " +
            "break at work. I follow Mamdani and have wanted horse-drawn carriages " +
            "in the city to end for a long time.",

    remark: "Mamdani's announcement gives me something I do not always get from " +
            "political posts: a reason to feel encouraged. I already oppose " +
            "horse-drawn carriages, so I read this as another instance of his " +
            "administration delivering on something that matters to me. Beside " +
            "yesterday's capture the difference in my reaction is substantial, while " +
            "the advertising arrangement barely changes. Yesterday a few lines of " +
            "text frightened me and Kalshi took roughly five times the space " +
            "underneath. Today a few lines of text encouraged me and Kalshi takes " +
            "more space still. The offer has shifted again, from fifty-five dollars " +
            "to twenty-five traded for fifty-five, using the same code I first " +
            "recorded on September 21, and the worked example stakes a thousand " +
            "dollars. Underneath all of it, in the smallest type on the screen, sits " +
            "the warning that trading leveraged products involves significant risk " +
            "and is not appropriate for everyone. DraftKings did the same thing in " +
            "September, setting a gambling helpline a fraction the size of its " +
            "offer. Apparently, good news also comes with an opportunity to place a " +
            "bet."
  },
     ,{
    id:    "050",
    week:  8,
    date:  "2026-10-14",
    time:  "09:01",
    title: "Funny Until I Remember",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-050.png",
    alt:   "An X post pairs a mocking caption with a television clip of a White House briefing filmed off a screen, followed by a large Kalshi advertisement for leveraged crypto trading showing a cost, a leveraged size and a slider.",
    tags:  ["white-house", "politics", "press-briefing", "kalshi", "the-second-item", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "My morning paper comes with a punchline and a reason to worry. Kalshi " +
             "is on its fifth consecutive day of offering me something else to do " +
             "with that attention.",

    pins: [
      { x: 48, y: 6,    label: "RECORD",       text: "A timer running while I lie in bed before work" },
      { x: 65, y: 23,   label: "FRAMING",      text: "The caption points me at the reporters, not the speaker" },
      { x:  8, y: 28,   label: "SOURCE",       text: "A television broadcast, filmed off a screen, posted by someone else" },
      { x:  8, y: 42,   label: "FOREGROUND",   text: "My laughter does not mean I feel reassured" },
      { x:  8, y: 49.8, label: "MEASUREMENT",  text: "123K views, 722 likes, 39 reposts, 25 replies" },
      { x: 65, y: 54.4, label: "SURROUNDINGS", text: "The fifth consecutive day this company has held the slot" },
      { x:  8, y: 90,   label: "TECHNIQUE",    text: "A thousand dollars becomes nineteen hundred with one drag of the slider" }
    ],

    record: "On October 14, 2026, at 9:01 a.m., I took this screenshot in bed before " +
            "getting up to prepare for work, with a timer running on the phone. This " +
            "was the fifth consecutive day Kalshi appeared in my captures.",

    remark: "The clip struck me as a fitting image of the current state of affairs, " +
            "and the caption tells me where to look: at the reporters, not at the " +
            "person speaking. The post gives me permission to laugh, and I do, but " +
            "it also reinforces a political judgment I already bring to the screen. " +
            "Yesterday's announcement from Mamdani gave me some encouragement; this " +
            "morning I am back to finding something funny because taking it " +
            "seriously feels worse. The footage has traveled a long way to reach " +
            "me: a live briefing, broadcast by a news channel, filmed off a " +
            "television screen, and posted with a caption telling me what to find " +
            "amusing. Kalshi remains underneath through all of these reactions, now " +
            "advertising leveraged crypto rather than yesterday's baseball offer. I " +
            "captured this same advertisement six days ago and the crop cut off " +
            "before the figures; today they are readable. A thousand dollars becomes " +
            "nineteen hundred and sixty-four with one drag of a slider. The " +
            "political mood changes more readily than the commercial company I keep."
  },
     ,{
    id:    "051",
    week:  8,
    date:  "2026-10-15",
    time:  "19:40",
    title: "Already Sold, Somehow Sold Again",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-051.png",
    alt:   "An X post uses a reaction image to praise a guitar riff above a quoted Rockstar Games trailer announcement, with a Seahawks pregame banner overhead and a partially visible Starlink advertisement below.",
    tags:  ["gta-6", "music", "fandom", "rockstar", "starlink", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "GTA 6 already had my attention. Adding one of my favorite bands feels " +
             "like continuing a sales pitch after I have handed over my wallet.",

    pins: [
      { x: 52, y: 20,   label: "INTERRUPTION", text: "The live slot is showing my team, for the first time" },
      { x: 72, y: 25.7, label: "SOURCE",       text: "Someone else's enthusiasm, with the company's announcement inside it" },
      { x:  8, y: 35,   label: "FOREGROUND",   text: "Someone else supplies the face for my reaction" },
      { x:  8, y: 66,   label: "FRAMING",      text: "My music taste meets my anticipation for this game" },
      { x:  8, y: 74,   label: "ABSENCE",      text: "The caption names three artists and cuts off. The one I got excited about is not in the frame" },
      { x:  8, y: 80,   label: "MEASUREMENT",  text: "7.9K views, 163 likes, 5 reposts, 2 replies" },
      { x: 70, y: 84.5, label: "SURROUNDINGS", text: "After five days, the slot changes hands" }
    ],

    record: "On October 15, 2026, at 7:40 p.m., I was in the kitchen making dinner " +
            "with my girlfriend when I opened X to get my daily capture. I do not " +
            "follow denye, the account that posted the first item. I do follow " +
            "Rockstar Games, whose announcement appears quoted inside it.",

    remark: "I expected a GTA 6 trailer to command my attention, but the music " +
            "gave me another reason to be excited, and the song was a banger. The " +
            "visible caption names Justice, Tame Impala and SZA before it cuts off, " +
            "so the frame itself does not establish everything I was excited about. " +
            "The recommendation brings me someone else's enthusiasm wrapped around a " +
            "company announcement, letting me encounter the promotion as a shared " +
            "reaction rather than as a pitch. I am already sold on the game, so this " +
            "mostly gives me another reason to enjoy anticipating it. Underneath, " +
            "Starlink takes the slot that Kalshi had held for five consecutive days. " +
            "Above everything, the live banner is showing my own team for the first " +
            "time in fifty-one captures. After several political captures, it is " +
            "welcome to recognize myself in the feed through something I love."
  },
     ,{
    id:    "052",
    week:  8,
    date:  "2026-10-16",
    time:  "08:38",
    title: "Missing the Setup",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-052.png",
    alt:   "An X post pairs a joke and a reaction video with a quoted and truncated Miami University emergency alert, beneath live banners and above a partially visible Kalshi sports advertisement.",
    tags:  ["miami-university", "emergency-alert", "kalshi", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "I follow the account, but I am missing the context. The joke reaches me " +
             "before the explanation that this was a false alarm.",

    pins: [
      { x: 50, y: 16.5, label: "INTERRUPTION", text: "The live slot is a football press conference today" },
      { x: 84, y: 25.7, label: "SOURCE",       text: "I follow this account. That did not give me the context" },
      { x:  8, y: 30,   label: "FRAMING",      text: "An emergency instruction arrives as the setup for a joke" },
      { x:  8, y: 45,   label: "FOREGROUND",   text: "I did not watch it, and I did not get the reference" },
      { x:  8, y: 73,   label: "ABSENCE",      text: "The university's own instruction is cut off mid-sentence" },
      { x:  8, y: 80.9, label: "MEASUREMENT",  text: "403K views, 22K likes, 478 reposts, 11 replies" },
      { x: 65, y: 85.4, label: "SURROUNDINGS", text: "One day away, and the slot is back" }
    ],

    record: "On October 16, 2026, at 8:38 a.m., I took this screenshot in my " +
            "recliner with my usual coffee. I follow Pilgrim. I did not watch the " +
            "video. I looked into the context after capturing and came away " +
            "understanding that the alert had been a false alarm; nothing in the " +
            "screenshot establishes that.",

    remark: "A campus emergency reaches me as a joke about how the university " +
            "addresses its students. I recognize the account delivering it, but that " +
            "familiarity does not mean I understand the reference or what actually " +
            "happened. The quoted material is the university's own instruction to " +
            "run, hide or fight, and even that is cut off mid-sentence in the frame. " +
            "Looking into it afterward changes my understanding, while the " +
            "screenshot retains the unresolved warning that first appeared in my " +
            "feed. The counts are worth noting beside it: twenty-two thousand likes " +
            "against eleven replies, which is the shape of something passed along " +
            "rather than discussed. This is another version of encountering the " +
            "reaction before the story, except this time I cannot even say I fully " +
            "got the joke. Kalshi returns underneath after a one-day absence, " +
            "offering the most familiar part of an otherwise confusing frame."
  },
     ,{
    id:    "053",
    week:  8,
    date:  "2026-10-17",
    time:  "21:11",
    title: "Room for What Matters",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-053.png",
    alt:   "An X post proposing that congressional pay be withheld after school shootings, beneath a baseball score banner and above a large Kalshi advertisement showing a fifteen-minute Solana market with a countdown timer.",
    tags:  ["school-shootings", "politics", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "provoke",
    followed: true,
    obscured: false,
    cutOff:   false,

    preview: "Yesterday I investigated a warning and learned it was a false alarm. " +
             "Tonight I encounter a response to children being killed, with most of " +
             "the screen already devoted to trading.",

    pins: [
      { x: 88, y: 25.7, label: "SOURCE",       text: "I choose to follow this voice" },
      { x: 65, y: 34.4, label: "FOREGROUND",   text: "This deserves more attention than its footprint suggests" },
      { x:  8, y: 37.3, label: "MEASUREMENT",  text: "170 views and six likes. The quietest thing my feed has ever opened with" },
      { x: 65, y: 42,   label: "SURROUNDINGS", text: "Four lines of text, then nine hundred pixels of advertisement" },
      { x:  8, y: 61,   label: "EVIDENCE",     text: "A fifteen-minute market, where September offered odds on next year's champion" },
      { x:  8, y: 85,   label: "TECHNIQUE",    text: "A clock counting down inside the advertisement" }
    ],

    record: "On October 17, 2026, at 9:11 p.m., I took this screenshot during a " +
            "break at work. I follow the doogfather. I encountered the post after " +
            "learning about a school shooting in which children were killed; the " +
            "post itself does not identify any particular incident.",

    remark: "The post makes me consider whether lawmakers would respond differently " +
            "to school shootings if inaction carried a personal financial cost. I " +
            "find that argument worth sitting with, especially after the previous " +
            "capture's warning turned out to be a false alarm. My understanding that " +
            "children had died gives the criticism a weight the screenshot alone " +
            "cannot supply. Two things about the frame are worth recording plainly. " +
            "The post had a hundred and seventy views and six likes when it reached " +
            "me, which makes it the quietest thing my feed has ever opened with, " +
            "against a capture in September that had been seen three point eight " +
            "million times. And directly below an argument about making politicians " +
            "feel a financial consequence, Kalshi invites me to take on financial " +
            "risk myself, now in a fifteen-minute market with a clock counting down " +
            "inside the advertisement. The second card shows the app's own " +
            "categories, and one of them is Politics. The short post and oversized " +
            "advertisement leave most of the frame selling something while I am " +
            "still thinking about what came before it."
  },
     ,{
    id:    "054",
    week:  8,
    date:  "2026-10-18",
    time:  "11:35",
    title: "Doubt Finds Company",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-054.png",
    alt:   "An X post from an account labeled Commentary shows a caricature of protesters covered in slogans and badges, above a quoted video of demonstrators dancing dated a year earlier, with a partially visible Kalshi crypto advertisement below.",
    tags:  ["no-kings", "politics", "protest", "parody", "kalshi", "the-second-item", "borrowed-frame", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I already wondered how much the protests were changing. My feed " +
             "supplies a caricature that makes agreeing with my own doubts easy.",

    pins: [
      { x: 76, y: 20.7, label: "SOURCE",       text: "X labels this a commentary account. A third kind of label in my archive" },
      { x:  8, y: 28,   label: "FRAMING",      text: "The ridicule reaches me before the reporting" },
      { x:  8, y: 45,   label: "FOREGROUND",   text: "I bring my own disappointment to this image" },
      { x:  8, y: 66.5, label: "EVIDENCE",     text: "The footage is dated a year ago today, and its caption still says today" },
      { x:  8, y: 74,   label: "ABSENCE",      text: "One scene is asked to stand for a whole movement" },
      { x:  8, y: 83.2, label: "MEASUREMENT",  text: "56K views, 4.8K likes, 465 reposts, 16 replies" },
      { x: 50, y: 87.4, label: "SURROUNDINGS", text: "Doubting collective action comes with another individual offer" }
    ],

    record: "On October 18, 2026, at 11:35 a.m., I took this screenshot before " +
            "leaving for a fall festival with my girlfriend. I had recently seen " +
            "posts about unrest in France. I do not follow any of the accounts " +
            "shown.",

    remark: "The post mocks protest as a performance, and it meets me at a moment " +
            "when I am questioning how much these demonstrations achieve. After " +
            "seeing posts about unrest in France, the No Kings footage felt " +
            "comparatively tame to me, though the intensity of footage cannot tell " +
            "me which actions produce change. The meme turns that uncertainty into " +
            "an easy judgment about the people participating. The detail that " +
            "unsettles me most is in small grey type: the quoted video is dated " +
            "October 18, 2025, exactly a year before I captured this, and its " +
            "caption still says today. A year-old scene is doing the work of " +
            "describing what is happening now, and nothing in the frame draws " +
            "attention to that except the date itself. I find myself receptive " +
            "because I have watched years of political opposition without feeling " +
            "that the country is moving meaningfully in a better direction. Maybe I " +
            "am becoming cynical, and this is a reminder that my feed can appeal to " +
            "that part of me just as easily as it appeals to my enthusiasm."
  },
     ,{
    id:         "054a",
    supplement: true,
    date:  "2026-10-18",
    time:  "22:46",
    title: "Second Comes First",
    dek:   "An exception, kept outside the count.",
    image: "images/capture-NA.png",
    alt:   "An X feed shows a DraftKings advertisement with a diner video, a gambling helpline in fine print and an install button, appearing as the first item beneath a football banner, followed by a partially visible entertainment-news post.",
    tags:  ["gambling", "draftkings", "the-second-item"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I became accustomed to finding gambling beneath the first post. This " +
             "time, gambling is the first post.",

    pins: [
      { x: 72, y: 25.7, label: "FRAMING",      text: "The exception that changes how I read the pattern" },
      { x:  8, y: 30,   label: "FOREGROUND",   text: "Ignoring the offers does not stop their arrival" },
      { x:  8, y: 50,   label: "TECHNIQUE",    text: "An install button, five stars and 1.3 million reviews, inside the first item" },
      { x:  8, y: 71,   label: "EVIDENCE",     text: "The helpline sits in the smallest type, over the video, as it did in September" },
      { x:  8, y: 81,   label: "MEASUREMENT",  text: "11M views, 1.1K likes, 50 replies. The furthest-reaching thing in the archive" },
      { x: 60, y: 86,   label: "SURROUNDINGS", text: "The ordinary post now waits below the sales pitch" }
    ],

    record: "On October 18, 2026, at 10:46 p.m., I was in bed getting ready to " +
            "sleep and opened X for no particular reason. I had already taken my " +
            "capture that morning. An advertisement was the first thing in the " +
            "feed, and a gambling advertisement at that, which made me stop. I " +
            "took the screenshot because I knew the feeling was worth logging.",

    remark: "This was the first time during the project that I noticed an " +
            "advertisement occupying the first feed position, and it was a " +
            "gambling advertisement. After repeatedly documenting these offers " +
            "beneath other posts, I found the change significant enough to " +
            "preserve outside my numbered daily captures. My continued lack of " +
            "interaction made it feel as though the pitch had become more " +
            "insistent, although I cannot tell whether that influenced its " +
            "placement. Two details connect it to what I have already recorded. " +
            "The gambling helpline is set in the smallest type on the screen, " +
            "over the video, exactly as DraftKings set it in September. And it " +
            "reports eleven million views, more than anything else in this " +
            "collection, against eleven hundred likes. I was not collecting " +
            "anything when it appeared. I had taken my capture that morning and " +
            "opened the app out of habit, which means the only reason this is in " +
            "the archive is that eight weeks of looking had taught me to stop at " +
            "it. The observable change is simpler than any explanation: the " +
            "commercial invitation no longer follows something selected to " +
            "interest me. It gets the first word."
  },
     ,{
    id:    "055",
    week:  9,
    date:  "2026-10-19",
    time:  "11:57",
    title: "New Reason, Same Replay",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-055.png",
    alt:   "An X post comments on a trainer's interaction with a player above a quoted football post dated September 26 containing the same incident captured earlier in this archive, beneath an Al Jazeera live banner and above a partial Kalshi advertisement.",
    tags:  ["college-football", "kalshi", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I have already been upset by this footage once. Nearly a month later, " +
             "it returns with a different reason to be angry.",

    pins: [
      { x: 48, y: 6,    label: "RECORD",       text: "Music playing, on a break from drums" },
      { x: 65, y: 32.3, label: "FRAMING",      text: "A new argument gives old footage another job" },
      { x:  8, y: 37,   label: "EVIDENCE",     text: "Dated September 26. I captured this same incident the next day" },
      { x:  8, y: 47,   label: "ABSENCE",      text: "The comparison depends on an incident that is not in this frame" },
      { x:  8, y: 60,   label: "FOREGROUND",   text: "I bring my earlier reaction back into this encounter" },
      { x:  8, y: 74.5, label: "MEASUREMENT",  text: "28K views, 1.7K likes, 89 reposts, 46 replies" },
      { x: 65, y: 79,   label: "SURROUNDINGS", text: "The controversy gets repurposed; the invitation persists" }
    ],

    record: "On October 19, 2026, at 11:57 a.m., I took this screenshot during a " +
            "break from playing drums, with music still going on the phone. I had " +
            "captured this same football incident on September 27. I do not follow " +
            "any of the accounts shown.",

    remark: "When this football footage first appeared in my collection, I was " +
            "disturbed by the hit and the celebration afterward. This time the " +
            "commentary directs attention toward a trainer helping an injured " +
            "player, which I understood as a comparison with a more recent " +
            "controversy that is not named or shown here. The same video now " +
            "supplies an example of how a player should respond to someone " +
            "administering aid. The quoted post is dated September 26, and I " +
            "captured the incident the following day, so I can put the two frames " +
            "side by side: identical footage, twenty-three days apart, carrying two " +
            "unrelated arguments. In the first one I noted that the person I was " +
            "worried about was outside the frame; today's argument turns on a " +
            "detail that was inside it all along. What the clip means depends on " +
            "where I am told to look. My feed does not need an entirely new " +
            "incident to provoke me; someone can give familiar footage a new " +
            "purpose, and I arrive carrying my earlier reaction. This complicates " +
            "my original question about how long a controversy stays in the feed: " +
            "it can return as supporting material for the next one."
  },
     ,{
    id:    "056",
    week:  9,
    date:  "2026-10-20",
    time:  "08:28",
    title: "Captain of the Kart",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-056.png",
    alt:   "An X For You feed shows an Al Jazeera English live banner above a post by ona describing Lamine asking an older player to play Mario Kart, with a video carrying AMIRI and FC Barcelona branding, above a partially visible FanDuel Sports advertisement.",
    tags:  ["lamine-yamal", "fandom", "gaming", "fanduel", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Apparently leadership at nineteen involves Mario Kart. FanDuel would " +
             "prefer I play something with financial consequences.",

    pins: [
      { x: 56, y: 19.2, label: "CONTINUITY",   text: "The live broadcast still sits above a post that has nothing to do with it" },
      { x: 58, y: 31.4, label: "HUMOR",        text: "The caption, not the clip, says the nineteen-year-old called the older player 'this kid'" },
      { x: 67, y: 36,   label: "SOURCE",       text: "A branded clip reaches me through someone else's commentary" },
      { x:  7, y: 67.2, label: "SURROUNDINGS", text: "A playful sports moment leads straight into a commercial invitation" }
    ],

    record: "On October 20, 2026, at 8:28 a.m., I took this screenshot at home " +
            "while sitting in my recliner with my morning coffee. The first post " +
            "was about Lamine Yamal, my favorite footballer apart from Messi, and " +
            "a caption describing him getting an older player to join him in Mario " +
            "Kart. A FanDuel Sports advertisement appeared below it. I do not " +
            "follow any of the accounts shown.",

    remark: "Apparently this is how a nineteen-year-old leads a team: he orders " +
            "everyone onto Mario Kart and calls the older man 'this kid.' Lamine " +
            "is my favorite player outside of Messi, so this was an easy way to " +
            "get my attention. It was also nice to enjoy a sports post without " +
            "being given another reason to hate a rival or argue about referees. " +
            "Then FanDuel appeared below, because apparently enjoying sports is " +
            "never quite enough on its own. I am glad gambling is not something I " +
            "struggle with, because the invitations barely seem to take a day " +
            "off. It is worth saying that the caption is doing more work here " +
            "than the video: the frame shows a cabin and the back of someone's " +
            "head, and everything I find funny about this arrives in a sentence " +
            "written above it, over a clip carrying another brand's watermark. " +
            "The first post offers a welcome change of mood; the second item " +
            "remains familiar."
  },
     ,{
    id:    "057",
    week:  9,
    date:  "2026-10-21",
    time:  "10:42",
    title: "Am I Missing Something?",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-057.png",
    alt:   "An X For You feed shows an Al Jazeera English live banner above Nikki McCann Ramirez's joke about Ron DeSantis's posture. She quotes Justin Barasky's post about Chris Christie and Vivek Ramaswamy, containing a debate video with Christie visible. Below is a partially visible NYRA Bets advertisement offering a $25 free bet and a $200 deposit match for new players.",
    tags:  ["politics", "humor", "nyra", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I am not sure what I am supposed to find funny here. At least the " +
             "betting ad knows what it wants from me.",

    pins: [
      { x:  7, y: 31,   label: "RESPONSE",     text: "The caption tells me to look for awkwardness" },
      { x: 65, y: 40.3, label: "SOURCE",       text: "A post about Christie and Ramaswamy becomes a joke about someone else" },
      { x: 74, y: 46.5, label: "EVIDENCE",     text: "The frame shows Christie; the behavior described above is not in it" },
      { x:  7, y: 76,   label: "SURROUNDINGS", text: "The second item offers a more familiar invitation" }
    ],

    record: "On October 21, 2026, at 10:42 a.m., I took this screenshot during my " +
            "first break at work. I did not really understand the poster's joke " +
            "about DeSantis. He looked somewhat awkward to me in the video, but " +
            "mostly appeared to be standing there. A NYRA Bets advertisement " +
            "appeared beneath the post, and the Al Jazeera English live banner " +
            "remained above the feed. I do not follow any of the accounts shown.",

    remark: "I honestly did not get much out of this one. DeSantis looked awkward, " +
            "I guess, but I was not seeing whatever made the poster find it so " +
            "funny. The quoted post is about Christie and Ramaswamy, while the " +
            "caption redirects my attention to someone the captured frame does " +
            "not show. Sometimes my feed feels like it is throwing things at the " +
            "wall to see what sticks. This one did not particularly stick. The " +
            "betting ads are consistent, at least. NYRA Bets follows a joke I " +
            "barely understood with an offer I have become very familiar with: " +
            "here is an incentive to start gambling."
  },
     ,{
    id:    "058",
    week:  9,
    date:  "2026-10-22",
    time:  "17:41",
    title: "Close Enough, Apparently",
    dek:   "An exception to the rule, kept in the record.",
    image: "images/capture-058.png",
    alt:   "An X For You feed scrolled between posts. At the top, the bottom of a preceding video and its pink like heart are visible. A post by shru reads 'one original sentence left' and quotes a sexual joke praising a model in a runway video, in which the model wears a white outfit with large white wings. The central post also has a pink like heart. Below, JBT writes 'It's been scary, especially for us,' quoting a post that reads 'ITS GONNA BE SCARY, BUT NOT FOR US.'",
    tags:  ["rule-break", "liked-before-capture", "humor", "fandom", "borrowed-frame"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I checked that I had a screenshot of X. Apparently checking what was " +
             "in it was a separate task.",

    pins: [
      { x: 70, y: 30.3, label: "RESPONSE",     text: "The wording becomes the entertainment" },
      { x: 45, y: 69.2, label: "SOURCE",       text: "A runway clip arrives through several layers of commentary" },
      { x: 51, y: 77,   label: "INTERACTION",  text: "This screenshot catches me after I have already participated" },
      { x: 75, y: 81.2, label: "SURROUNDINGS", text: "Another quoted post supplies another punchline" }
    ],

    record: "On October 22, 2026, at 5:41 p.m., I took this screenshot farther " +
            "down my For You feed rather than at the first post. During the " +
            "project I sometimes checked my camera roll to confirm that I had " +
            "taken a daily capture, relying on the familiar look of an X " +
            "screenshot without opening it. That shortcut failed here. I am " +
            "keeping this image as a documented exception to the capture rule " +
            "rather than deleting it. The screenshot shows existing likes, and I " +
            "do not follow any of the accounts shown.",

    remark: "So much for quality control. I had gotten into the habit of checking " +
            "my camera roll, seeing something that looked like X, and deciding I " +
            "was covered for the day. Apparently I needed to open the picture. " +
            "This is clearly not the first thing in my feed, and the pink hearts " +
            "show that I had already been interacting, so it breaks the rule " +
            "twice over. I am numbering it anyway and marking the break here, " +
            "because a quietly dropped day would hide more than a labeled " +
            "mistake does. When I count how often the second item is a betting " +
            "offer, this one does not belong in the denominator. I am keeping " +
            "it because it offers a look farther down than this project " +
            "usually allows. There is a joke about someone else's joke, followed by " +
            "football commentary built around another quoted post. The " +
            "screenshot also records something about my own habits: I was paying " +
            "enough attention to remember the project, but not enough to verify " +
            "what I had saved."
  },
     ,{
    id:    "059",
    week:  9,
    date:  "2026-10-23",
    time:  "08:54",
    title: "Familiar Faces, Unfamiliar Joke",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-059.png",
    alt:   "An X For You feed shows an Al Jazeera English live banner above a post by anaa, labeled 'Fan account,' joking about Uma and someone named Lucky making Instagram posts. It quotes Nicole's caption, 'She is the funniest person on the planet,' above a video showing Maya Hawke holding a spoon near her mouth. Below is a partially visible Kalshi advertisement promoting 'The next era of trading,' with a graphic reading 'More Exposure Starts With One Slider.'",
    tags:  ["maya-hawke", "fandom", "account-label", "kalshi", "the-second-item", "always-live", "borrowed-frame", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "I have served Uma Thurman dinner, and I am still missing the context " +
             "for this family joke.",

    pins: [
      { x: 80, y: 26.3, label: "LABEL",        text: "The account states its relationship to the subject" },
      { x: 65, y: 31.2, label: "RESPONSE",     text: "The joke assumes I know who Lucky is" },
      { x: 87, y: 38.2, label: "FRAMING",      text: "The verdict arrives before I watch the clip" },
      { x:  7, y: 74,   label: "SURROUNDINGS", text: "The familiar second item pitches a new era" }
    ],

    record: "On October 23, 2026, at 8:54 a.m., I took this screenshot at home " +
            "while having my morning coffee. I recognized Uma Thurman's name and " +
            "Maya Hawke in the video, but did not understand the reference to " +
            "Lucky. I watched the clip and was not convinced by the caption " +
            "calling Maya the funniest person on the planet. I served Uma dinner " +
            "several times at the restaurant where I worked. I do not follow any " +
            "of the accounts shown.",

    remark: "Big fan of Uma Thurman. I served her dinner several times at my old " +
            "restaurant, and she was a class act. I like Maya Hawke as well, but " +
            "knowing who they are apparently was not enough to get this one. Who " +
            "is Lucky? What am I missing? After watching the video I was also " +
            "not ready to award anyone the title of funniest person on the " +
            "planet. This feels like a conversation between fans that my feed " +
            "dropped me into halfway through. The account carries a label saying " +
            "what it is, which is more than most of what reaches me offers, and " +
            "it still does not supply the part I needed. Familiar names, " +
            "unfamiliar joke. Kalshi underneath required considerably less " +
            "context. Morning coffee, a post I do not quite get, and another " +
            "invitation to trade. Ritualistic."
  },
     ,{
    id:    "060",
    week:  9,
    date:  "2026-10-24",
    time:  "18:42",
    title: "Finally, Common Ground",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-060.png",
    alt:   "An X For You feed shows a Miami Heat versus Charlotte Hornets score banner with part of an Al Jazeera live module beside it. PSGINT's text post argues that Mbappe winning the Ballon d'Or would be a 'Dark Moment in football,' citing a lack of achievements and claiming other players deserve it more. Below is a Kalshi advertisement promoting a perpetuals exchange, with a graphic showing a Bitcoin trading position and an exposure slider.",
    tags:  ["mbappe", "football-rivalry", "ballon-dor", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "PSGINT and I have found something to agree on. All it took was " +
             "questioning whether a Real Madrid player deserves an award.",

    pins: [
      { x: 51, y: 20.3, label: "SURROUNDINGS", text: "More sports compete for attention before the first post" },
      { x: 65, y: 30.5, label: "FRAMING",      text: "An award prediction becomes a threat to the sport" },
      { x: 65, y: 42.6, label: "ARGUMENT",     text: "Strong conclusions arrive without supporting comparisons" },
      { x:  7, y: 55.6, label: "REPETITION",   text: "Yesterday's trading pitch returns beneath a different topic" }
    ],

    record: "On October 24, 2026, at 6:42 p.m., I took this screenshot while " +
            "making dinner with my girlfriend. I opened X because I knew it was " +
            "time for my daily capture. The first post was PSGINT questioning " +
            "Mbappe's claim to the Ballon d'Or. I agreed with the criticism, " +
            "which is unusual for me with this account. A Kalshi advertisement " +
            "appeared directly beneath it. I do not follow any of the accounts " +
            "shown.",

    remark: "A rare moment of agreement with PSGINT. I am an Mbappe hater on the " +
            "very simple grounds that he plays for Real Madrid, so I am hardly " +
            "arriving here without an opinion. Still, I thought the argument " +
            "about his season deserved consideration beyond my rivalry. The " +
            "Ballon d'Or is football's biggest individual award, and I was not " +
            "convinced his season warranted it. The post gives that opinion a " +
            "much more dramatic delivery: apparently we are facing a dark moment " +
            "for the entire sport. The live slot is a row again tonight, a " +
            "basketball score first and Al Jazeera pushed to the edge of the " +
            "screen. Then Kalshi appears underneath. My first thought was that I " +
            "could probably put money on the winner, although this particular " +
            "advertisement is selling crypto trading. Different product, " +
            "familiar placement. I came to get my capture while making dinner " +
            "and found another sports argument with a financial invitation " +
            "attached."
  },
     ,{
    id:    "061",
    week:  9,
    date:  "2026-10-25",
    time:  "11:54",
    title: "New Face, Same Kalshi",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-061.png",
    alt:   "An X For You feed shows a Pittsburgh versus New Orleans game banner above Martien's text post listing football players being used outside their usual positions, ending with 'Manchester United Football Club...' Below is a post from Giannis Antetokounmpo labeled 'Ad,' captioned 'New team, same Giannis' and tagging Kalshi. Its video shows four people on a basketball court, followed by a Kalshi app card with an Install button. A CelticsUnite post, labeled 'Fan account,' is partially visible underneath.",
    tags:  ["manchester-united", "fandom", "giannis-antetokounmpo", "kalshi", "the-second-item", "always-live", "account-label", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "United's players are apparently out of position. Kalshi remains " +
             "exactly where I expect it, just with Giannis doing the " +
             "introductions.",

    pins: [
      { x: 82, y: 40.3, label: "FRAMING",      text: "A list of positional mismatches turns the club's name into a punchline" },
      { x: 82, y: 50,   label: "MESSENGER",    text: "A familiar athlete briefly obscures the familiar advertiser" },
      { x:  7, y: 78.5, label: "INVITATION",   text: "The basketball clip leads directly to an app download" },
      { x: 76, y: 90,   label: "SURROUNDINGS", text: "Sports surround the promotion on both sides" }
    ],

    record: "On October 25, 2026, at 11:54 a.m., I took this screenshot just " +
            "before making lunch. The first post mocked Manchester United's use " +
            "of players in unfamiliar positions. My brother supports United, " +
            "which gives me a soft spot for them despite finding the post funny " +
            "as a Barcelona fan. The second item was a Kalshi advertisement " +
            "posted through Giannis Antetokounmpo's account. I almost did not " +
            "recognize it as a Kalshi advertisement at first.",

    remark: "It is easy to laugh at Manchester United, but I do feel a little bad " +
            "for them. A club I grew up knowing as one of England's most " +
            "prestigious has become a recurring punchline. They are also my " +
            "brother's favorite team, so there is some sympathy involved. " +
            "Unfortunately for him, I am still a Barcelona fan, and this made me " +
            "laugh. Kalshi was more interesting this time. Giannis's name and " +
            "the basketball video caught my attention before I registered the " +
            "advertiser. After so many appearances from the brand itself, a " +
            "different messenger made the same second slot feel less familiar. " +
            "Maybe they are trying a new approach after so many failed attempts " +
            "to get my money. I cannot know that from this screenshot, but I can " +
            "say the change briefly got past my usual recognition."
  },
     ,{
    id:    "062",
    week:  10,
    date:  "2026-10-26",
    time:  "08:24",
    title: "Not Before Coffee",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-062.png",
    alt:   "An X For You feed shows an Al Jazeera English live banner above Maxwell's request to watch a blonde woman at 0:16 in a video. Maxwell quotes a Popstonox post about Trump mentioning Hasan Piker, whose text includes the phrase 'communist agitator' and ends in an ellipsis. The embedded video frame shows Trump speaking at a podium before a crowd and carries an Acyn attribution. Below is a partially visible advertisement from Giannis Antetokounmpo tagging Kalshi.",
    tags:  ["politics", "borrowed-frame", "giannis-antetokounmpo", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "'PLEASE look,' the caption asks. On a Monday morning, I politely " +
             "decline.",

    pins: [
      { x: 60, y: 31.2, label: "DIRECTION",  text: "The poster specifies exactly where and when to look" },
      { x: 60, y: 40.9, label: "FRAMING",    text: "One familiar political label is enough to lose my interest" },
      { x: 48, y: 65.5, label: "SOURCE",     text: "The video reaches me through multiple accounts" },
      { x: 82, y: 77.2, label: "REPETITION", text: "Yesterday's new messenger is already familiar" }
    ],

    record: "On October 26, 2026, at 8:24 a.m., I took this screenshot at home " +
            "while having my coffee. I read the captions but did not watch the " +
            "video. The reference to a communist agitator put me off, and the " +
            "invitation to watch a woman's reaction did not make me curious " +
            "enough to stay. I took the screenshot and left X. A Giannis " +
            "Antetokounmpo advertisement for Kalshi appeared below. I do not " +
            "follow any of the accounts shown.",

    remark: "Politics was not the move on Monday morning. Reading the word " +
            "communist, a favorite buzzword, was enough for me to decide I did " +
            "not need to hear the rest. The poster even supplied a timestamp and " +
            "someone else to look at, and I still was not interested in working " +
            "my way through the clip for a reaction. I took my screenshot and " +
            "got out of there. Some days this kind of post pulls me in; this " +
            "time the familiar language helped me leave. Everything I am " +
            "reacting to here is caption, not footage, which is worth saying " +
            "plainly: I never pressed play. Giannis and Kalshi were back " +
            "underneath for a second day. Yesterday the different presentation " +
            "briefly caught me off guard. Today I recognized the invitation " +
            "immediately."
  },
     ,{
    id:    "063",
    week:  10,
    date:  "2026-10-27",
    time:  "22:27",
    title: "Am I Just a Hater?",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-063.png",
    alt:   "An X For You feed shows a Brooklyn versus Boston game banner beside a partially visible Brewers versus Rays tile. CBS Sports Golazo asks whether a displayed result is the biggest upset in English football history. Its graphic shows players in red celebrating and a full-time score of FLE 1-1 ARS with penalty figures of 5 and 3, above a table contrasting the two clubs' leagues, standings, stadium capacities, squad values and trophy totals. Below is a partially visible A.J. Corcoran post labeled 'Boosted.'",
    tags:  ["arsenal", "football-rivalry", "fandom", "sports", "boosted", "always-live", "thread"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "Arsenal lose, the Celtics win, and the World Series is on. A " +
             "productive evening of watching other people play sports.",

    pins: [
      { x: 53, y: 20.6, label: "SURROUNDINGS", text: "My other sports interests stay visible around the post" },
      { x: 93, y: 28.4, label: "FRAMING",      text: "One result becomes a claim to historical significance" },
      { x:  7, y: 68,   label: "COMPARISON",   text: "The distance between the two clubs becomes the story" },
      { x: 40, y: 84,   label: "LABEL",        text: "A different kind of promotion occupies the next slot" }
    ],

    record: "On October 27, 2026, at 10:27 p.m., I took this screenshot at home " +
            "while streaming the World Series between the Brewers and the Rays. " +
            "The Celtics had just finished a win against the Nets. I had not " +
            "watched the Arsenal match live. I also read comments from Arsenal " +
            "fans, which are not visible in this screenshot. I follow CBS Sports " +
            "Golazo.",

    remark: "Between Arsenal, Real Madrid and the 76ers, I am starting to wonder " +
            "if I am just a hater. I may be. This was a treat to find before the " +
            "night was over. The graphic presents a proper David and Goliath " +
            "story, lining up the differences between the clubs so the " +
            "embarrassment gets its own supporting table. Those figures are the " +
            "graphics, not mine, and I have not checked any of them. My only " +
            "regret was missing it live. The comments supplied some extra " +
            "entertainment: plenty of Arsenal fans trying to make peace with " +
            "what had happened, and I enjoyed reading it. Sports had pretty much " +
            "taken over my screen. I had the World Series streaming, a Celtics " +
            "win to enjoy, and now this. The feed did not have to work " +
            "particularly hard to hold my attention. For once the next visible " +
            "item was not a gambling invitation, although the Boosted label " +
            "means promotion was still part of the frame."
  },
     ,{
    id:    "064",
    week:  10,
    date:  "2026-10-28",
    time:  "08:59",
    title: "In Rockstar We Trust",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-064.png",
    alt:   "An X For You feed with an Apple TV activity indicator at the top of the screen. DeltaSynthesis criticizes Rockstar's restrictive mission design and calls for changes in GTA VI. An attached video frame reads 'FAILED' and 'The gang was abandoned.' Beneath it, a truncated quoted post from Synth Potato defends the missions in GTA 5 and Red Dead Redemption 1 and 2. The next post is a Giannis Antetokounmpo advertisement reading 'New team, same Giannis' and tagging Kalshi, with a partially visible basketball video.",
    tags:  ["gta-6", "rockstar", "gaming", "borrowed-frame", "kalshi", "the-second-item", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Coffee, The Twilight Zone, and a debate about Rockstar's mission " +
             "design. A full morning before I have even gotten ready for work.",

    pins: [
      { x: 50, y: 3.2,  label: "OUTSIDE THE FRAME", text: "Another screen is already part of my morning" },
      { x: 60, y: 34,   label: "FRAMING",           text: "A familiar design complaint becomes a demand for the next game" },
      { x: 38, y: 49,   label: "COUNTERPOINT",      text: "The failure screen and the quoted defense sit in one frame" },
      { x: 80, y: 82.6, label: "SURROUNDINGS",      text: "Different debate, same familiar advertiser" }
    ],

    record: "On October 28, 2026, at 8:59 a.m., I took this screenshot after " +
            "finishing my coffee and before getting ready for work. I was " +
            "watching The Twilight Zone on Apple TV, and its activity indicator " +
            "is visible at the top of the screen. The first post concerned " +
            "Rockstar's mission design and expectations for GTA VI. The Giannis " +
            "advertisement for Kalshi appeared directly below it. I do not " +
            "follow any of the accounts shown.",

    remark: "Personally, I expect a Rockstar game to play like a Rockstar game. " +
            "Plain and simple. Mission design is a valid criticism, and I " +
            "understand why failing a mission for moving ahead of the group " +
            "would frustrate someone. But part of what I enjoy about these games " +
            "is their storytelling, and I think that sometimes limits how much " +
            "freedom a mission can offer. I am closer to the quoted post's " +
            "position here, even if I would not dismiss the complaint entirely. " +
            "We will see how GTA VI turns out. Until then, I trust Rockstar " +
            "developers with my life. A perfectly measured response, obviously. " +
            "The Apple TV indicator catches something the post itself cannot " +
            "explain: I was watching The Twilight Zone while finishing my " +
            "morning routine. X was another place my attention went before work, " +
            "alongside something I had already chosen to watch. It supplied a " +
            "disagreement about a game I am looking forward to, while Giannis " +
            "and Kalshi returned beneath it. At this point that advertisement " +
            "feels like it is teasing me. The conversation changes; the " +
            "invitation below it is becoming very familiar."
  },
     ,{
    id:    "065",
    week:  10,
    date:  "2026-10-29",
    time:  "20:29",
    title: "Whatever You're Doing, Good Luck",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-065.png",
    alt:   "An X For You feed shows a Panthers versus Packers live game banner and a partially visible Cavaliers versus Hawks tile. Eric Bernhagen's post describes a loud bass challenge involving sixteen speakers, two subwoofers, megaphones and microphone feedback. The muted video frame shows a man seated with straps across his torso and around his lower legs, surrounded by speakers, with megaphones positioned beside his head. An older post from the same account is partially visible beneath the video.",
    tags:  ["loud-bass-challenge", "spectacle", "unfamiliar-account", "always-live", "thread"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I finished dinner and opened X to find a man surrounded by speakers " +
             "and megaphones. I wish him well in his endeavors, whatever they are.",

    pins: [
      { x: 51, y: 20.6, label: "SURROUNDINGS", text: "Familiar sports updates sit above something completely unfamiliar" },
      { x: 60, y: 32.2, label: "FRAMING",      text: "A list of equipment explains the setup but not the purpose" },
      { x: 63, y: 52,   label: "FOREGROUND",   text: "The spectacle arrives before any context" },
      { x:  7, y: 88.5, label: "CONTINUITY",   text: "My first encounter is already part of something ongoing" }
    ],

    record: "On October 29, 2026, at 8:29 p.m., I took this screenshot while " +
            "relaxing after dinner with my girlfriend. This was the first post I " +
            "had seen from Eric Bernhagen, and I was not familiar with the " +
            "purpose of his videos. No advertisement appeared beneath the first " +
            "post. I do not follow any of the accounts shown.",

    remark: "I honestly do not know what to make of this one. The caption tells " +
            "me what equipment is involved, but I am still missing the part " +
            "where I understand why. The older post quoted underneath suggests " +
            "this was not his first attempt, even though it was my first " +
            "encounter with him, so I have arrived somewhere in the middle of " +
            "the loud bass challenge. After so many posts about sports " +
            "rivalries, politics and games I am looking forward to, this feels " +
            "like one of those moments when my feed offers something I cannot " +
            "immediately connect to my interests. I do not know his motives or " +
            "whether he will become a recurring character in my captures. I also " +
            "do not need to manufacture a strong opinion about every stranger X " +
            "introduces me to. For now, I wish him the best of luck in whatever " +
            "it is he is trying to do. Worth noting for the record: nothing was " +
            "selling me anything underneath this one."
  },
     ,{
    id:    "066",
    week:  10,
    date:  "2026-10-30",
    time:  "10:30",
    title: "Wrong Team, Same Ad",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-066.png",
    alt:   "An X For You feed shows an Al Jazeera live banner beneath the navigation tabs and an Apple TV activity indicator at the top of the screen. A post from 1OF1 says the poster is done with football and quotes Underdog NFL's post about Christian Watson's return. The embedded video shows a football player wearing number nine walking through a stadium tunnel, with a Green Bay Packers attribution across the bottom. Below is a Giannis Antetokounmpo advertisement tagging Kalshi, with a partially visible basketball video.",
    tags:  ["football", "fandom", "borrowed-frame", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "distract",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "If it is not about the Seahawks, I am going to need a better reason " +
             "to care. Kalshi, however, remains committed.",

    pins: [
      { x: 55, y: 30.7, label: "RESPONSE",     text: "A strong reaction arrives without an explanation" },
      { x: 72, y: 39.2, label: "CONTEXT",      text: "The quoted headline does not explain the reaction above it" },
      { x: 27, y: 55.5, label: "SOURCE",       text: "A team's own footage reaches me through two other accounts" },
      { x: 80, y: 71,   label: "SURROUNDINGS", text: "The familiar pitch needs no introduction" }
    ],

    record: "On October 30, 2026, at 10:30 a.m., I took this screenshot while " +
            "relaxing with my morning coffee. I did not understand the context " +
            "of the first post or the post it quoted, and I was not interested " +
            "in investigating. The Giannis advertisement for Kalshi appeared " +
            "beneath them. An Apple TV activity indicator and the Al Jazeera " +
            "live banner were also visible. I do not follow any of the accounts " +
            "shown.",

    remark: "I honestly have no idea what prompted this reaction. The quoted " +
            "post says the crowd welcomed Christian Watson back, and apparently " +
            "that was enough for someone to announce they were done with " +
            "football. There may be a joke or some context I am missing, but I " +
            "was not particularly interested in finding out. If it is not about " +
            "the Seahawks, good luck getting me invested over my morning coffee. " +
            "Sports frequently hold my attention, but that does not mean every " +
            "football post will do it. This one seems to expect me to arrive " +
            "already understanding why the clip deserves that reaction. I did " +
            "not, and I was fine leaving it that way. The footage itself belongs " +
            "to the team, passed through Underdog NFL and then through 1OF1, " +
            "and by the time it reached me the only thing attached to it was " +
            "someone else's verdict. Giannis and Kalshi, on the other hand, " +
            "required no explanation. After several appearances in the same " +
            "slot, that advertisement is becoming one of the easiest things in " +
            "my feed to recognize. I admire their consistency. It has not made " +
            "me any more interested."
  },
     ,{
    id:    "067",
    week:  10,
    date:  "2026-10-31",
    time:  "19:45",
    title: "Trick or Bet",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-067.png",
    alt:   "An X For You feed shows a Philadelphia versus Charlotte basketball game banner beside a partially visible Al Jazeera live tile. Kalshi FC posts a statistic claiming that Inter Milan lost only three of their last forty Serie A games, all against AC Milan. Two photographs show an AC Milan player with his arms extended and an Inter Milan player with his hands on his head. Below, a Fanatics Sports advertisement promotes bet protection, with partially visible sportsbook imagery.",
    tags:  ["football", "halloween", "kalshi", "fanatics", "the-second-item", "always-live", "thread"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I was handing out candy. My feed had a different kind of offer.",

    pins: [
      { x: 52, y: 20.6, label: "SURROUNDINGS", text: "Live sports sit above the sports post and the sportsbook" },
      { x: 70, y: 25.6, label: "SOURCE",       text: "A betting company supplies the first post, with no Ad label" },
      { x: 82, y: 30.6, label: "FRAMING",      text: "Ordinary football trivia gets the emergency treatment" },
      { x:  7, y: 70.5, label: "INVITATION",   text: "The second item sells protection for the betting itself" }
    ],

    record: "On October 31, 2026, at 7:45 p.m., I took this screenshot while " +
            "handing out candy with my girlfriend and her roommate at their " +
            "house. I remembered I needed my daily capture and thought I would " +
            "forget if I waited. The first post was a football statistic from " +
            "Kalshi FC, followed by a Fanatics Sports advertisement. I was not " +
            "particularly interested in the statistic and had no interest in " +
            "investigating the advertised bet protection. I do not follow any of " +
            "the accounts shown.",

    remark: "Happy Halloween. I was enjoying the evening and remembered I still " +
            "had a capture to take. The first post was a fun fact, and that was " +
            "about the extent of my reaction. Despite the sirens and the words " +
            "CRAZY STAT, I did not feel especially compelled to spend time on " +
            "it. Sometimes the reason I open X is simply to keep this project " +
            "going. Fanatics then offered bet protection, which I have no " +
            "interest in learning more about. With Kalshi supplying the football " +
            "trivia above it, the two posts almost look like a coordinated " +
            "effort, although their placement does not establish any actual " +
            "partnership. What interests me is that a betting company can occupy " +
            "the first slot through sports content while another takes the " +
            "second through an explicit advertisement. Only one of those two " +
            "posts is labeled Ad. In October I logged an exception where a " +
            "gambling advertisement arrived as the first item; this is the " +
            "quieter version of the same thing, where the first item is a " +
            "betting company writing about football. The commercial presence " +
            "extends beyond the post that admits to being commercial. I was busy " +
            "giving out candy; they were still trying to get me to put money down."
  },
     ,{
    id:    "068",
    week:  10,
    date:  "2026-11-01",
    time:  "11:58",
    title: "An Entirely Unbiased Take",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-068.png",
    alt:   "An X For You feed shows an Al Jazeera 'Listen Live' banner. EiF criticizes a penalty decision, stating that there was no shirt pull, clear contact or clipping of legs. The post quotes another account's football video, showing players in maroon and in white and green kits near the ball. The heart beneath the post is pink. Below, a Kalshi advertisement reads 'Trade on Crypto markets with Kalshi. Live across the U.S.,' with partially visible promotional graphics.",
    tags:  ["real-madrid", "football-rivalry", "borrowed-frame", "kalshi", "the-second-item", "always-live", "liked-before-capture", "rule-break", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Two minutes left in my capture window, and just enough time for some " +
             "entirely unbiased commentary about Real Madrid.",

    pins: [
      { x: 60, y: 30.6, label: "FRAMING",      text: "The verdict arrives before the footage" },
      { x: 89, y: 44.5, label: "SOURCE",       text: "Someone else's clip becomes evidence for the argument" },
      { x:  7, y: 69,   label: "INTERACTION",  text: "The pink heart records that I agreed before I captured" },
      { x: 60, y: 79,   label: "SURROUNDINGS", text: "The familiar advertiser returns with a different market" }
    ],

    record: "On November 1, 2026, at 11:58 a.m., I took this screenshot while " +
            "hanging out at my girlfriend's house, two minutes before my capture " +
            "window closed. The first post criticized a penalty decision " +
            "involving Real Madrid. The screenshot shows the post already liked, " +
            "which breaks my capture-before-interaction rule. A Kalshi " +
            "advertisement for crypto trading appeared below it. I do not follow " +
            "any of the accounts shown.",

    remark: "Real Madrid benefiting from a questionable decision? Naturally, I " +
            "arrived with a completely open mind. As a Barcelona fan, this is " +
            "exactly the kind of post that gives my rivalry somewhere to go. My " +
            "instinct is to call it another robbery, but that is my fan " +
            "reaction, not something this screenshot proves. The still frame " +
            "cannot settle whether the decision was right, and the caption " +
            "supplies a confident judgment before the clip even begins, which is " +
            "a judgment I was already inclined to agree with. The pink heart " +
            "makes this capture worth flagging. Whatever my usual " +
            "screenshot-before-interaction rule, the image records that I had " +
            "already liked this one, so my reaction is part of the frame rather " +
            "than something I brought to it afterward. That is the second time " +
            "this has happened in the collection, and both times I only noticed " +
            "when I looked at the screenshot. I barely made the capture window, " +
            "but apparently there was still time to endorse some Real Madrid " +
            "criticism. Kalshi then offered its services in the usual spot, this " +
            "time advertising crypto markets rather than a bet on the match. " +
            "Different subject, familiar invitation."
  },
     ,{
    id:    "069",
    week:  11,
    date:  "2026-11-02",
    time:  "08:55",
    title: "The Race Ends, the Arguments Don't",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-069.png",
    alt:   "An X For You feed shows an Al Jazeera 'Listen Live' banner. Cam37 writes 'I give up' above a quoted BenSxr post asking why Verstappen received no penalty and tagging the FIA, Formula 1 and the Mexico Grand Prix. The attached photograph shows a Red Bull Formula 1 car beside painted grid markings. Below is a partially visible FOX One advertisement promoting election coverage with Bret Baier and Martha MacCallum.",
    tags:  ["formula-1", "max-verstappen", "fandom", "borrowed-frame", "fox-one", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "The race is over, but apparently we still need to hand out " +
             "penalties. Let me finish my coffee first.",

    pins: [
      { x: 60, y: 28.5, label: "RESPONSE",     text: "Frustration becomes the introduction to someone else's complaint" },
      { x: 75, y: 32.6, label: "FRAMING",      text: "A question implies that an infringement went unpunished" },
      { x: 30, y: 52,   label: "EVIDENCE",     text: "One photograph is asked to carry the whole argument" },
      { x:  7, y: 87.5, label: "SURROUNDINGS", text: "Election coverage takes the slot the betting ads usually hold" }
    ],

    record: "On November 2, 2026, at 8:55 a.m., I took this screenshot while " +
            "having my coffee, the morning after a race. The first post quoted a " +
            "complaint about Max Verstappen not receiving a penalty. I regarded " +
            "it as a nonissue. A FOX One advertisement for election coverage " +
            "appeared below it, and no gambling advertisement was visible. I do " +
            "not follow any of the accounts shown.",

    remark: "It is not a race weekend without a little controversy, and " +
            "apparently that extends into Monday morning. Verstappen is my " +
            "favorite driver, so a post questioning why he escaped a penalty was " +
            "always going to catch my attention. My reaction was that the poster " +
            "did not understand what would actually warrant one. I saw a " +
            "nonissue being presented as another reason to complain, though a " +
            "single photograph cannot settle that either way. Yesterday's " +
            "capture gave me a refereeing complaint about Real Madrid that I was " +
            "happy to agree with. Today the complaint targets someone I support, " +
            "and I am immediately skeptical. That does not make the two " +
            "situations equivalent, but it does make my own loyalties part of " +
            "how I encounter them, and the two captures sit one day apart in " +
            "this archive so the comparison is hard to avoid. Both posts arrive " +
            "with someone else's verdict already attached. Below this one the " +
            "advertiser changes: FOX One takes the space where I have grown " +
            "accustomed to seeing Kalshi, offering election coverage instead."
  },
     ,{
    id:    "070",
    week:  11,
    date:  "2026-11-03",
    time:  "22:27",
    title: "New Results, Same Giannis",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-070.png",
    alt:   "An X For You feed displays a '2026 Midterm Elections' live banner. Aaron Rupar writes 'checking in on how Fox is trying to spin things' above a Fox News video frame showing House and Senate seat counts and partial Michigan governor results. Below, a Giannis Antetokounmpo advertisement reads 'New team, same Giannis' and tags Kalshi. Its basketball video sits above an app installation card labeled 'Kalshi: Trade Sports & Events.'",
    tags:  ["elections", "media-framing", "borrowed-frame", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   false,

    preview: "Election night brings a new scoreboard. Giannis and Kalshi stick " +
             "with their usual pitch.",

    pins: [
      { x: 74, y: 20.6, label: "SURROUNDINGS", text: "Election coverage takes over the live banner" },
      { x: 90, y: 28,   label: "FRAMING",      text: "The caption tells me to watch for spin before the clip plays" },
      { x:  7, y: 40,   label: "EVIDENCE",     text: "A partial count becomes the backdrop for commentary" },
      { x:  7, y: 87,   label: "INVITATION",   text: "The familiar celebrity pitch leads straight to an install button" }
    ],

    record: "On November 3, 2026, at 10:27 p.m., I took this screenshot on " +
            "election night. I was amused by what I read as Fox News struggling " +
            "to frame results that looked favorable to Democrats. The first post " +
            "was Aaron Rupar's commentary accompanying a Fox clip. A Giannis " +
            "Antetokounmpo advertisement for Kalshi followed it. I do not follow " +
            "any of the accounts shown.",

    remark: "Ah, election night in America. What I was seeing felt like a blue " +
            "wave, and watching Fox try to explain it was entertaining. Rupar's " +
            "caption already frames the clip as an exercise in spin, so it " +
            "arrives with an interpretation I am happy to entertain, and I " +
            "should be honest that I accepted it before watching anything. My " +
            "reaction was that I was watching a meltdown, though a still frame " +
            "of a results board cannot establish a broadcast's tone, and the " +
            "numbers on screen are partial counts rather than outcomes. I am " +
            "sure they would soon return to the truly pressing issues, like " +
            "policing bathrooms and arguing about who belongs in women's sports. " +
            "In case it needs spelling out, that is sarcasm. The last capture " +
            "had FOX One paying to promote its election coverage. Here, Fox " +
            "reaches me through someone making fun of that coverage. The source " +
            "is familiar; the reason I am being invited to watch has changed. " +
            "Kalshi, meanwhile, keeps its approach remarkably consistent. The " +
            "election banner and the results make this frame specific to one " +
            "night, while the Giannis advertisement could have come straight " +
            "from several earlier captures. It almost feels like an invitation " +
            "to celebrate by putting money down, although nothing in the " +
            "advertisement mentions the election. I am good."
  },
     ,{
    id:    "071",
    week:  11,
    date:  "2026-11-04",
    time:  "08:45",
    title: "Everyone's Fault but Mine",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-071.png",
    alt:   "An X For You feed displays a '2026 Midterm Elections' live banner. Trey the Explainer comments on Trump's tone and quotes an Acyn post reporting remarks about election losses and not feeling guilty. The embedded Fox News video frame shows the White House at night, House and Senate seat graphics, partial Idaho governor results, and the headline 'Trump: I can work with Democrats on many things.' Below is a Kalshi advertisement promoting sports trading, with a partially visible '2027 NFL Champion' market.",
    tags:  ["elections", "accountability", "borrowed-frame", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Take credit before the vote, create distance afterward. No Giannis " +
             "this morning, but Kalshi still clocked in.",

    pins: [
      { x: 60, y: 32,   label: "FRAMING",      text: "The reaction tells me to hear defeat in his voice" },
      { x: 55, y: 43.4, label: "RESPONSE",     text: "The excerpt chosen for me ends on not feeling guilty" },
      { x: 30, y: 55.5, label: "CONTRAST",     text: "The broadcast's own headline selects a different sentence" },
      { x:  7, y: 78.5, label: "SURROUNDINGS", text: "The celebrity is gone; the advertiser keeps its position" }
    ],

    record: "On November 4, 2026, at 8:45 a.m., I took this screenshot while " +
            "having coffee before work, the morning after the election. The " +
            "first post was Trey the Explainer's reaction to an Acyn post " +
            "carrying remarks from a Trump appearance on Fox News. I read the " +
            "response as avoiding accountability for the results. A Kalshi " +
            "sports trading advertisement followed it. I do not follow any of " +
            "the accounts shown.",

    remark: "The election-night commentary carried straight into my morning " +
            "coffee. My reaction was that Trump was happy to make the election " +
            "about himself beforehand and much less interested in owning the " +
            "outcome. The message I remember was to vote as though he were on " +
            "the ballot, although that is my recollection and not something " +
            "this frame shows. Given how I understood the results, it might not " +
            "have been his best pitch. What stands out in the screenshot is how " +
            "each account hands me a different way to read the same appearance. " +
            "Fox's own headline emphasizes working with Democrats. Acyn selects " +
            "the line about not feeling guilty. Trey presents the tone as " +
            "evidence that he knows he has lost. Three choices about what " +
            "deserves my attention, made before I arrived, and the one at the " +
            "top matches the reading I was already inclined toward. I never " +
            "heard the audio, so the tone I am agreeing about is one I have " +
            "only been told about. Kalshi returns beneath all of it, this time " +
            "without Giannis. The familiar face is gone; the offer remains. " +
            "After a night of watching political winners and losers, apparently " +
            "I could start putting money on sporting ones. I will stick with my " +
            "coffee."
  },
     ,{
    id:    "072",
    week:  11,
    date:  "2026-11-05",
    time:  "21:17",
    title: "Earn My Attention Back",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-072.png",
    alt:   "An X For You feed shows a Bruins versus Penguins live game banner beside a partially visible Flyers versus Rangers tile. A large NHL Gametime promotion displays a hockey rink interface with Feed, Stats, Plays, Chat and Odds tabs, the headline 'Every NHL game. Live on X.', a description of live updates and discussion features, and an 'Enter the hub' button. Below, Mike Quinn criticizes international games above a partially visible photograph of a locker room.",
    tags:  ["nhl", "fandom", "platform-promotion", "always-live", "thread"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "The Rangers have to earn my attention back. Apparently X would like " +
             "to help them try.",

    pins: [
      { x: 50, y: 20.2, label: "SURROUNDINGS", text: "Hockey already occupies the space above the feed" },
      { x: 72.5, y: 44.3, label: "ODDS",       text: "The platform's own hub carries a tab for odds" },
      { x: 93, y: 52.3, label: "PROMOTION",    text: "X gives its own product the first position" },
      { x: 50, y: 60.7, label: "INVITATION",   text: "Following the sport becomes a reason to stay on the platform" },
      { x: 90, y: 74,   label: "NEXT POST",    text: "More sports, and not much more interest from me" }
    ],

    record: "On November 5, 2026, at 9:17 p.m., I took this screenshot while " +
            "relaxing with my girlfriend. The first item was a promotion for NHL " +
            "Gametime on X, followed by a post about international games and a " +
            "locker room. I do not follow the NHL particularly closely these " +
            "days, despite being a Rangers fan. Neither item interested me much. " +
            "No advertisement from an outside brand appeared in this frame. I do " +
            "not follow any of the accounts shown.",

    remark: "This was a new sight for me. Instead of an account's post followed " +
            "by an advertiser, the first thing in my feed was X promoting " +
            "something of its own. The card offers live updates, stats, " +
            "highlights and chat, giving me several reasons to enter its hockey " +
            "hub. Apparently being on X already is not enough; there is another " +
            "part of X I should be spending time in. It carries no Ad label and " +
            "no account header, which is worth saying out loud: the one item " +
            "here selling me something is the only one that does not have to " +
            "say so. The tabs inside that mockup read Feed, Stats, Plays, Chat " +
            "and Odds. After seventy days of logging a betting invitation " +
            "underneath the first post, here it is inside the platform's own " +
            "product instead. Do not let the hockey banners fool you, though. I " +
            "am a bit of a disenfranchised Rangers fan, and they have to earn my " +
            "attention back. Maybe this was an attempt to pull me toward hockey, " +
            "but the screenshot cannot tell me why the promotion appeared. What " +
            "it does show is hockey occupying both the live banner and most of " +
            "the feed before I reach an actual account's post. The locker-room " +
            "discussion below did not do much for me either. Sports are usually " +
            "a reliable way to get my attention, but that does not mean every " +
            "sports post will land. Tonight I was fine hanging out with my " +
            "girlfriend."
  },
     ,{
    id:    "073",
    week:  11,
    date:  "2026-11-06",
    time:  "08:21",
    title: "Coffee With a Side of Fetterman",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-073.png",
    alt:   "An X For You feed displays a Manchester United live press-conference banner. A HOT SPOT post claims that Jon Stewart reminded John Fetterman he represents the United States rather than Israel. Its embedded video shows Fetterman seated in an office with both hands raised, with The Weekly Show branding in the corner and a HOT SPOT attribution across the lower left. Below is a Kalshi advertisement promoting a perpetuals exchange, with the text 'More Exposure Starts With One Slider' and a partially visible Bitcoin trading graphic.",
    tags:  ["john-fetterman", "political-framing", "borrowed-frame", "kalshi", "the-second-item", "always-live", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Friday morning coffee and John Fetterman. One of those things was " +
             "welcome.",

    pins: [
      { x: 88, y: 20.5, label: "SURROUNDINGS", text: "An unrelated live event competes for attention above the post" },
      { x:  7, y: 31.5, label: "FRAMING",      text: "The caption delivers its verdict before the clip can play" },
      { x: 22, y: 50,   label: "SOURCE",       text: "A show's interview, selected and captioned by a third account" },
      { x:  7, y: 69,   label: "INVITATION",   text: "Political frustration sits directly above another financial pitch" }
    ],

    record: "On November 6, 2026, at 8:21 a.m., I took this screenshot while " +
            "having my morning coffee. The first post was from HOT SPOT, " +
            "carrying a clip of John Fetterman from Jon Stewart's interview " +
            "program. It brought up my frustration with what I read as " +
            "Fetterman's priorities. A Kalshi advertisement promoting perpetuals " +
            "trading appeared directly below. I do not follow any of the " +
            "accounts shown.",

    remark: "Fetterman was not exactly who I wanted joining me for coffee. My " +
            "reaction was that a United States senator seemed more invested in " +
            "advocating for another country than in representing the people who " +
            "elected him. That is my opinion of his record, not something this " +
            "frame establishes. He is one of those politicians whose appeal I " +
            "have a hard time understanding, one of many these days. What the " +
            "screenshot does establish is the order things reached me in. The " +
            "caption gives me its interpretation before I get anywhere near the " +
            "video, and the video itself is a muted still. HOT SPOT presents the " +
            "exchange as Stewart reminding Fetterman whom he represents, which " +
            "lines up with the opinion I already held. That is worth saying " +
            "plainly: I am looking at an excerpt chosen by one account, from a " +
            "programme made by another, and the framing did not have to work " +
            "very hard to get me on board. I never heard a word of it. Below it, " +
            "Kalshi returns promising more exposure. At this point I have had " +
            "plenty of exposure to Kalshi. The political figures change, the " +
            "topics change, and the advertiser keeps showing up. This offer is " +
            "about crypto trading rather than sports, but it still occupies the " +
            "same familiar spot beneath whatever has caught my attention that " +
            "morning."
  },
     ,{
    id:    "074",
    week:  11,
    date:  "2026-11-07",
    time:  "20:24",
    title: "Even Kalshi Took the Night Off",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-074.png",
    alt:   "An X For You feed shows a Knicks versus Cavaliers live game banner beside a partially visible hockey tile. Antidepressant Content asks viewers to imagine discovering a warm bed after a lifetime of seeking shelter. It quotes its own older post, dated October 18, 2025, describing a rescue cat's first comfortable bed. The video frame shows a cat beside a round padded bed inside a wire enclosure. A FOX One post promoting news coverage is partially visible below.",
    tags:  ["cats", "comfort", "recirculation", "fox-one", "always-live", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "A soft bed, a little cat, and no Kalshi. Saturday night was looking " +
             "pretty good.",

    pins: [
      { x: 87, y: 32.6, label: "FRAMING",      text: "The caption asks me to imagine the comfort before I see it" },
      { x:  7, y: 37,   label: "SOURCE",       text: "The account quotes itself, from more than a year ago" },
      { x: 58, y: 63,   label: "FOREGROUND",   text: "Something small becomes the whole attraction" },
      { x:  7, y: 84.4, label: "SURROUNDINGS", text: "The invitation to follow the news waits below the break from it" }
    ],

    record: "On November 7, 2026, at 8:24 p.m., I took this screenshot while " +
            "relaxing at home. The first post was from Antidepressant Content, " +
            "quoting its own older video post about a rescue cat experiencing a " +
            "comfortable bed for the first time. I found it heartwarming and " +
            "welcomed the break from my usual feed. A FOX One post appeared " +
            "below rather than a gambling advertisement. I do not follow any of " +
            "the accounts shown.",

    remark: "I guess X thought I was due for a break. Nothing like a small cat " +
            "discovering comfort to warm the heart. After so much politics, " +
            "sports controversy and repeated trading offers, I was happy to have " +
            "something this simple at the top of my feed. No opinion to defend, " +
            "no rival to laugh at. Just a cat and a bed. The caption still does " +
            "some of the work, though. It asks me to imagine a whole life spent " +
            "looking for shelter before finally finding somewhere soft, and that " +
            "story is what gives the video its meaning. The screenshot cannot " +
            "establish the cat's history; the caption supplies it, exactly as " +
            "other captions this week supplied a verdict on a penalty or a " +
            "senator. The difference is that this time I did not mind. The date " +
            "on the quoted post is October 18, 2025, which makes this a " +
            "thirteen-month-old video brought back around by the same account. " +
            "Something does not have to be new to be welcome, and apparently it " +
            "does not have to be new to reach the top of my feed either. Even " +
            "Kalshi took the night off. FOX One occupies the next spot with an " +
            "invitation to stay connected to breaking news, so the escape only " +
            "extends so far down the screen. Still, I appreciated the moment. " +
            "Sometimes a capture can just record that my feed showed me " +
            "something nice."
  },
     ,{
    id:    "075",
    week:  11,
    date:  "2026-11-08",
    time:  "11:44",
    title: "I Was That Kid",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-075.png",
    alt:   "An X For You feed with no live banner above the first post. A RamenRetro post questions why an iCarly episode references Seinfeld. The embedded video frame shows characters seated around a diner table. Below is a labeled Kalshi advertisement reading 'Trade on Sports with Kalshi. Live across the U.S.' Its video preview displays a 2027 NFL Champion market with the LA Rams at 19 percent and Seattle at 8 percent.",
    tags:  ["icarly", "seinfeld", "nostalgia", "kalshi", "the-second-item", "thread"],
    demand:   "amuse",
    obscured: false,
    cutOff:   true,

    preview: "'Which kid was gonna get this reference?' Probably me. Somehow I " +
             "still forgot this episode existed.",

    pins: [
      { x: 89, y: 25.5, label: "FRAMING",      text: "The poster doubts the reference ever had an audience" },
      { x: 25, y: 44,   label: "FOREGROUND",   text: "Two parts of my childhood meet in one scene" },
      { x:  7, y: 61.5, label: "SURROUNDINGS", text: "Yesterday's absence becomes today's familiar return" },
      { x: 78, y: 69.5, label: "INVITATION",   text: "A sitcom memory gives way to a sports prediction" },
      { x: 68, y: 78.6, label: "ODDS",         text: "The offer now prices two teams, and one of them is mine" }
    ],

    record: "On November 8, 2026, at 11:44 a.m., I took this screenshot while " +
            "hanging out after breakfast. The first post carried an iCarly clip " +
            "that the poster described as a Seinfeld reference. I grew up " +
            "watching both shows and still watch Seinfeld regularly, although I " +
            "could not remember this particular iCarly episode. I found the clip " +
            "hilarious. A Kalshi sports trading advertisement appeared " +
            "underneath. No live banner was present above the feed.",

    remark: "The poster asks which kid was going to understand this reference. " +
            "Well, I watched plenty of iCarly and Seinfeld growing up, so I " +
            "suppose I was part of that audience. I still watch a lot of " +
            "Seinfeld today. A little less iCarly. Somehow I could not remember " +
            "this episode, which made the spoof a nice surprise. As for why " +
            "iCarly suddenly turned into Seinfeld, that show was always a bit " +
            "random, and I do not need much more explanation than that to enjoy " +
            "two parts of my childhood showing up together on a Sunday morning. " +
            "This is another capture where the appeal comes from something I " +
            "brought to the screen rather than something the post supplied. " +
            "Someone who watched neither show would scroll straight past it. " +
            "The post is new to my morning even though the footage is not. " +
            "Kalshi is back from its one-night break. Yesterday I got a cat and " +
            "no offer; today I get a sitcom memory followed by an invitation to " +
            "trade on sports. What is different is the creative itself. For most " +
            "of this project the advertisement sold me a brand or a feature. " +
            "This one shows a market with prices on it: the Rams at nineteen " +
            "percent, Seattle at eight. I am a Seahawks fan, so one of the two " +
            "teams quoted to me is my own. I cannot tell from a screenshot " +
            "whether that is a coincidence or a choice, and I am not going to " +
            "pretend otherwise, but it is the first time the second item has put " +
            "a number on something I actually care about. Also worth noting: no " +
            "live banner today, the second time it has been missing entirely."
  },
     ,{
    id:    "076",
    week:  12,
    date:  "2026-11-09",
    time:  "10:19",
    title: "I Had Cowboys to Get Back To",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-076.png",
    alt:   "An X For You feed displays a red Al Jazeera 'Listen Live' banner beside a second live tile. A post from an account labeled 'Fan account' praises SNL's political comedy and quotes another account calling a recurring segment its best version yet. The embedded video shows a suited presenter seated before a world map, with Saturday Night Live attribution across the lower left. Below, a labeled Temu advertisement promotes sporting essentials and gym machines, featuring a muscular green character.",
    tags:  ["snl", "political-humor", "borrowed-frame", "temu", "fitness", "always-live", "account-label", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I came for my capture, not another round of politics. Temu " +
             "apparently thought I came for a workout.",

    pins: [
      { x: 88, y: 27.7, label: "LABEL",        text: "The account states what it is, in small grey type" },
      { x: 60, y: 33,   label: "FRAMING",      text: "Political comedy is presented as something I should not miss" },
      { x: 65, y: 41.6, label: "ENDORSEMENT",  text: "Someone else's enthusiasm arrives before the joke does" },
      { x: 70, y: 61,   label: "SOURCE",       text: "A network's sketch, carried here by two strangers" },
      { x: 80, y: 75.4, label: "SURROUNDINGS", text: "A different advertiser takes the familiar second position" }
    ],

    record: "On November 9, 2026, at 10:19 a.m., I took this screenshot while " +
            "having coffee and playing Red Dead Redemption 2. I opened X " +
            "specifically to get my capture and did not watch the SNL video. I " +
            "was trying to take a break from politics for a few days. A Temu " +
            "advertisement for gym equipment appeared below the first post. I do " +
            "not follow any of the accounts shown.",

    remark: "I was perfectly happy with my coffee and Red Dead Redemption 2. I " +
            "needed my capture, but I was not particularly interested in letting " +
            "politics join the morning. Even in the form of an SNL joke, it was " +
            "a subject I wanted a few days away from, so I left whatever they " +
            "were doing to my imagination. Both captions work to make the clip " +
            "sound worth watching. One says SNL is back in the big leagues; the " +
            "other calls this the best version of a recurring bit. Maybe it was " +
            "hilarious. I would not know. What interests me is that something I " +
            "might enjoy on another day still was not enough to pull me in. My " +
            "mood and what I was already doing mattered more than the " +
            "recommendation, which is the opposite of what happened yesterday " +
            "with a sitcom I did want. The account carries a Fan account label " +
            "beneath its name, the third time one of those has appeared in this " +
            "collection, and once again the disclosure survives in the original " +
            "post rather than in anything that travels from it. Temu took over " +
            "the advertising slot with gym equipment. I do not know whether my " +
            "feed was trying to tell me something. I know I need to work out " +
            "more often, but opening X for a screenshot hardly feels like asking " +
            "for a personal trainer. For the moment, I had cowboys to get back " +
            "to."
  },
     ,{
    id:    "077",
    week:  12,
    date:  "2026-11-10",
    time:  "18:04",
    title: "At Least Someone Can Commit",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-077.png",
    alt:   "An X For You feed shows an active green hotspot indicator in the status bar and a red 'Listen Live' banner. A DiscussingFilm post claims James Gunn was writing a third Superman film before being replaced at DC Studios, followed by partially visible plans for a trilogy and a possible Justice League team-up. Attached images show Superman beside an armored comic-book character and a DC Studios logo. Below is a partially visible Kalshi advertisement promoting a perpetuals exchange.",
    tags:  ["dc-studios", "james-gunn", "fandom", "kalshi", "the-second-item", "always-live", "status-bar", "thread"],
    demand:   "provoke",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "DC apparently struggles with commitment. Between me building this " +
             "website through a hotspot and Kalshi showing up again, neither of " +
             "us has that problem.",

    pins: [
      { x: 50, y: 3.2,  label: "OUTSIDE THE FRAME", text: "The green indicator is this website being built, mid-capture" },
      { x: 60, y: 32.6, label: "FRAMING",           text: "The news leads with the plans that may now go unmade" },
      { x: 75, y: 38.4, label: "POSSIBILITY",       text: "An imagined future gives me something to be disappointed about" },
      { x: 65, y: 83.4, label: "SURROUNDINGS",      text: "Another offer from an advertiser that keeps coming back" }
    ],

    record: "On November 10, 2026, at 6:04 p.m., I took this screenshot while " +
            "working on this website on the go. My phone's hotspot was " +
            "connected to my MacBook, which is what the green indicator at the " +
            "top of the screen shows. The first post was from DiscussingFilm, an " +
            "account I follow, reporting that James Gunn had been replaced as " +
            "head of DC Studios despite plans for more Superman films. A Kalshi " +
            "advertisement appeared below.",

    remark: "My investment in this version of DC mostly comes from Superman and " +
            "Peacemaker, both of which I enjoyed. Reading this left me wondering " +
            "why the studio would pull everything apart when there were things " +
            "worth building on. My understanding was that Supergirl had " +
            "disappointed while Lanterns was doing well, so abandoning the " +
            "larger direction felt premature, though none of that context is in " +
            "the post. I brought it with me. The post makes the frustration " +
            "stronger by describing what might have come next. A Superman " +
            "trilogy, a possible Justice League team-up: suddenly I am " +
            "disappointed about films that were never made and may never be. " +
            "Those are possibilities the post reports, not events, and they " +
            "still carry an emotional pull. Meanwhile the hotspot indicator " +
            "records something the feed itself cannot explain. I was using my " +
            "phone to connect my MacBook so I could work on the very website " +
            "this screenshot would end up inside. The capture rule is to keep " +
            "the whole screen because what surrounds a post is also something " +
            "the platform decided I should see; this time the whole screen " +
            "caught the archive making itself. Cannot knock that kind of " +
            "commitment. Speaking of commitment, there is Kalshi. Maybe it is " +
            "practicing rejection therapy. Good for it."
  },
     ,{
    id:    "078",
    week:  12,
    date:  "2026-11-11",
    time:  "08:48",
    title: "Didn't Hook Audiences? It Hooked Me.",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-078.png",
    alt:   "An X For You feed with no live banner above the first post. An Ocam post criticizes the producer David Ellison in strong personal terms, accompanied by screenshots of his biography and a grid of films listed under his producer credits. The post quotes a Variety headline stating that James Gunn and Peter Safran spent heavily, lost money and failed to hook audiences before their reported DC Studios exit. Below is a partially visible Google Cloud advertisement promoting Gemini across work apps.",
    tags:  ["dc-studios", "superhero-fatigue", "media-framing", "borrowed-frame", "google-cloud", "thread"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Apparently Superman did not hook audiences. As someone who barely " +
             "cares about superhero movies anymore, I would like to offer a " +
             "counterpoint.",

    pins: [
      { x: 94, y: 29.5, label: "FRAMING",      text: "Yesterday's disappointment is given a person to blame" },
      { x:  7, y: 46,   label: "EVIDENCE",     text: "A filmography is offered as proof of whose taste to trust" },
      { x: 75, y: 66,   label: "SOURCE",       text: "A trade headline, reaching me inside someone's disagreement with it" },
      { x:  7, y: 87.5, label: "SURROUNDINGS", text: "Another company takes the advertising slot" }
    ],

    record: "On November 11, 2026, at 8:48 a.m., I took this screenshot while " +
            "having coffee before work. The first post criticized the producer " +
            "David Ellison and quoted a Variety headline about James Gunn and " +
            "Peter Safran's reported departure from DC Studios. It continued the " +
            "subject of my previous capture. I enjoyed Superman and disagreed " +
            "with the suggestion that it had failed to connect with viewers like " +
            "me. A Google Cloud advertisement appeared below. No live banner was " +
            "present. I do not follow any of the accounts shown.",

    remark: "Here is a follow-up to yesterday's capture. The poster did not hold " +
            "back, and looking at the filmography they attached, I cannot say I " +
            "disagree with the criticism of Ellison's taste in films. The post " +
            "also goes a good deal further than that about him personally. I am " +
            "recording that it did rather than joining in. Yesterday's post left " +
            "me frustrated about DC's direction; today's gives that frustration " +
            "a name to attach itself to. The part that sticks with me is the " +
            "phrase about not hooking audiences. Superman hooked me, and I am " +
            "someone who has mostly checked out of superhero films. Marvel has " +
            "felt like slop to me since Endgame and I am not holding out much " +
            "hope for the next Avengers. Superman actually made me interested " +
            "again. One viewer does not settle a financial argument, and I " +
            "cannot check the money from a headline, but I am a counterexample " +
            "to the sentence being used to justify the decision, and I am the " +
            "one person in this frame whose response I can actually verify. The " +
            "attached filmography also changes how I meet the headline. Before I " +
            "reach Variety's account of what happened, I have already been " +
            "invited to judge the judgment of the man the poster holds " +
            "responsible. Another layer of commentary, arriving ahead of the " +
            "reporting, and lining up neatly with how I already felt. Below it, " +
            "Google Cloud takes Kalshi's usual place and offers to help me get " +
            "answers across my work apps. At least nobody is asking me to put " +
            "money on DC figuring itself out."
  },
     ,{
    id:    "079",
    week:  12,
    date:  "2026-11-12",
    time:  "22:25",
    title: "Tonight's Dreams, Sponsored by Leonida",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-079.png",
    alt:   "An X For You feed with no live banner, showing an Apple TV activity indicator with a South Park thumbnail in the status bar. Ben posts enthusiastically about airports on a colorful illustrated map labeled 'Leonida,' 'Vice City' and 'The Goodtime State.' The map includes roads, waterways, urban areas and cartoon wildlife around its edges. Below is a partially visible Kalshi advertisement promoting a perpetuals exchange.",
    tags:  ["gta-6", "anticipation", "fandom", "kalshi", "the-second-item", "status-bar", "thread"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I remembered my capture right before bed. Apparently I will be " +
             "mentally exploring Leonida instead of counting sheep.",

    pins: [
      { x: 50, y: 3.2,  label: "OUTSIDE THE FRAME", text: "What I was watching before I opened the app" },
      { x:  7, y: 24.5, label: "FRAMING",           text: "Someone else's excitement tells me what to look for" },
      { x: 50, y: 55,   label: "FOREGROUND",        text: "A place I have never been already has my attention" },
      { x: 65, y: 84,   label: "SURROUNDINGS",      text: "One familiar offer, following a completely different anticipation" }
    ],

    record: "On November 12, 2026, at 10:25 p.m., I took this screenshot after " +
            "remembering I needed my capture before going to sleep. I had been " +
            "watching South Park, which is what the Apple TV indicator at the " +
            "top shows. I was anticipating GTA 6 arriving in a week, and the " +
            "post's map of Leonida added to my excitement. A Kalshi " +
            "advertisement appeared below. No live banner was present. I do not " +
            "follow any of the accounts shown.",

    remark: "A week away, and the anticipation was killing me. I opened X to get " +
            "my capture before bed and suddenly had a whole map to look over and " +
            "imagine exploring. I have been waiting so long to get into Leonida " +
            "that something like this does not need much of a pitch. I agree " +
            "with Ben: this is going to be insane. His caption points " +
            "specifically at the airports, which turns a picture into a prompt. " +
            "That is what catches me. Roads, cities and stretches of open space " +
            "become places I am already picturing myself in, and I have not " +
            "played a second of it. The screenshot cannot establish where this " +
            "map came from or whether it is official, and it did not occur to me " +
            "to ask at the time. Back in October I logged a capture about " +
            "Rockstar's mission design where I said I trust those developers " +
            "with my life. Tonight a map I cannot source had me planning trips. " +
            "That is the same enthusiasm doing the same work, a month apart. " +
            "South Park was my entertainment before opening the app; GTA took " +
            "over the last part of the night. This is one of those captures " +
            "where the feed gave me exactly what I was happy to see. Kalshi came " +
            "back for more rejection underneath. My enthusiasm for one thing on " +
            "the screen clearly does not extend to everything else on it. I have " +
            "got plans for Leonida. The trading offer can stay right where it is."
  },
     ,{
    id:    "080",
    week:  12,
    date:  "2026-11-13",
    time:  "08:32",
    title: "I'll Say No for $50,000",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-080.png",
    alt:   "An X For You feed with no live banner. Average Black DC Enjoyer compares Ebenezer's reception with Supergirl and adds the hashtag Letsshootfor40. The post quotes DiscussingFilm reporting a 50 percent Rotten Tomatoes score for Ebenezer, starring Johnny Depp. Attached images show Depp as Scrooge and a Rotten Tomatoes page displaying 50 percent from 68 reviews. Below is a partially visible Starlink advertisement promoting portable internet with the slogan 'Get lost. Stay connected.'",
    tags:  ["skydance", "film-criticism", "fandom", "borrowed-frame", "starlink", "thread"],
    demand:   "amuse",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "Someone gets paid millions to approve these movies. I would take " +
             "$50,000 to sit in the meeting and say no.",

    pins: [
      { x: 60, y: 25.1, label: "FRAMING",      text: "A film's reception becomes ammunition in a different argument" },
      { x: 92, y: 29.5, label: "SOURCE",       text: "An account I follow reaches me through one I do not" },
      { x:  7, y: 55,   label: "EVIDENCE",     text: "A critics' score gives the mockery something concrete to point at" },
      { x: 50, y: 80.4, label: "SURROUNDINGS", text: "The advertiser changes; the invitation to stay connected does not" }
    ],

    record: "On November 13, 2026, at 8:32 a.m., I took this screenshot while " +
            "having my morning coffee. The first post quoted DiscussingFilm's " +
            "report about Ebenezer's Rotten Tomatoes score and compared it with " +
            "Supergirl. It brought me back to the criticism of Skydance " +
            "appearing in my recent captures. A Starlink advertisement followed. " +
            "No live banner was present. Of the accounts shown I follow only " +
            "DiscussingFilm, which is not the account that posted this.",

    remark: "The hate train rolls on. After the posts about James Gunn and " +
            "Skydance's judgment, this felt like another reason to question who " +
            "gets to decide which films are worth making. Someone is being paid " +
            "millions of dollars to sit in a meeting and say we need a " +
            "live-action Ebenezer. I would take a fifty thousand dollar salary " +
            "to sit across from them and say we do not. The comparison with " +
            "Supergirl is what connects this capture to the earlier ones. The " +
            "poster takes a review score and turns it into a challenge to " +
            "Skydance: how does this sit beside the standards being applied to " +
            "DC? Put that way, I understand the frustration. The hashtag goes a " +
            "step further and practically roots for the score to fall, which is " +
            "where criticism turns into a spectator sport. I am enjoying the " +
            "chance to question the studio, though a reported number from 68 " +
            "critics is not the same as watching the film, and I have not. " +
            "Something else here is worth recording. DiscussingFilm is one of " +
            "the few accounts I actually follow, and it did not reach me through " +
            "my following it. It arrived inside a stranger's reaction, already " +
            "framed as evidence for an argument I was not looking for. Whatever " +
            "following an account is supposed to mean, it is not what decides " +
            "how that account gets to me. Starlink takes the advertising spot " +
            "below. Get lost, stay connected. Apparently even getting lost " +
            "should come with reliable access to the next argument."
  },
     ,{
    id:    "081",
    week:  12,
    date:  "2026-11-14",
    time:  "19:05",
    title: "Sold for Thirteen Years",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-081.png",
    alt:   "An X For You feed shows a Michigan versus Oregon banner marked Final. DiscussingFilm claims every GTA 6 NPC is individually designed, citing The Guardian. Attached images show game characters socializing in a bar beside the Grand Theft Auto VI logo. The heart beneath the post is pink. Below, a labeled Kalshi advertisement promotes sports trading and displays a 2027 NFL Champion market with the LA Rams at 19 percent and Seattle at 15 percent.",
    tags:  ["gta-6", "anticipation", "fandom", "kalshi", "the-second-item", "always-live", "liked-before-capture", "rule-break", "thread"],
    demand:   "sell",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "Individually designed NPCs? You had me thirteen years ago. November " +
             "19 cannot come soon enough.",

    pins: [
      { x: 75, y: 30.4, label: "FRAMING",      text: "One detail becomes a promise about an entire world" },
      { x: 60, y: 34.1, label: "SOURCE",       text: "An account passing along a newspaper's reporting" },
      { x:  7, y: 64,   label: "INTERACTION",  text: "The pink heart records that I agreed before I captured" },
      { x:  7, y: 72.6, label: "SURROUNDINGS", text: "Two invitations to spend, meeting very different answers" },
      { x: 68, y: 90.2, label: "ODDS",         text: "Seattle was at 8 percent six days ago. The price moved" }
    ],

    record: "On November 14, 2026, at 7:05 p.m., I took this screenshot after " +
            "dinner. DiscussingFilm, which I follow, posted a claim about " +
            "individually designed NPCs in GTA 6 and attributed it to The " +
            "Guardian. I was counting down to an expected midnight release on " +
            "November 19 and planning to stay up playing. The post is already " +
            "liked in the screenshot, which breaks my capture-before-interaction " +
            "rule. A Kalshi sports trading advertisement appears underneath.",

    remark: "GTA was getting closer and every new detail was making the wait " +
            "harder. Individually designed characters with unique outfits sounds " +
            "like exactly the attention to detail I expect from Rockstar. When " +
            "they release a game I expect them to set a bar everyone else spends " +
            "years trying to reach. My confidence was already there; this just " +
            "gave it fuel. I have been sold on this game for thirteen years, so " +
            "the post did not need to convince me to buy it. It gave me another " +
            "reason to imagine playing it. After the map in capture 079, now I " +
            "am thinking about the people filling that world. The claim is " +
            "attributed to The Guardian and I did not open the article, which is " +
            "becoming a habit worth admitting to. The pink heart makes this a " +
            "visible exception to my capture-before-interaction rule, the third " +
            "in the collection. My approval is already part of the frame. Kalshi " +
            "gets rejected again below, and this time the advertisement is worth " +
            "a closer look. It is the same market I logged on November 8, and " +
            "Seattle has moved from 8 percent to 15. Nothing about the creative " +
            "changed; the number did. For twelve weeks I have been recording " +
            "that this slot keeps asking, and on the two occasions it showed me " +
            "a price, the price was different. Both items on this screen want my " +
            "money. Only one of them is selling something I have wanted since I " +
            "was a teenager, and it does not even need a purchase button to do it."
  },
     ,{
    id:    "082",
    week:  12,
    date:  "2026-11-15",
    time:  "10:37",
    title: "Your Complaint, My Selling Point",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-082.png",
    alt:   "An X For You feed shows a Patriots versus Lions live game banner. Nat writes that polarising details about GTA 6 make the game more appealing, quoting Paul Tassi's Forbes headline about Jason and Lucia's limited crime options at the start. The attached image shows the two game characters on a motorcycle at night. Below, a labeled Novig advertisement offers new users 50 dollars in trade credits, with a partially visible image of a woman holding a football.",
    tags:  ["gta-6", "anticipation", "borrowed-frame", "novig", "the-second-item", "always-live", "thread"],
    demand:   "sell",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Apparently even the divisive features are selling points for me. I " +
             "should probably get my affairs in order before Thursday.",

    pins: [
      { x: 80, y: 30.4, label: "FRAMING",      text: "Someone else turns controversy into reassurance" },
      { x: 60, y: 41.5, label: "SOURCE",       text: "A headline about limits, arriving inside an endorsement" },
      { x: 24, y: 47,   label: "FOREGROUND",   text: "The characters give the anticipation somewhere to go" },
      { x: 60, y: 75.3, label: "SURROUNDINGS", text: "A different brand, making the same familiar offer" }
    ],

    record: "On November 15, 2026, at 10:37 a.m., I took this screenshot on " +
            "Sunday morning. Nat's post quoted a Paul Tassi article about " +
            "limited crime options at the beginning of GTA 6. I agreed with " +
            "Nat's excitement and was thinking of this as my last Sunday before " +
            "the game's expected release. A Novig advertisement appeared below, " +
            "in the slot Kalshi has usually occupied. I do not follow any of the " +
            "accounts shown.",

    remark: "GTA continues to sell itself to someone who needs no further " +
            "convincing. I am in full agreement with Nat. Every supposedly " +
            "polarising detail seems to make this game sound more appealing, " +
            "which at this point feels like it was made for my tastes " +
            "specifically. This connects back to my capture about Rockstar's " +
            "mission design. Restrictions do not bother me when I am interested " +
            "in the story and trust the developers to give those restrictions a " +
            "purpose. The headline emphasises limited options; the wording alone " +
            "does not make me less excited, and Nat's response hands me someone " +
            "already feeling exactly that before I reach the article. Which I " +
            "did not reach. Three captures in a row now where I have accepted a " +
            "report through the person relaying it. I was thinking of this as " +
            "the last Sunday without GTA 6. It is also the last Sunday of the " +
            "twelve weeks. The collection has spent its final stretch preserving " +
            "a countdown as much as a feed: a map, character details, gameplay " +
            "arguments, and my increasingly unreasonable excitement. Kalshi " +
            "takes a break and Novig steps up with fifty dollars in trade " +
            "credits. Different name, same position, same answer. Eighty-two " +
            "mornings and evenings in, the slot beneath the first post is still " +
            "asking, and the only thing that has reliably changed is who is " +
            "doing the asking."
  },
     ,{
    id:    "083",
    week:  13,
    date:  "2026-11-16",
    time:  "09:26",
    title: "A Lifetime of Getting Lost",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-083.png",
    alt:   "An X For You feed with no live banner. A post by dawson praises GTA 6's map size. An attached graphic titled 'How the maps grew' compares maps from GTA III, Vice City, San Andreas, GTA IV, GTA V and GTA VI, with the final panel labeled approximately 151.7 square kilometers and a footnote describing it as provisional. Below, a labeled Starlink advertisement reads 'Access high-speed internet on the go with Starlink. Equipped with a built-in Wi-Fi router,' above a photograph of open farmland.",
    tags:  ["gta-6", "nostalgia", "anticipation", "maps", "starlink", "thread"],
    demand:   "amuse",
    obscured: false,
    cutOff:   true,

    preview: "A trip down memory lane, measured in maps. I am ready to get lost in " +
             "the next one.",

    pins: [
      { x: 60, y: 24,   label: "FRAMING",       text: "Bigger is offered as the reason to be excited" },
      { x: 30, y: 33,   label: "FOREGROUND",    text: "Years of exploration, fitted into one graphic" },
      { x: 75, y: 41.6, label: "QUALIFICATION", text: "The footnote calls the newest panel provisional and the artwork a fan reconstruction" },
      { x:  7, y: 53.8, label: "SURROUNDINGS",  text: "Roaming the real world, sold beneath a virtual one" }
    ],

    record: "On November 16, 2026, at 9:26 a.m., I took this screenshot during " +
            "what I expected to be GTA 6's release week. The first post carried " +
            "a graphic comparing map sizes across the Grand Theft Auto series. " +
            "Seeing the older maps reminded me of the hours I had spent " +
            "exploring them and made me think about the time I would spend in " +
            "Leonida. A Starlink advertisement appeared below. No live banner " +
            "was present.",

    remark: "More GTA 6. At this point in the countdown it was to be expected, " +
            "and I am not complaining. This one felt like a trip down memory " +
            "lane at a glance. Those maps represent hours of playing, wandering " +
            "around and getting familiar with places that only exist inside a " +
            "game. Seeing them lined up makes that history feel surprisingly " +
            "tangible. The graphic wants me to notice how much bigger the next " +
            "map might be. My reaction is more about how much time I have " +
            "already spent in the others: looking backward and forward at once, " +
            "remembering places I know and imagining learning Leonida. What I " +
            "did do this morning, for once, was read the small print. The " +
            "footnote says the GTA VI panel is provisional, that its size is a " +
            "reported estimate, and that the map artwork is a fan " +
            "reconstruction. After three days of taking reports on the word of " +
            "whoever was passing them along, it only took a graphic about " +
            "something I actually care about to make me look at the bottom of " +
            "the image. That says more about me than about the graphic. The " +
            "estimate does not need to be exact for the feeling to land. The " +
            "footnote is what keeps the graphic a comparison rather than a " +
            "fact. Starlink follows with an invitation to roam while staying " +
            "connected. There is something funny about an advertisement showing " +
            "the outdoors sitting underneath a post making me excited to spend " +
            "hours exploring from a chair."
  },
     ,{
    id:         "083a",
    supplement: true,
    date:  "2026-11-16",
    time:  "12:23",
    title: "Giannis Meets a Brick Wall",
    dek:   "An exception, kept outside the count.",
    image: "images/capture-083a.png",
    alt:   "An X For You feed opens with a labeled advertisement from Giannis Antetokounmpo's account reading 'Trade on anything with @Kalshi.' A tall video shows Giannis seated on a couch and gesturing toward the camera. Beneath it is a Kalshi app-install card with a white 'Install' button. The beginning of a BowTiedBrazil post is visible below the advertisement.",
    tags:  ["giannis-antetokounmpo", "kalshi", "the-second-item", "ad-first", "supplementary"],
    demand:   "sell",
    obscured: false,
    cutOff:   true,

    preview: "Giannis looks like he is really trying to get through to me. " +
             "Unfortunately for him, I might as well be a brick wall.",

    pins: [
      { x: 80, y: 21.6, label: "PLACEMENT",    text: "The usual second item takes the lead again" },
      { x:  7, y: 45,   label: "MESSENGER",    text: "A recognizable athlete gives the sales pitch a familiar face" },
      { x: 80, y: 74,   label: "INVITATION",   text: "The pitch moves straight from watching to installing" },
      { x:  7, y: 89.3, label: "SURROUNDINGS", text: "An ordinary account's post comes after the commercial interruption" }
    ],

    record: "On November 16, 2026, at 12:23 p.m., I took this supplementary " +
            "screenshot to document another occurrence of an advertisement " +
            "appearing first in my For You feed. The advertisement appeared " +
            "under Giannis Antetokounmpo's account, with the caption 'Trade on " +
            "anything with @Kalshi.' It occupied most of the screen. I had " +
            "documented an ad appearing first earlier in the project and thought " +
            "the recurrence was worth keeping.",

    remark: "The second item has moved into first place again. That felt worth " +
            "documenting separately, because so much of this project has been " +
            "about the gambling offer waiting beneath whatever initially caught " +
            "my attention. Here, the offer is what greets me. Giannis looks like " +
            "he is really trying to get through to me. He is sitting on a couch, " +
            "gesturing toward the camera, making the pitch feel conversational. " +
            "Meanwhile, I might as well be a brick wall. A different " +
            "presentation and a more prominent position have not changed my " +
            "interest. What changes is how much room the advertisement gets. The " +
            "video and install card fill nearly the entire feed area, leaving " +
            "only the beginning of another post underneath. Kalshi does not need " +
            "me to stop for GTA, politics, or a sports argument first. It has " +
            "the opening spot all to itself. This does not tell me why the " +
            "placement changed, but it does show that the earlier ad-first " +
            "occurrence was not the only one. Same rejection from me, another " +
            "variation worth preserving in the record."
  },
     ,{
    id:    "084",
    week:  13,
    date:  "2026-11-17",
    time:  "22:33",
    title: "One Last \u201CBefore GTA 6\u201D",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-084.png",
    alt:   "An X For You feed with a live banner showing POR vs MIN, Q4 0:08. A post by zizo, reposted by chimpanzini bananini, reads 'This is probably the funniest way to end this decade long running joke.' It quotes a post by Seckc replying to @thegameawards that reads 'GTA 6 nominated for GOTY before GTA 6,' above a GIF of CJ from Grand Theft Auto: San Andreas standing in a bedroom. A labeled Kalshi advertisement appears below, reading 'Trade on Sports with Kalshi. Live across the U.S.' with a partially visible 2027 NFL Champion graphic. The clock reads 22:33 and the battery is at 18 percent.",
    tags:  ["gta-6", "nostalgia", "borrowed-frame", "kalshi", "the-second-item", "always-live"],
    demand:   "amuse",
    obscured: false,
    cutOff:   true,

    preview: "Somehow, a \u201Cbefore GTA 6\u201D joke actually got me emotional. " +
             "Kalshi is still working on its ending.",

    pins: [
      { x: 70, y: 25.9, label: "ROUTE",      text: "Someone I follow brings the joke into my feed" },
      { x: 70, y: 32.5, label: "FRAMING",    text: "A punchline becomes a farewell to years of waiting" },
      { x: 88, y: 41.5, label: "PAYOFF",     text: "The game finally becomes the subject of its own waiting joke" },
      { x: 50, y: 79.5, label: "REPETITION", text: "One running joke ends while another keeps going" }
    ],

    record: "On November 17, 2026, at 10:33 p.m., I took this screenshot just " +
            "before bed. I actually got emotional reading the post. I follow the " +
            "account that reposted it, chimpanzini bananini, but none of the " +
            "other accounts shown. A live banner carried an NBA game, Portland " +
            "against Minnesota, with eight seconds left in the fourth quarter. " +
            "My phone was at 18 percent. I need to charge it.",

    remark: "This is without a doubt the best way to end the \u201Cbefore GTA " +
            "6\u201D joke. After years of watching people use that phrase for " +
            "just about everything, the punchline finally turns back on the game " +
            "itself. I agree with zizo. I do not think you could write a better " +
            "ending. What caught me off guard was actually getting emotional " +
            "about it. It is a stupid internet joke, but it belongs to a very " +
            "long stretch of waiting. These last few captures have been full of " +
            "maps, details, and reasons to get excited. This one made me stop " +
            "and think about that wait coming to an end. It feels like the end " +
            "of an era, which is a ridiculous amount of feeling to get from a " +
            "post with a CJ GIF. Here we are. Sometimes the internet gives me " +
            "something genuinely funny, and someone I follow passing it along is " +
            "all it takes. The nomination arrives inside the joke. The " +
            "screenshot does not show the award listing or the category, so I am " +
            "taking the premise on the post's word, the way I have taken most " +
            "things this week. Then there is Kalshi underneath, still committed " +
            "to a joke that apparently has no ending. One more offer, one more " +
            "rejection. Now let me charge my phone."
  },
     ,{
    id:    "085",
    week:  13,
    date:  "2026-11-18",
    time:  "11:32",
    title: "I Guess We\u2019ll Never Know",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-085.png",
    alt:   "An X For You feed with an Al Jazeera English live banner at the top. Bernardo Godinho posts a GIF of Kanye West at a microphone with one arm raised, captioned '... I guess we'll never know.' Beneath it is a quoted post by z4c7, dated 10/2/26, reading 'I don't mean this in a mean-spirited or \u201CI'm trying to be different\u201D kind of way but genuine question what if GTA VI deadass just sucks. What happens then?' Below is a partially visible NFL post reading 'Joe Burrow, handshake emoji, Baker Mayfield' above a stadium photograph. The clock reads 11:32.",
    tags:  ["gta-6", "anticipation", "borrowed-frame", "reviews", "fandom", "always-live"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "What if GTA 6 sucks? After the review I just watched, I am " +
             "comfortable leaving that one unanswered.",

    pins: [
      { x:  7, y: 42,   label: "RESPONSE",     text: "A reaction GIF says everything the poster wants to say" },
      { x:  7, y: 56,   label: "ABSENCE",      text: "The reviews that make this joke land are outside the frame" },
      { x: 80, y: 67.6, label: "SETUP",        text: "Earlier uncertainty becomes today's punchline" },
      { x: 80, y: 77,   label: "SURROUNDINGS", text: "Football follows without the usual gambling invitation" }
    ],

    record: "On November 18, 2026, at 11:32 a.m., I took this screenshot during " +
            "a break from playing drums. The GTA 6 reviews were out, and IGN's " +
            "review had sent my excitement through the roof. I was expecting to " +
            "play in a little over twelve hours. A live banner carried Al " +
            "Jazeera English. I do not follow any of the accounts shown.",

    remark: "I do not think I will ever forget the first minute of IGN's GTA 6 " +
            "review. I had already spent these last few captures explaining how " +
            "excited I was, and somehow that opening still found another level. " +
            "The review ended with the reviewer saying he was in awe and calling " +
            "it the greatest video game he had ever played. That is quite a " +
            "thing to hear when you are a little over twelve hours away from " +
            "playing it yourself. That is the context I brought to this post. " +
            "Without it, this is just someone answering an old question with a " +
            "GIF. For me, it perfectly matched the mood. What if GTA 6 sucks? I " +
            "guess we will never know. Obviously, I had not played it yet. The " +
            "experience was still someone else's, and I was taking their " +
            "enthusiasm into my own expectations. But at that moment, during a " +
            "break from drums, I was not interested in tempering anything. The " +
            "wait was almost over, the reviews were everything I wanted to hear, " +
            "and there was nothing left to do but get through the day. Above all " +
            "of it sat Al Jazeera English, the same channel that was docked " +
            "there on the first three days of this project. I have still never " +
            "opened it. Even the second item gave me a break. Just football. No " +
            "gambling offer required."
  },
     ,{
    id:    "086",
    week:  13,
    date:  "2026-11-19",
    time:  "22:06",
    title: "Grandma Didn\u2019t Have to Buy This One",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-086.png",
    alt:   "An X For You feed with a live banner showing IND vs HOU, Q4 0:17. A post by SLBysusparidas carries a caption of emoji and the hashtag #GTAIV above a game clip in which a cartoon hippo has been edited onto the screen of an in-game phone held up while driving along a beachfront. Beneath the clip is a quoted post from Green Screen Videos by Murdoink reading 'Grand Theft Auto VI phone green screen + tracking pattern' with a link and a video thumbnail of the same phone showing a plain green screen. Below is a partially visible NFL post reading 'Jadeveon Clowney still got it.' and 'INDvsHOU on Prime, Stream on @NFLPlus' above a field photograph. The clock reads 22:06.",
    tags:  ["gta-6", "release-day", "remix", "nostalgia", "borrowed-frame", "always-live"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I was sixteen when my grandma bought me GTA 5. Now I am finally " +
             "playing GTA 6, and the internet has already put a cartoon hippo on " +
             "its phone screen.",

    pins: [
      { x: 70, y: 28.2, label: "FRAMING",      text: "Emoji and a hashtag leave the video to deliver the punchline" },
      { x:  7, y: 40,   label: "REMIX",        text: "The long-awaited game immediately becomes material for a joke" },
      { x: 80, y: 66,   label: "SOURCE",       text: "The tools for making the joke travel with the finished version" },
      { x: 80, y: 78,   label: "SURROUNDINGS", text: "Another live event continues alongside my personal main event" }
    ],

    record: "On November 19, 2026, at 10:06 p.m., I took this screenshot after " +
            "spending the day playing GTA 6. I had stayed up playing until 4 " +
            "a.m. the night before, and my girlfriend made it until 2 a.m. She " +
            "took the day off work to hang out with me. I was sixteen when GTA 5 " +
            "came out, and my grandma had to buy it for me. A live banner " +
            "carried an NFL game, Indianapolis against Houston, with seventeen " +
            "seconds left in the fourth quarter. I do not follow any of the " +
            "accounts shown.",

    remark: "It is here, and it is amazing. After all the waiting, actually " +
            "sitting down and playing felt like a dream. My girlfriend stayed up " +
            "with me until 2 a.m., and I kept going until four. She even took " +
            "off work to hang out with me for the day. That is commitment. " +
            "Meanwhile, the internet wasted absolutely no time making jokes. The " +
            "quoted post even includes the green-screen template, so the next " +
            "person can put whatever they want on that phone. I am finally " +
            "exploring this world, and everyone else is already finding ways to " +
            "mess with it. Fair enough. The hashtag on the post reads #GTAIV " +
            "rather than VI, and I cannot tell from the frame whether that is a " +
            "mistake or part of the joke. What the screenshot cannot really " +
            "capture is how much time this release represents to me. I was " +
            "sixteen when GTA 5 came out. My grandma had to buy it because I was " +
            "not old enough. So much has changed since then, and now this game I " +
            "spent years imagining is something I can actually play. The last " +
            "several captures have been a countdown. This one comes after I " +
            "finally got there. I do not think I will ever forget what those " +
            "first hours felt like, or getting to share them with my girlfriend."
  },
     ,{
    id:    "087",
    week:  13,
    date:  "2026-11-20",
    time:  "08:20",
    title: "They Made Leonida. I Needed Coffee.",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-087.png",
    alt:   "An X For You feed with no live banner. A navigation indicator at the top of the phone shows a right turn in 150 feet. GTA 6 Info posts 'Rockstar Games employees gather outside Rockstar North to celebrate the launch of Grand Theft Auto VI.' above a photograph of a group standing on stone steps beneath the Rockstar North sign and a large illustration of Lucia and Jason on the building facade. Below is a labeled Kalshi advertisement reading 'A new way to invest in popular stocks. Now you can invest in stocks by trading on whether...' with its image cut off. The clock reads 08:20.",
    tags:  ["gta-6", "developers", "fandom", "kalshi", "the-second-item", "status-bar"],
    demand:   "amuse",
    obscured: false,
    cutOff:   true,

    preview: "Imagine finishing something this massive and finally watching " +
             "people experience it. Meanwhile, I am outside Price Chopper " +
             "getting coffee so I can get back to playing.",

    pins: [
      { x: 65, y: 5.7,  label: "CONTEXT",      text: "A trace of my coffee run remains above the feed" },
      { x:  7, y: 24.7, label: "FRAMING",      text: "A workplace photograph becomes a celebration of years of work" },
      { x:  7, y: 45,   label: "PEOPLE",       text: "The attention shifts from the game to the people who made it possible" },
      { x:  7, y: 86.5, label: "SURROUNDINGS", text: "Kalshi returns with a different subject for the same invitation" }
    ],

    record: "On November 20, 2026, at 8:20 a.m., I took this screenshot in the " +
            "parking lot outside Price Chopper. I needed coffee and was looking " +
            "forward to getting back to my recliner and GTA 6. Navigation " +
            "directions were still visible at the top of my phone screen. No " +
            "live banner was present.",

    remark: "The geniuses. I have always wondered what it must feel like to be " +
            "a developer after a game of this magnitude finally releases. You " +
            "spend years working on something, and then suddenly people " +
            "everywhere are spending their days exploring it. There has to be " +
            "an unbelievable mix of pride, relief, and exhaustion. After " +
            "spending so much time anticipating GTA 6 and finally getting to " +
            "play it, it was nice to see a post celebrating the people behind " +
            "it. I keep saying that Rockstar sets the bar, but photographs like " +
            "this put actual faces to that name. The post is what tells me who " +
            "these people are; the frame does not say who did what, or when the " +
            "photograph was taken. Someone had to build all the things I have " +
            "been stopping to admire. These people helped make an experience I " +
            "already know I am going to remember. Meanwhile, my contribution to " +
            "the morning was a coffee run. I was outside Price Chopper, ready " +
            "to get what I needed and return to the recliner. They made the " +
            "game. I was doing my best to clear my schedule for it. Kalshi was " +
            "waiting underneath, too. Apparently, we are talking about stocks " +
            "now. Still no."
  },
     ,{
    id:    "088",
    week:  13,
    date:  "2026-11-21",
    time:  "21:16",
    title: "Zero Out of Ten, Apparently",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-088.png",
    alt:   "An X For You feed with an Al Jazeera English live banner at the top. BrokenGamezHDR posts 'Requiring some type of proof of purchase to leave a user review been something needed for years. Otherwise user reviews mean nothing.' The post quotes Dexerto, reading 'GTA 6 and the Zelda: Ocarina of Time remake are getting review-bombed on Metacritic as fans appear to target each other's games' and a truncated line beginning 'Some accounts have rated just two games, givin...' Two game images sit below, one from GTA 6 marked 5.6 in an amber square and one from the Zelda remake marked 9.0 in a green circle. Below is an NFL post captioned 'the mascot' with a crying-laughing emoji, a notice reading 'Video will play after ad,' and a partially visible E*TRADE from Morgan Stanley advertisement in the player. The clock reads 21:16.",
    tags:  ["gta-6", "review-bombing", "fandom", "borrowed-frame", "e-trade", "always-live"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Very few things are a ten out of ten. I think even fewer are a " +
             "zero. Apparently, having the option to respect a woman changes " +
             "the math.",

    pins: [
      { x:  7, y: 32.8, label: "PROPOSAL",     text: "Proof of purchase becomes a proposed filter for credible opinions" },
      { x: 85, y: 44.2, label: "CONFLICT",     text: "Two games become opposing teams in a fight over scores" },
      { x:  7, y: 58,   label: "FRAMING",      text: "Large numbers make the comparison easier to absorb than the circumstances behind it" },
      { x: 70, y: 80,   label: "SURROUNDINGS", text: "Advertising becomes a condition of watching the next post" }
    ],

    record: "On November 21, 2026, at 9:16 p.m., I took this screenshot. By " +
            "this point I had been reading reactions to GTA 6, including " +
            "complaints calling it woke slop. I was frustrated by the review " +
            "bombing and thought requiring proof of purchase sounded " +
            "reasonable, although I doubted it would stop every troll. A live " +
            "banner carried Al Jazeera English. I do not follow any of the " +
            "accounts shown.",

    remark: "Review bombing is one of the dumbest ways I can imagine spending " +
            "your time. Reading that GTA 6 is woke slop because you have the " +
            "option to be respectful toward a woman is really quite something. " +
            "You do not have to like the game. But what are we actually " +
            "reviewing here? I agree that proof of purchase would be a " +
            "reasonable place to start, although I am sure the trolls would " +
            "find a way. Buying something does not automatically make someone " +
            "interested in discussing it honestly. What gets me is how " +
            "seriously people take the number. A user score starts becoming " +
            "something to defend or attack, and suddenly liking one game " +
            "apparently requires bringing another one down. The side-by-side " +
            "images practically turn the whole thing into a scoreboard. I am " +
            "enjoying GTA. Someone else enjoying Zelda does absolutely nothing " +
            "to interfere with that. The two scores come from the post, not " +
            "from anything I checked, and the comments I have been reading are " +
            "not in this frame either. Very few things are a ten out of ten. I " +
            "think far fewer are a zero. There is a whole scale in between for " +
            "a reason. Below all this, the NFL offers a mascot video, but " +
            "E*TRADE gets to speak first. No Kalshi this time, but the " +
            "commercial interruption is still accounted for."
  },
     ,{
    id:    "089",
    week:  13,
    date:  "2026-11-22",
    time:  "11:40",
    title: "How Do You Go Back?",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-089.png",
    alt:   "An X For You feed with a live banner showing a Carolina Hurricanes versus New York Rangers pregame, with a second Al Jazeera tile visible at the right edge. claypot.blue posts '5 is the GTA that is going to/already has aged the worst.' The post quotes Comix by Chloe, reading 'After playing GTAVI for like thirty+ hours so far I genuinely cannot imagine someone like ever going back to play GTAV. Like. Ever lmao.' Below is a labeled FOX One advertisement reading 'Big matchups. Big rivalries. Big Noon Saturday. Stream it LIVE every Saturday, all...' above an image of three college football players bursting through torn fabric, cut off at the bottom. A location arrow and a media playback indicator appear in the status bar. The clock reads 11:40.",
    tags:  ["gta-6", "nostalgia", "fandom", "borrowed-frame", "fox-one", "always-live"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "In 2013, I could not believe Rockstar got GTA 5 to run on an Xbox " +
             "360. Thirteen years later, I am having the same conversation " +
             "about a PS5.",

    pins: [
      { x: 60, y: 31.5, label: "FRAMING",      text: "One player's reluctance to return becomes a judgment about the entire franchise" },
      { x:  7, y: 37,   label: "EXPERIENCE",   text: "Thirty-plus hours with the new game inform an opinion about the old one" },
      { x: 90, y: 41.8, label: "EMPHASIS",     text: "The possibility of returning to GTA 5 is dismissed entirely" },
      { x:  7, y: 60,   label: "SURROUNDINGS", text: "Another form of entertainment competes for a weekend already spoken for" }
    ],

    record: "On November 22, 2026, at 11:40 a.m., I took this screenshot during " +
            "a break from playing GTA 6 all morning. I agreed with both " +
            "posters. Even before GTA 6 came out, I had found myself returning " +
            "to GTA 4 more frequently than GTA 5 in recent years. A live banner " +
            "carried a Hurricanes and Rangers pregame, with a second tile " +
            "beside it. I do not follow any of the accounts shown.",

    remark: "I have to agree with both of them. Quite frankly, I do not see " +
            "myself playing another video game for a very long time, let alone " +
            "going back to GTA 5. Do not get me wrong, when I first played GTA " +
            "5 in 2013, it blew my mind. I still cannot believe Rockstar " +
            "managed to get that game running on an Xbox 360. Then again, I am " +
            "currently trying to figure out how the hell GTA 6 runs on a PS5. " +
            "That is just what Rockstar does. Interestingly enough, even over " +
            "the last few years, I found myself going back to GTA 4 more often " +
            "than GTA 5. There is something to be said about a game retaining " +
            "its appeal long after its technical accomplishments have been " +
            "surpassed. The thirty-plus hours belong to the quoted poster, not " +
            "to me, and both posts are opinions rather than anything the frame " +
            "can settle. What is particularly funny about this capture is that " +
            "I took a break from playing GTA 6 to open X and read about how " +
            "nobody wants to play anything else either. GTA 6 has become the " +
            "video game to end all video games for me. And selfishly, after " +
            "spending thirteen years waiting for it, I already cannot wait to " +
            "see what Rockstar does next."
  },
     ,{
    id:    "090",
    week:  14,
    date:  "2026-11-23",
    time:  "10:23",
    title: "A Natural in the Role",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-090.png",
    alt:   "An X For You feed with no live banner. Jack posts 'My favorite movie line of the decade maybe' above a quoted post by Sean Semanko containing a muted video: a close-up of a man in round gold glasses and a dark suit, identified in the record as Kevin O'Leary in Marty Supreme. Below, Big Ten Network posts 'Cam Edwards is going to be so good for @MSU_Football' with an explosion emoji, then 'Watch on FS1,' above a football highlight showing Toledo at Michigan State, 0 to 7 in the first quarter. The clock reads 10:23.",
    tags:  ["marty-supreme", "kevin-oleary", "film", "borrowed-frame", "college-football"],
    demand:   "amuse",
    obscured: false,
    cutOff:   false,

    preview: "I hate Kevin O'Leary. Unfortunately, I also think he was " +
             "absolutely fantastic in Marty Supreme.",

    pins: [
      { x: 88, y: 21,   label: "FRAMING",      text: "A personal favorite becomes an invitation to judge the line for myself" },
      { x:  7, y: 25.6, label: "SOURCE",       text: "Someone else supplies the scene that prompts the praise" },
      { x: 50, y: 28.3, label: "PERFORMANCE",  text: "The delivery matters more to me than the line itself" },
      { x: 86, y: 57.5, label: "SURROUNDINGS", text: "College football occupies the space usually reserved for a gambling pitch" }
    ],

    record: "On November 23, 2026, at 10:23 a.m., I took this screenshot while " +
            "playing GTA 6. I opened X for my daily capture and was surprised " +
            "to find something unrelated to the game at the top of my feed. I " +
            "recognized the scene from Marty Supreme, a movie I thoroughly " +
            "enjoyed. No live banner was present.",

    remark: "Well, apparently X remembers that I have interests outside of GTA " +
            "6. I am glad it does, because I needed a reminder of how awesome " +
            "Marty Supreme is. Do not get me wrong, I hate Kevin O'Leary, but " +
            "man oh man did he absolutely kill this role. I guess playing an " +
            "asshole came naturally to him. It is almost difficult for me to " +
            "give him the credit I think he deserves for this performance. I do " +
            "not know that I would go as far as calling this my favorite movie " +
            "line of the decade, but his delivery on just about every line he " +
            "has in that movie is perfect. I think you could have given the " +
            "same dialogue to a considerably more accomplished actor and gotten " +
            "considerably less out of it. The film and the performance are " +
            "things I am bringing to the frame, not things the frame shows. " +
            "What is funny about preserving this particular moment as a " +
            "screenshot is that the very thing I appreciated most about the " +
            "clip is missing. You can see his expression, but you cannot hear " +
            "his delivery. And for once, the football underneath is just " +
            "football."
  },
     ,{
    id:    "091",
    week:  14,
    date:  "2026-11-24",
    time:  "20:58",
    title: "Who Exactly Is Giving It a 5.7?",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-091.png",
    alt:   "An X For You feed with no live banner. Nathan Strang posts a long argument beginning 'I think \"gamers\" are just getting lazy. I think gamers don't want games anymore they just want sandboxes where they can live out their own game,' truncated at 'Show more.' The post quotes Soma's View, reading 'Game companies don't understand gamers anymore.' and 'Look at GTA 6. Critics gave it a 99 on Metacritic. Players gave it a 5.7. (To be fair, Metacritic does...' above a muted gameplay video of a character swimming in clear shallow water. Below, IGN posts 'Is Mandy really one of GTA 6's most dangerous NPCs, or are we reading too much into the clues?' with a third line cut off. The clock reads 20:58.",
    tags:  ["gta-6", "review-bombing", "instant-gratification", "fandom", "borrowed-frame"],
    demand:   "provoke",
    obscured: false,
    cutOff:   true,

    preview: "According to Metacritic, players are apparently having a miserable " +
             "time with GTA 6. I have yet to meet one of them in real life.",

    pins: [
      { x:  7, y: 28,   label: "FRAMING",      text: "The blame shifts from developers to the expectations of players" },
      { x: 60, y: 47.2, label: "CONFLICT",     text: "Two different interpretations of what players actually want" },
      { x:  7, y: 52,   label: "EVIDENCE",     text: "A numerical comparison attempts to speak for an entire audience" },
      { x:  7, y: 88.5, label: "SURROUNDINGS", text: "The conversation moves from whether the game is good to what might be hiding inside it" }
    ],

    record: "On November 24, 2026, at 8:58 p.m., I took this screenshot while " +
            "hanging out with my girlfriend. The discussion surrounding GTA 6's " +
            "Metacritic user score had returned to my feed. I had already " +
            "addressed my frustration with review bombing in capture 088. At " +
            "this point I still had not spoken to anyone in real life who had " +
            "anything negative to say about the game. No live banner was " +
            "present.",

    remark: "Well, we are back to discussing Metacritic. I think I have " +
            "already established how ridiculous I find this whole thing. A " +
            "fraction of the people who bought the game, assuming some of " +
            "these people even played it, seem to be dominating the online " +
            "conversation with negativity surrounding a game that I find " +
            "nothing short of groundbreaking. I actually agree with Nathan " +
            "Strang. I do think gamers have gotten lazy. I wonder how much of " +
            "that has to do with people becoming complacent with GTA Online, " +
            "where purchasing a Shark Card gives you in-game currency and " +
            "allows you to bypass a considerable amount of the work. " +
            "Personally, I enjoy starting with next to nothing and earning my " +
            "way through a game. Where is the satisfaction in having " +
            "everything handed to you immediately? The interesting thing about " +
            "this capture is that both posters are trying to speak on behalf " +
            "of gamers. I am a gamer, and my experience could not be further " +
            "removed from the impression that user score gives. The two scores " +
            "come from the quoted post, and both posts are cut off, so what I " +
            "am reacting to is the part the feed chose to show me. Anyway, I " +
            "will continue enjoying the game. IGN follows up with a " +
            "considerably more pressing issue concerning Mandy, who seemingly " +
            "became a fan favorite overnight. Is she a serial killer?"
  },
     ,{
    id:    "092",
    week:  14,
    date:  "2026-11-25",
    time:  "09:05",
    title: "My Brother Gets a Pass",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-092.png",
    alt:   "An X For You feed with a live banner reading '@AJEnglish is live.' fka twinks posts 'Worst genre of football fans are those who support Manchester United and Real Madrid.' Below, itfc_Jack7 posts 'The size of this fucking unit at the mud club' with laughing emoji and the hashtag #GTAVI, above two GTA 6 screenshots: a heavyset character walking across dirt beside a motorhome, and a close-up of a man in camouflage. Below that, Pikneye posts 'you cant even enter 4% of the buildings in GTA V btw,' quoting internet hall of fame: 'Grand Theft Auto 6' features 1,563 enterable buildings,' with a third line cut off. The clock reads 09:05 and the battery is at 21 percent.",
    tags:  ["real-madrid", "manchester-united", "fandom", "gta-6", "open-world", "always-live"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "My brother is a Manchester United fan, and I think he is a pretty " +
             "great guy. If he were a Real Madrid fan, however, we might have " +
             "a problem.",

    pins: [
      { x: 90, y: 30,   label: "PROVOCATION", text: "Two entire fan bases are dismissed in a single sentence" },
      { x:  7, y: 31.5, label: "EXCEPTION",   text: "My personal connection complicates an otherwise easy agreement" },
      { x: 60, y: 41.3, label: "RETURN",      text: "GTA takes back the feed after a brief interruption from football" },
      { x:  7, y: 84,   label: "COMPARISON",  text: "The difference between two open worlds is reduced to how many doors can be opened" }
    ],

    record: "On November 25, 2026, at 9:05 a.m., I took this screenshot just " +
            "before getting ready for an opening-to-closing shift at work. It " +
            "was my first twelve-hour shift since GTA 6 came out. My brother " +
            "is a Manchester United fan. A live banner read that AJEnglish is " +
            "live. I do not follow any of the accounts shown.",

    remark: "My first twelve-hour shift since GTA 6 came out. Maybe I will " +
            "just bring my PS5 to work. Before returning to its regularly " +
            "scheduled GTA programming, X decided to remind me of my disdain " +
            "for Real Madrid. I have to agree with the poster, although I " +
            "think my brother is an exception to the rule. He is a Manchester " +
            "United fan, and I happen to think he is a pretty great guy. If he " +
            "were a Real Madrid fan, though, I might think a little less of " +
            "him. The last post brings me back to something I was thinking " +
            "about in capture 089. Beyond the graphical differences, playing " +
            "GTA 6 has reminded me just how little interaction GTA 5 offered " +
            "with its environment. If you were not doing missions or driving " +
            "on the sidewalk, there really was not much to do. Having an " +
            "enormous map means considerably less when so much of it is " +
            "essentially scenery. The building counts belong to the accounts " +
            "making them, not to anything I counted. What is particularly " +
            "unfortunate is that my feed decided to remind me of everything I " +
            "could be exploring on the morning I had to spend twelve hours at " +
            "work."
  },
     ,{
    id:    "093",
    week:  14,
    date:  "2026-11-26",
    time:  "21:02",
    title: "Too Much Game, Apparently",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-093.png",
    alt:   "An X For You feed with a live banner showing KC vs BUF, Q2 15:00, and a second college tile at the right edge. Justin posts the quoted phrase 'game is too overwhelming' above a quoted post by wstgoat7 listing complaints: '- 30 fps, - game is too overwhelming, - can't cheat, - can't run in hotel, - no casinos...' That post in turn quotes GTA 6 Unlimited asking 'Now that we've had a few days to play GTA 6, what's one thing you D...' beside a GTA 6 image. Below is a labeled Fantasy President Career advertisement reading 'Would you be a good president...' above a screenshot of a game that offers Donald Trump, Joe Biden and Barack Obama as starting points, with electoral maps and a 'Play now' button. The clock reads 21:02.",
    tags:  ["gta-6", "gaming-discourse", "borrowed-frame", "gambling", "fantasy-president", "always-live"],
    demand:   "provoke",
    obscured: false,
    cutOff:   true,

    preview: "Someone is upset that GTA 6 does not have casinos. Meanwhile, " +
             "Kalshi has spent an entire semester unsuccessfully trying to get " +
             "me to gamble in real life.",

    pins: [
      { x: 80, y: 28.4, label: "FRAMING",    text: "One complaint is singled out for ridicule before I even read the others" },
      { x: 80, y: 36,   label: "CRITICISM",  text: "Technical limitations and personal preferences occupy the same list" },
      { x: 70, y: 44.3, label: "IRONY",      text: "Someone is actively asking for something my feed has spent months trying to sell me" },
      { x:  7, y: 78,   label: "CONVERSION", text: "An advertisement finally gets me to participate" }
    ],

    record: "On November 26, 2026, at 9:02 p.m., I took this screenshot while " +
            "hanging out with my girlfriend and playing GTA 6. A live banner " +
            "carried an NFL game, Kansas City against Buffalo, at the start of " +
            "the second quarter. I eventually tried the advertised Fantasy " +
            "President Career game, selected Donald Trump, and issued Ban " +
            "China as my first executive order. The simulation responded " +
            "extremely favorably.",

    remark: "I really do not know how much more GTA discourse I can take. " +
            "Game is too overwhelming might be the worst complaint I have ever " +
            "heard in my life. God forbid there is too much to do in a video " +
            "game. The casino complaint tells me this person is probably a GTA " +
            "Online fanboy. Outside of GTA Online and San Andreas, casinos " +
            "have hardly been central to my experience with the franchise. " +
            "Even when they were available, I never used them. Think about " +
            "that. Kalshi has spent an entire semester trying to get me to " +
            "gamble in real life, and I will not even do it in a video game. " +
            "Also, I am sorry, but if you are complaining about 30 fps, you " +
            "are a loser. That concludes my rant. Interestingly enough, I " +
            "actually tried the presidential simulator advertised underneath " +
            "and had a pretty good time. I played as Trump, and my first " +
            "executive order was Ban China. I deliberately picked something " +
            "ridiculous, and judging by the game's response, it was apparently " +
            "the most popular decision in presidential history. That part " +
            "happened after the screenshot, so the frame shows the invitation " +
            "and not what I did with it. Maybe I should be his advisor. " +
            "Actually, no thanks. After months of rejecting gambling " +
            "advertisements, it took the opportunity to run the country into " +
            "the ground to finally get me to click one."
  },
     ,{
    id:    "094",
    week:  14,
    date:  "2026-11-27",
    time:  "09:04",
    title: "Clocking In for Another Shift in Leonida",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-094.png",
    alt:   "An X For You feed with no live banner. CanineDeGuh posts in capitals, 'LMAOOO THE FUCKING NOISE IT MAKES AND HER FALLING SHDHDNXND BRO,' quoting a post by bee that reads 'i'm crying lmfaooooooo' above a muted GTA 6 video. The video carries the overlaid text 'date night with Lucia' with a broken-heart emoji and a House of Highlights watermark, and shows a turquoise and white car stopped on a sunlit sidewalk. Below is a labeled Fantasy President Career advertisement reading 'Would you be a good president...' above a screenshot offering Donald Trump and Joe Biden as starting points beside electoral maps, cut off at the bottom. The clock reads 09:04.",
    tags:  ["gta-6", "slapstick", "borrowed-frame", "fantasy-president", "repetition"],
    demand:   "amuse",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Coffee in hand, recliner occupied, ready for another productive " +
             "day in Leonida. Apparently, the White House wants me back, too.",

    pins: [
      { x: 80, y: 23.4, label: "REACTION",   text: "The sound of the collision becomes a selling point for the clip" },
      { x: 75, y: 30.3, label: "SECONDHAND", text: "Two layers of laughter precede the actual joke" },
      { x:  7, y: 36,   label: "IRONY",      text: "A romantic outing becomes an exercise in physical comedy" },
      { x:  7, y: 84,   label: "REPETITION", text: "Yesterday's successful distraction returns for another term" }
    ],

    record: "On November 27, 2026, at 9:04 a.m., I took this screenshot while " +
            "sitting in my recliner with my morning coffee, getting ready to " +
            "play GTA 6 again. I watched the embedded video and recognized the " +
            "Fantasy President Career advertisement from the previous capture. " +
            "No live banner was present. I do not follow any of the accounts " +
            "shown.",

    remark: "Friday morning, coffee in hand, getting ready to clock in for " +
            "another shift in GTA 6. And what do you know? More GTA 6 on my " +
            "feed. This game has some absolutely ridiculous slapstick comedy, " +
            "and I am here for it. In this particular video, Jason crashes " +
            "into a streetlight, gets out of the car, and the streetlight " +
            "promptly falls on his head. I can confirm that the noise it makes " +
            "is, in fact, hilarious. None of that survives the screenshot. The " +
            "still holds a parked car and a caption, and the entire joke is in " +
            "the motion and the sound I watched before taking it. GTA 6 is one " +
            "of the funniest games I have ever played. What I particularly " +
            "appreciate is how much of the comedy comes from things that " +
            "happen outside of the actual story. You can spend an unbelievable " +
            "amount of time and money creating a detailed, realistic world, " +
            "and sometimes the funniest thing to come out of it is a " +
            "streetlight falling on someone's head. It really is the game that " +
            "keeps on giving. Speaking of returning to work, Fantasy President " +
            "Career apparently wants me back in the Oval Office. I gave it a " +
            "shot yesterday, and I think I have accomplished enough during my " +
            "brief presidency. Whether it came back because I clicked it, I " +
            "cannot tell from the frame. I have more pressing matters to " +
            "attend to in Leonida."
  },
     ,{
    id:    "095",
    week:  14,
    date:  "2026-11-28",
    time:  "22:37",
    title: "I\u2019ll Die on This Mountain",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-095.png",
    alt:   "An X For You feed with no live banner. My Archer, My Fryboy posts 'Chapter 1 of RDR2 may be the worst section of any game ever made and I mean that without any hyperbole it is doodoo dogshit.' The post quotes AnkiT: 'A side-by-side Seriesgraph comparison of last two Major Projects of Rockstar Games,' above a graphic headed 'RDR II vs GTA VI' showing two grids of color-coded ratings, mostly green, with Red Dead Redemption 2 averaging 9.0 out of 10 from 96 raters and Grand Theft Auto VI averaging 8.7 from 1,612 users. Below is a labeled Fantasy President Career advertisement reading 'Run the country your way...' above a screenshot offering Donald Trump, Joe Biden and Barack Obama as starting points beside electoral maps, cut off at the bottom. The clock reads 22:37.",
    tags:  ["red-dead-redemption-2", "gta-6", "fandom", "borrowed-frame", "fantasy-president", "repetition"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Normally, I would say comparison is the thief of joy. However, if " +
             "we are going to disrespect Chapter 1 of Red Dead Redemption 2, " +
             "we have a problem.",

    pins: [
      { x: 80, y: 26,   label: "PROVOCATION",   text: "An extraordinarily strong opinion about a relatively short introduction" },
      { x: 86, y: 29.3, label: "SOURCE",        text: "A comparison between my two favorite games becomes the basis for an argument" },
      { x:  7, y: 44,   label: "CONTRADICTION", text: "The displayed ratings suggest considerably more appreciation than the caption does" },
      { x:  7, y: 76,   label: "REPETITION",    text: "A third consecutive appearance from my former administration" }
    ],

    record: "On November 28, 2026, at 10:37 p.m., I took this screenshot after " +
            "nearly forgetting to make my daily capture. Red Dead Redemption 2 " +
            "and GTA 6 are my two favorite video games of all time. I " +
            "recognized the presidential simulator advertisement from the " +
            "previous two captures but did not return to the game. No live " +
            "banner was present. I do not follow any of the accounts shown.",

    remark: "Normally, I say comparison is the thief of joy, but when the " +
            "comparison is between my two favorite video games of all time, I " +
            "will entertain it. However, My Archer, My Fryboy, we have a " +
            "problem. I think calling Chapter 1 of Red Dead Redemption 2 the " +
            "worst section of any video game ever made is an incredibly low-IQ " +
            "take. Maybe I am just a snob. It is a great introduction to the " +
            "mechanics of the game, and the restrictions imposed on you make " +
            "the sheer scale and freedom of the world that much more " +
            "impressive when you finally come down off the mountain. You get " +
            "some great shootouts, explore the peaks of the snowy mountains, " +
            "and rescue one of gaming's greatest protagonists, John Marston, " +
            "from a pack of wolves. That, to me, is cinema. The ratings in the " +
            "graphic are somebody else's compilation, not a measurement of " +
            "anything, but they are sitting right there in green underneath a " +
            "caption that says the opposite. It is also funny that a graphic " +
            "comparing two entire games managed to generate a discussion about " +
            "just the opening chapter of one of them. Naturally, that is the " +
            "part my feed got me worked up about. Fantasy President Career is " +
            "back for the third consecutive day. I appreciate the continued " +
            "interest, but I will not be seeking reelection."
  },
     ,{
    id:    "096",
    week:  14,
    date:  "2026-11-29",
    time:  "10:15",
    title: "At Least Russell Made Contact",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-096.png",
    alt:   "An X For You feed with no live banner. Kalshi FC posts with siren emoji, 'BREAKING: Jude Bellingham has released a STATEMENT on JB5 app,' then quotes him: 'I'm 100% sure there was contact with my knee and thigh, and the angle from behind proves it, in my opinion. I don't really understand why that angle wasn't shown to the referee on the screen.' Two images follow: Bellingham in a white Real Madrid shirt shielding the ball from two players in blue and white stripes, and a replay still of feet around the ball above a screenshot of his full statement. Below, Formula 1 posts 'Russell into the wall!' and 'An agonising end to George's quest for the win,' with a notice reading 'Video will play after ad' and an Oracle advertisement in the player. The clock reads 10:15.",
    tags:  ["real-madrid", "jude-bellingham", "fandom", "kalshi", "kalshi-fc", "formula-1"],
    demand:   "provoke",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "Jude Bellingham insists there was contact. Fortunately, the second " +
             "post leaves considerably less room for debate.",

    pins: [
      { x: 80, y: 24.5, label: "URGENCY",      text: "A footballer defending himself receives the breaking news treatment" },
      { x: 70, y: 32.3, label: "DEFENSE",      text: "Absolute certainty about an incident that remains disputed" },
      { x:  7, y: 50,   label: "EVIDENCE",     text: "Two images invite me to play referee from my phone" },
      { x: 70, y: 70.8, label: "SURROUNDINGS", text: "A different sport delivers a considerably less ambiguous collision" }
    ],

    record: "On November 29, 2026, at 10:15 a.m., I took this screenshot. I " +
            "was particularly interested in Formula 1 that morning, but Real " +
            "Madrid appeared first in my feed. I had heard the match " +
            "commentators describe Bellingham's incident as a blatant dive. No " +
            "live banner was present. I follow both Kalshi FC and Formula 1.",

    remark: "Real Madrid are at it again. Jude Bellingham, the diver, might be " +
            "better suited to a career in swimming than football. When even " +
            "the commentators are calling it a blatant dive, you have to have " +
            "some humility. Humility, however, is a virtue I am convinced no " +
            "Real Madrid player possesses. They cry, they cheat, and they " +
            "complain. It is what they do. Once again, this is my completely " +
            "unbiased assessment as a Barcelona fan. The images themselves do " +
            "not settle it, which is the whole argument the post is having. " +
            "What is particularly funny about this capture, considering the " +
            "history of this project, is that Kalshi is responsible for " +
            "delivering my morning dose of football controversy. After " +
            "spending an entire semester documenting its unsuccessful attempts " +
            "to get me to gamble, here I am voluntarily following its football " +
            "account. Apparently, Kalshi has figured out how to get my " +
            "attention after all. Just not my money. X offers a palate " +
            "cleanser underneath in the form of George Russell crashing out of " +
            "the previous race. At least nobody needs to review seventeen " +
            "different camera angles to establish whether he made contact with " +
            "the wall. Let us go, Verstappen."
  },
     ,{
    id:    "097",
    week:  15,
    date:  "2026-11-30",
    time:  "08:44",
    title: "Monday Morning Quarterback",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-097.png",
    alt:   "An X For You feed with a live banner reading '@AJEnglish is live.' LG posts 'Sam Darnold's ability to get sacked out of FG range is unbelievable,' timestamped fourteen hours earlier. Below is a labeled advertisement from Tucker Carlson reading 'ALP is better. Moist pouches, better flavors and more strengths. Welcome to a better time,' above a Cyber Monday graphic of ALP nicotine pouch containers, offers reading 'UP TO 30% OFF,' 'GET A FREE ACCESSORY' and 'FREE SHIPPING ON ORDERS $80+,' a line reading 'The Pouch That Puts America First,' and a large black-on-white panel reading 'WARNING: This product contains nicotine. Nicotine is an addictive chemical.' The source line reads 'From alppouch.com.' The beginning of a post by Thor Nystrom is visible at the bottom. The clock reads 08:44.",
    tags:  ["seahawks", "sam-darnold", "fandom", "tucker-carlson", "nicotine", "the-second-item", "always-live"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "Apparently, I have some personnel decisions to make for the Seattle " +
             "Seahawks this morning. Tucker Carlson has a product " +
             "recommendation for me in the meantime.",

    pins: [
      { x: 70, y: 30.3, label: "VALIDATION",    text: "A stranger articulates the frustration I brought to my feed" },
      { x:  7, y: 32.6, label: "TIMING",        text: "Yesterday's frustration survives into the following morning" },
      { x: 85, y: 41.6, label: "MESSENGER",     text: "An endorsement that immediately works against the product being advertised" },
      { x:  7, y: 48,   label: "CONTRADICTION", text: "A promise of a better time sits directly above a warning about addiction" }
    ],

    record: "On November 30, 2026, at 8:44 a.m., I took this screenshot " +
            "following a difficult Seahawks loss. I was particularly " +
            "frustrated with Sam Darnold's performance and agreed with LG's " +
            "assessment. A live banner read that AJEnglish is live. I do not " +
            "use nicotine, and I do not follow any of the accounts shown.",

    remark: "LG took the words right out of my mouth. I am quite literally " +
            "being a Monday morning quarterback right now, but goddamn, why " +
            "can we not just start Drew Lock? The guy has been a dawg this " +
            "season, and we are throwing away our playoff chances. Look at me " +
            "talking like I am on the team. What is particularly effective " +
            "about this post is how little it needs to say. There is no " +
            "highlight, no statistical breakdown, and no lengthy explanation. " +
            "I watched the game. I know exactly what LG is talking about, and " +
            "I was already pissed off before I even opened the app. Sometimes " +
            "the feed does not need to manufacture outrage. It just needs to " +
            "find someone who shares mine. The post is frustration, not " +
            "analysis, which is exactly why it worked on me. The " +
            "advertisement underneath, however, is a spectacular miss. I hate " +
            "Tucker Carlson with every fiber of my being, and I do not use " +
            "nicotine. Zero for two. I do find it interesting that after " +
            "spending so much of this semester being offered opportunities to " +
            "gamble, I am now being offered another potentially addictive " +
            "habit at a Cyber Monday discount. The slot has not changed. The " +
            "product has. I will stick to the Seahawks. That is already an " +
            "unhealthy enough relationship."
  },
     ,{
    id:    "098",
    week:  15,
    date:  "2026-12-01",
    time:  "19:46",
    title: "The Spice Must Flow, and So Must the Discourse",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-098.png",
    alt:   "An X For You feed with a live banner showing ATL vs MIA, Q1 8:24, and a second tile at the right edge. RDJ posts 'brother I tried watching Dune 1 and 2 just to fit since everyone calls it peak cinema,' then 'but to my surprise, having watched both the films, I still don't understand a damn thing that's going around in the film apart from zendaya and timothee being in a relationship, what the hell' with a crying emoji. The post quotes Jackson: 'Few early reviews calling DUNE 3 the BEST of the trilogy' and '2 and a half hours of MAD THEATRICAL experience loading,' above a muted video still of a man's face in low light, labeled 'Paul Atre1des.' Below is a labeled Tesla Energy advertisement reading 'Powerwall keeps your family's routine going even during outages,' cut off at the bottom. The clock reads 19:46.",
    tags:  ["dune", "film", "fandom", "borrowed-frame", "anticipation", "always-live"],
    demand:   "provoke",
    followed: false,
    obscured: false,
    cutOff:   true,

    preview: "I am a self-admitted Dune snob. Telling me you watched both " +
             "movies and only understood that Timothee Chalamet and Zendaya " +
             "are dating feels like a personal invitation to argue.",

    pins: [
      { x: 86, y: 40.6, label: "PROVOCATION",   text: "Two films' worth of political, religious, and philosophical conflict reduced to a relationship" },
      { x: 70, y: 49.8, label: "CONTRAST",      text: "One person's confusion sits directly above another's excitement" },
      { x:  7, y: 65,   label: "FORESHADOWING", text: "The character at the center of what I expect to be a divisive conclusion" },
      { x:  7, y: 90.2, label: "SURROUNDINGS",  text: "A different kind of power struggle appears underneath" }
    ],

    record: "On December 1, 2026, at 7:46 p.m., I took this screenshot. I am " +
            "a fan of both the Dune novels and their film adaptations and was " +
            "eagerly anticipating the third film. A live banner carried an NBA " +
            "game, Atlanta against Miami, early in the first quarter. I do not " +
            "follow any of the accounts shown.",

    remark: "I think X is trying to bait me into an interaction here. I am " +
            "admittedly a Dune snob, and I will go to bat for both these " +
            "movies and the books. The plot of Dune is really only as " +
            "difficult to follow as you make it. It does require you to " +
            "actually pay attention to the movie, which I understand is a " +
            "pretty big ask these days. To sit through both films and come " +
            "away with nothing other than the fact that Zendaya and Timothee " +
            "Chalamet are in a relationship is impressive. Anyway, I am " +
            "incredibly excited for Dune: Part Three, or as I will be calling " +
            "it, Dune Messiah. Having read the book, I have a feeling this " +
            "movie is going to divide audiences, particularly those who are " +
            "not prepared to see Paul Atreides in a different light. I am " +
            "almost as interested in seeing how people respond to the film as " +
            "I am in seeing the film itself. That expectation comes from the " +
            "novel, not from the frame, and the early reviews are the quoted " +
            "post's claim rather than anything I checked. There is also " +
            "something particularly fitting about encountering a complaint " +
            "about the attention required to understand Dune on a platform " +
            "dedicated to constantly redirecting mine. Time will tell. Long " +
            "live the fighters."
  },
     ,{
    id:    "099",
    week:  15,
    date:  "2026-12-02",
    time:  "10:54",
    title: "In Solidarity With David Lynch",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-099.png",
    alt:   "An X For You feed with a live banner reading '@AJEnglish is live' and a second tile at the right edge. bulu posts 'DUNE 2021 vs. DUNE 1984' and 'the cinematic difference' above four images: Kyle MacLachlan standing before a line of soldiers on sand and in close-up indoors, labeled 'Paul Atreides' and 'Lisan al Gaib,' paired with Timothee Chalamet in close-up in a hooded robe and standing in a dim hall. Below, Entertainment Tonight posts 'Zooey Deschanel's kids have some pretty hot takes when it comes to her Thanksgiving menu,' with a notice reading 'Video will play after ad' and a Dove Men+Care advertisement in the player. The clock reads 10:54.",
    tags:  ["dune", "david-lynch", "denis-villeneuve", "film", "fandom", "always-live"],
    demand:   "distract",
    obscured: false,
    cutOff:   true,

    preview: "I am such a huge David Lynch fan that I refuse to watch one of " +
             "his movies. Allow me to explain.",

    pins: [
      { x: 80, y: 28.5, label: "FRAMING",      text: "Two interpretations of the same source material are placed in direct competition" },
      { x: 75, y: 32.2, label: "ABSENCE",      text: "The circumstances behind Lynch's dissatisfaction with his adaptation are nowhere in this comparison" },
      { x:  7, y: 48,   label: "COMPARISON",   text: "Two actors separated by nearly four decades inhabit the same character" },
      { x: 70, y: 76.5, label: "SURROUNDINGS", text: "The conversation moves from the fate of Arrakis to Thanksgiving dinner" }
    ],

    record: "On December 2, 2026, at 10:54 a.m., I took this screenshot during " +
            "my first break at work. I am a huge David Lynch fan but have " +
            "deliberately avoided watching his 1984 adaptation of Dune out of " +
            "respect for his own dissatisfaction with the finished film. I " +
            "have seen Denis Villeneuve's adaptations. A live banner read that " +
            "AJEnglish is live.",

    remark: "Dune returns to the timeline for the second consecutive day, this " +
            "time bringing one of my favorite filmmakers into the " +
            "conversation. I am a huge David Lynch fan. So much so that I " +
            "stand in solidarity with the man and refuse to watch his 1984 " +
            "adaptation of Dune. If the finished product was not good enough " +
            "for David Lynch, it is not good enough for me. I recognize the " +
            "irony of being such a fan of both Dune and David Lynch while " +
            "actively avoiding the one place where those two interests " +
            "intersect. You would think a David Lynch adaptation of Dune would " +
            "be right up my alley. Under different circumstances, I imagine it " +
            "would have been. What is interesting about this comparison is " +
            "that it invites me to judge the two films based on their visual " +
            "differences, while my decision to avoid one of them has very " +
            "little to do with anything visible here. I have not watched the " +
            "1984 film, so this is not a firsthand comparison, and the reasons " +
            "I am bringing to it are not in the post. Lynch's filmography is " +
            "impressive enough without me feeling obligated to complete it. I " +
            "will happily stick with Denis's interpretation of the universe " +
            "and leave David out of this one."
  },
     ,{
    kind:    "gap",
    id:      "099a",
    week:    15,
    date:    "2026-12-03",
    title:   "Happy Birthday, Dad!",
    reason:  "No capture. My dad's birthday.",
    preview: "The feed could wait. We had a birthday to celebrate.",
    record:  "December 3 was my dad's birthday. I went out to dinner with my family to celebrate. We were out during my designated capture window, and I chose not to take a screenshot.",
    remark:  "The last time I missed a capture, it was September 3, my anniversary. Exactly three months later, to the day, I find myself missing another capture for a very similar reason. I was out celebrating my dad's birthday with my family, and quite frankly, I did not want to devote any of my attention to my phone when the real world, in this case my dad, was considerably more deserving of it. Earlier in the semester, I might have been frustrated with myself for missing a capture, especially considering how close I am to reaching 100. At this point, I am perfectly content with leaving another empty space in the archive. I think the circumstances surrounding these two missing days say just as much about my relationship with my feed as any of the screenshots I have collected. There will always be another post waiting for me. There will only be so many opportunities to sit down with my family and celebrate my dad's birthday. Happy Birthday, Dad!"
  },
     ,{
    kind:    "gap",
    id:      "099b",
    week:    15,
    date:    "2026-12-04",
    title:   "100 Will Have to Wait",
    reason:  "No capture. The day got away from me.",
    preview: "Yesterday, I deliberately disconnected. Today, I think I enjoyed it a little too much.",
    record:  "December 4 was my second consecutive missed capture. The day got away from me, and I forgot to take my screenshot within the designated window.",
    remark:  "Honestly, the day just got away from me. Unlike yesterday, I did not make a conscious decision to skip my capture. However, I do think that on some subconscious level, yesterday's break from social media reminded me how nice it is to disconnect. There is something funny about spending an entire semester making a conscious effort to open an app that I might otherwise have been perfectly content leaving closed. Somewhere along the way, documenting my relationship with social media became its own reason to engage with it. I also find it pretty funny that after 99 captures, I have managed to miss two consecutive days when I am sitting right on the doorstep of a fairly significant milestone. You would think that alone would have been enough to remind me. Apparently, I was more comfortable being disconnected than I realized. Capture 100 will have to wait."
  },
     ,{
    id:    "100",
    week:  15,
    date:  "2026-12-05",
    time:  "18:15",
    title: "100 Captures, Two Kalshis, Zero Bets",
    dek:   "A single scroll. A larger story.",
    image: "images/capture-100.png",
    alt:   "An X For You feed with a live banner showing TEX vs UGA at halftime and a second tile at the right edge. Kalshi FC posts in capitals with siren emoji, 'IGOR THIAGO HAS DONE IT!!! BRENTFORD EQUALIZES ON THE LAST MINUTE!!! WHAT IS CITY DEFENSE DOING!!?' above a muted clip of a player in red and white stripes carrying a yellow ball from the goal, with a scorebug reading BRE 0-1 MCI at 87:52 and an overlay reading 'FOLLOW @TalkfootX.' Immediately below is a labeled Kalshi advertisement reading 'The next era of trading. The first US perpetuals exchange...' above a dark panel reading 'More Exposure Starts With One Slider' and a trading interface showing BTC Up at 6.1X, cut off at the bottom. At the top of the phone, a DoorDash indicator reads 'By 18:17' beside a clock reading 18:15.",
    tags:  ["milestone", "kalshi-fc", "kalshi", "the-second-item", "football", "always-live"],
    demand:   "sell",
    followed: true,
    obscured: false,
    cutOff:   true,

    preview: "After two consecutive missed captures, I finally made it to 100. " +
             "Apparently, Kalshi wanted to be here for the occasion. Twice.",

    pins: [
      { x: 70, y: 5.8,  label: "OUTSIDE THE FRAME", text: "Something considerably more important is scheduled to arrive in two minutes" },
      { x:  7, y: 32.6, label: "MILESTONE",         text: "An account associated with one of the most recurring themes of this project greets me for capture 100" },
      { x:  7, y: 45,   label: "INTEREST",          text: "A genuine interest of mine gives the brand a reason to occupy my attention without a direct sales pitch" },
      { x: 80, y: 75,   label: "REPETITION",        text: "The same brand occupies consecutive positions under two different identities" }
    ],

    record: "On December 5, 2026, at 6:15 p.m., I took this screenshot during " +
            "my first break at work. After missing December 3 and 4, I finally " +
            "reached my hundredth numbered capture. A live banner carried a " +
            "college football game, Texas against Georgia, at halftime. I was " +
            "also waiting for my DoorDash order, which was scheduled to arrive " +
            "in two minutes. I follow Kalshi FC.",

    remark: "Well, we made it. One hundred captures. And honestly, I could " +
            "not have scripted a more fitting way to reach this milestone. " +
            "After taking a relatively lengthy hiatus from trying to get me to " +
            "gamble, Kalshi decided to double dip. What makes this " +
            "particularly funny is that I actually follow Kalshi FC. I have " +
            "spent an entire semester rejecting this company's advances while " +
            "voluntarily consuming its football content. I suppose I have to " +
            "give them some credit for that. The two posts sitting one above " +
            "the other does not prove they were placed together, but it is the " +
            "shape this archive has been recording since week one. Reaching " +
            "100 captures has me reflecting on just how much work has gone " +
            "into this project and how much my approach has changed since " +
            "September. I started out looking for rage bait and ended up " +
            "documenting everything from gambling advertisements and sports " +
            "rivalries to my morning coffee, my relationship, and thirteen " +
            "years of anticipation for a video game. Somewhere along the way, " +
            "those seemingly insignificant details became some of my favorite " +
            "parts of the archive. And I think it is fitting that even in this " +
            "milestone capture, there is another little piece of my life " +
            "tucked away at the very top of the screen. Kalshi wanted my " +
            "money. I was wondering where my food was. Two minutes away, " +
            "apparently."
  },
  /* Add the next capture below, after a comma:

  ,{
    id:    "002",
    week:  1,
    date:  "2026-08-26",
    time:  "09:04",
    title: "",
    dek:   "",
    image: "images/capture-002.png",
    alt:   "",
    tags:  [],
    preview: "",
    pins: [
      { x: 50, y: 30, label: "", text: "" }
    ],
    record: "",
    remark: ""
  }

  */

];
