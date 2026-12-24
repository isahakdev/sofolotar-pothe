"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { articleCategories, articles } from "./articles";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const img = (n: string) => `${BASE}/images/${n}.svg`;
type Lang = "bn" | "en";
type L = { bn: string; en: string };

const stages: { icon: string; img: string; name: L; tag: L; title: L; body: L; points: L[] }[] = [
  {
    icon: "🌰", img: "seed",
    name: { bn: "বীজ", en: "Seed" },
    tag: { bn: "ব্যর্থতা", en: "Failure" },
    title: { bn: "মাটির নিচের অন্ধকারই শুরু", en: "It begins in the dark, underground" },
    body: {
      bn: "বীজ যখন মাটিতে পড়ে, বাইরে থেকে কিছুই দেখা যায় না। ব্যর্থতাও ঠিক তেমন — পরীক্ষায় খারাপ ফল, চাকরিতে প্রত্যাখ্যান, ব্যবসায় লোকসান। কিন্তু বীজ মরে যায়নি; সে ভেতরে ভেতরে তৈরি হচ্ছে। ব্যর্থতা শেষ নয়, এটা শুরুর আগের নীরব প্রস্তুতি।",
      en: "When a seed falls into the soil, nothing is visible from above. Failure feels the same — a bad exam, a rejected application, a business loss. But the seed is not dead; it is preparing inside. Failure is not the end, it is the quiet preparation before the beginning.",
    },
    points: [
      { bn: "ব্যর্থতাকে লুকিয়ো না — লিখে রাখো, ঠিক কী ঘটেছিল", en: "Don't hide the failure — write down exactly what happened" },
      { bn: "নিজেকে দোষ না দিয়ে কারণ খোঁজো: দক্ষতা, কৌশল, নাকি সময়?", en: "Find the cause, not blame: skill, strategy, or timing?" },
      { bn: "মনে রাখো — প্রতিটি ফুলই একদিন মাটির নিচে ছিল", en: "Remember — every flower was once underground" },
    ],
  },
  {
    icon: "🌱", img: "sprout",
    name: { bn: "অঙ্কুর", en: "Sprout" },
    tag: { bn: "চেষ্টা", en: "Effort" },
    title: { bn: "ছোট্ট সবুজ মাথা তোলে", en: "A small green head rises" },
    body: {
      bn: "অঙ্কুর মাটি ফুঁড়ে ওঠে ধীরে ধীরে — একদিনে নয়। তোমার চেষ্টাও তেমন: প্রতিদিনের ছোট ছোট পদক্ষেপ, আবার শুরু করা, নতুন করে শেখা। বাইরে থেকে ছোট মনে হলেও এটাই সবচেয়ে সাহসী ধাপ — কারণ এখানেই অনেকে থেমে যায়।",
      en: "A sprout pushes through the soil slowly — never in one day. Your effort is the same: small daily steps, starting again, learning anew. It may look small from outside, but this is the bravest stage — because this is where most people stop.",
    },
    points: [
      { bn: "বড় লক্ষ্যকে আজকের ছোট কাজে ভাগ করো", en: "Break the big goal into today's small task" },
      { bn: "আগের ভুল থেকে একটা জিনিস বদলে আবার চেষ্টা করো", en: "Change one thing from the last mistake and try again" },
      { bn: "অগ্রগতি মাপো নিজের গতকালের সঙ্গে, অন্যের সঙ্গে নয়", en: "Measure progress against your yesterday, not others" },
    ],
  },
  {
    icon: "🌿", img: "bud",
    name: { bn: "কুঁড়ি", en: "Bud" },
    tag: { bn: "ধৈর্য", en: "Patience" },
    title: { bn: "ফোটার আগের অপেক্ষা", en: "The wait before blooming" },
    body: {
      bn: "কুঁড়ি তৈরি, কিন্তু এখনো ফোটেনি। এই ধাপে সবচেয়ে বেশি ধৈর্য লাগে — কাজ চলছে, ফল আসছে না। অনেকে এই সময়েই হাল ছেড়ে দেয়, ঠিক ফোটার আগের মুহূর্তে। কুঁড়িকে জোর করে খোলা যায় না; তাকে সময়, পানি আর আলো দিতে হয়।",
      en: "The bud is formed, but not yet open. This stage needs the most patience — the work continues, the result hasn't arrived. Many quit here, right before blooming. A bud cannot be forced open; it needs time, water and light.",
    },
    points: [
      { bn: "ফল না এলেও রুটিন ধরে রাখো — ধারাবাহিকতাই পানি", en: "Keep the routine even without results — consistency is the water" },
      { bn: "মতামত নাও, কৌশল শোধরাও, কিন্তু থামো না", en: "Take feedback, refine strategy, but don't stop" },
      { bn: "বিশ্রাম নাও — ক্লান্ত গাছ ফুল ফোটায় না", en: "Rest — an exhausted plant does not bloom" },
    ],
  },
  {
    icon: "🌼", img: "flower",
    name: { bn: "ফুল", en: "Flower" },
    tag: { bn: "সফলতা", en: "Success" },
    title: { bn: "ডেইজি ফুটলো রোদে", en: "The daisy blooms in the sun" },
    body: {
      bn: "একদিন সকালে ফুল ফোটে — সাদা পাপড়ি, হলুদ মাঝখান, চারদিকে সবুজ। মানুষ শুধু ফুলটাই দেখে, মাটির নিচের দিনগুলো দেখে না। কিন্তু তুমি জানো — এই ফুলের প্রতিটি পাপড়িতে লুকিয়ে আছে একেকটা ব্যর্থতা, একেকটা চেষ্টা, একেকটা ধৈর্যের দিন।",
      en: "One morning the flower opens — white petals, a golden centre, green all around. People see only the flower, never the days underground. But you know — every petal hides a failure, an effort, a day of patience.",
    },
    points: [
      { bn: "সফলতা ভাগ করে নাও — তোমার গল্প অন্যের বীজ হবে", en: "Share the success — your story becomes someone else's seed" },
      { bn: "কৃতজ্ঞ থাকো যারা অঙ্কুরের দিনে পাশে ছিল", en: "Stay grateful to those who stood by during sprout days" },
      { bn: "নতুন বীজ বোনো — ফুল মানেই যাত্রার শেষ নয়", en: "Plant a new seed — blooming is not the end of the journey" },
    ],
  },
];

const stories: { icon: string; name: L; role: L; body: L; lesson: L; meta: L }[] = [
  {
    icon: "💡",
    name: { bn: "থমাস এডিসন", en: "Thomas Edison" },
    role: { bn: "উদ্ভাবক · মেনলো পার্ক গবেষণাগার", en: "Inventor · Menlo Park laboratory" },
    body: {
      bn: "এডিসনের দল ব্যবহারযোগ্য বৈদ্যুতিক বাতির জন্য শত শত ফিলামেন্ট উপাদান পরীক্ষা করেছিল। ১৮৭৯ সালের অক্টোবরে কার্বনাইজড সুতো ১৩ ঘণ্টার বেশি জ্বললো, পরে বাঁশের ফিলামেন্ট টিকলো হাজার ঘণ্টারও বেশি। জনপ্রিয় “১০,০০০ বার ব্যর্থ” সংখ্যাটি যাচাই করা হিসাব নয় — আসল শিক্ষা হলো পদ্ধতিগত পরীক্ষা আর দলগত অধ্যবসায়।",
      en: "Edison's team tested hundreds of filament materials for a practical electric lamp. In October 1879 a carbonized cotton thread burned for over 13 hours; later a bamboo filament lasted over a thousand hours. The popular “10,000 failures” figure is not a verified count — the real lesson is systematic testing and team persistence.",
    },
    lesson: { bn: "শিক্ষা: প্রতিটি ব্যর্থ পরীক্ষা একটা ভুল পথ বাদ দেয় — সেটাই অগ্রগতি।", en: "Lesson: every failed test eliminates a wrong path — that is progress." },
    meta: { bn: "১৮৭৯ · মেনলো পার্ক, নিউ জার্সি", en: "1879 · Menlo Park, New Jersey" },
  },
  {
    icon: "📚",
    name: { bn: "জে. কে. রাউলিং", en: "J.K. Rowling" },
    role: { bn: "লেখক · হ্যারি পটার", en: "Author · Harry Potter" },
    body: {
      bn: "“হ্যারি পটার অ্যান্ড দ্য ফিলোসফার্স স্টোন”-এর পাণ্ডুলিপি বারোটি প্রকাশনা সংস্থা ফিরিয়ে দিয়েছিল। অবশেষে ব্লুমসবারি ১৯৯৬ সালে মাত্র ২,৫০০ পাউন্ড অগ্রিমে বইটি নেয়, আর ১৯৯৭ সালের ২৬ জুন তা প্রকাশিত হয়। বারোটা “না”-এর পর তেরো নম্বর দরজাটাই খুলেছিল।",
      en: "Twelve publishing houses turned down the manuscript of “Harry Potter and the Philosopher's Stone”. Bloomsbury finally took it in 1996 for a £2,500 advance, and it was published on 26 June 1997. After twelve “no”s, the thirteenth door opened.",
    },
    lesson: { bn: "শিক্ষা: একজনের “না” সবার রায় নয় — কাজটা আবার পাঠাও।", en: "Lesson: one person's “no” is not everyone's verdict — send the work out again." },
    meta: { bn: "প্রকাশ ১৯৯৭", en: "Published 1997" },
  },
  {
    icon: "🌐",
    name: { bn: "জ্যাক মা", en: "Jack Ma" },
    role: { bn: "প্রতিষ্ঠাতা · আলিবাবা", en: "Founder · Alibaba" },
    body: {
      bn: "জ্যাক মার নিজের বর্ণনা অনুযায়ী, তিনি প্রায় ৩০টি চাকরিতে প্রত্যাখ্যাত হয়েছিলেন — কেএফসিতে ২৪ জন আবেদনকারীর মধ্যে ২৩ জন চাকরি পেলেও তিনি পাননি, হার্ভার্ডেও দশবার আবেদন করে ব্যর্থ হন। ১৯৯৯ সালে ১৭ জন সঙ্গীসহ প্রায় ৬০,০০০ ডলার পুঁজি নিয়ে হাংজৌর অ্যাপার্টমেন্ট থেকে আলিবাবা শুরু করেন; ২০১৪ সালে এর আইপিও ছিল তখনকার সবচেয়ে বড়।",
      en: "By Jack Ma's own account, he was rejected from around 30 jobs — at KFC, 23 of 24 applicants were hired and he was the one turned away — and Harvard rejected him ten times. In 1999 he started Alibaba from a Hangzhou apartment with 17 partners and about $60,000; its 2014 IPO was the largest on record at the time.",
    },
    lesson: { bn: "শিক্ষা: প্রত্যাখ্যান তোমার মূল্য নয়, শুধু একটা দরজার উত্তর।", en: "Lesson: rejection is not your worth, only one door's answer." },
    meta: { bn: "আলিবাবা প্রতিষ্ঠা ১৯৯৯ · আইপিও ২০১৪", en: "Alibaba founded 1999 · IPO 2014" },
  },
  {
    icon: "🏍️",
    name: { bn: "সোইচিরো হোন্ডা", en: "Soichiro Honda" },
    role: { bn: "প্রতিষ্ঠাতা · হোন্ডা মোটর", en: "Founder · Honda Motor" },
    body: {
      bn: "হোন্ডার প্রথম পিস্টন রিংয়ের ব্যাচে ৫০টির মধ্যে মাত্র ৩টি টয়োটার মান পরীক্ষায় পাস করেছিল। তিনি আবার পড়াশোনায় ফিরে ধাতুবিদ্যা শিখলেন। পরে বোমা হামলায় (১৯৪৪) এক কারখানা আর ভূমিকম্পে (১৯৪৫) আরেকটি ধ্বংস হলো। তবু ১৯৪৮ সালের ২৪ সেপ্টেম্বর তিনি হোন্ডা মোটর কোম্পানি প্রতিষ্ঠা করেন।",
      en: "In Honda's first batch of piston rings, only 3 of 50 passed Toyota's inspection. He went back to study metallurgy. Later bombing (1944) destroyed one plant and an earthquake (1945) collapsed another. Still, on 24 September 1948 he founded the Honda Motor Company.",
    },
    lesson: { bn: "শিক্ষা: জানা না থাকলে শিখতে ফিরে যাও — লজ্জা নয়, শক্তি।", en: "Lesson: when you don't know, go back and learn — strength, not shame." },
    meta: { bn: "হোন্ডা মোটর ১৯৪৮", en: "Honda Motor 1948" },
  },
  {
    icon: "🍗",
    name: { bn: "হারল্যান্ড স্যান্ডার্স", en: "Harland Sanders" },
    role: { bn: "প্রতিষ্ঠাতা · কেএফসি", en: "Founder · KFC" },
    body: {
      bn: "স্যান্ডার্স ১৯৫২ সালে ৬২ বছর বয়সে প্রথম ফ্র্যাঞ্চাইজি দেন। এরপর নতুন মহাসড়ক তাঁর রেস্তোরাঁর পাশ কাটিয়ে যাওয়ায় ১৯৫৬ সালে দোকান বিক্রি করে দিতে হয়। তবু তিনি রেসিপি নিয়ে রাস্তায় নামলেন; ১৯৬৪ সালের মধ্যে ৬০০-র বেশি আউটলেট হলো এবং কোম্পানি বিক্রি হলো ২০ লাখ ডলারে। “১,০০৯ বার প্রত্যাখ্যান”-এর গল্পটির কোনো নির্ভরযোগ্য প্রমাণ নেই — সত্যি গল্পটাই যথেষ্ট শক্তিশালী।",
      en: "Sanders sold his first franchise in 1952 at age 62. Then a new interstate bypassed his restaurant, forcing its sale in 1956. He took his recipe on the road anyway; by 1964 there were over 600 outlets and the company sold for $2 million. The “1,009 rejections” tale has no reliable evidence — the true story is strong enough.",
    },
    lesson: { bn: "শিক্ষা: বয়স বা বিপর্যয় নয় — আবার শুরু করার সিদ্ধান্তই আসল।", en: "Lesson: not age or disaster — the decision to start again is what counts." },
    meta: { bn: "প্রথম ফ্র্যাঞ্চাইজি ১৯৫২ · বিক্রি ১৯৬৪", en: "First franchise 1952 · sold 1964" },
  },
];

const lessons: { icon: string; title: L; body: L }[] = [
  { icon: "🧠", title: { bn: "বৃদ্ধির মানসিকতা (Growth Mindset)", en: "Growth mindset" },
    body: { bn: "স্ট্যানফোর্ডের মনোবিজ্ঞানী ক্যারল ডুয়েকের গবেষণা বলছে — যারা বিশ্বাস করে দক্ষতা চেষ্টা, সঠিক কৌশল আর অন্যের সাহায্যে বাড়ানো যায়, তারা ব্যর্থতাকে নিজের পরিচয়ের রায় না ভেবে শেখার তথ্য হিসেবে দেখে।", en: "Stanford psychologist Carol Dweck's research shows people who believe ability can grow through effort, good strategies and help from others treat failure as information, not a verdict on who they are." } },
  { icon: "🔁", title: { bn: "ভুল থেকে শেখা, হুবহু পুনরাবৃত্তি নয়", en: "Learn, don't just repeat" },
    body: { bn: "একই কাজ একইভাবে বারবার করা অধ্যবসায় নয়। প্রতিবার একটা জিনিস বদলাও — কৌশল, প্রস্তুতি বা পরিবেশ — তাহলেই প্রতিটি ব্যর্থতা পরের চেষ্টাকে শক্তিশালী করে।", en: "Repeating the same thing the same way is not persistence. Change one thing each time — strategy, preparation or environment — so every failure strengthens the next attempt." } },
  { icon: "🎯", title: { bn: "ছোট জয় জমাও", en: "Stack small wins" },
    body: { bn: "বীজ একদিনে ফুল হয় না। প্রতিদিনের ছোট অগ্রগতি — কিছুক্ষণ পড়া, একটা আবেদন, একটা অনুশীলন — জমতে জমতে একদিন বড় ফল হয়।", en: "A seed doesn't bloom in a day. Small daily progress — a little study, one application, one practice session — compounds into a big result." } },
  { icon: "🤝", title: { bn: "সাহায্য চাওয়া দুর্বলতা নয়", en: "Asking for help is not weakness" },
    body: { bn: "হোন্ডা ধাতুবিদ্যা শিখতে ক্লাসে ফিরেছিলেন, রাউলিংয়ের পাশে ছিল একজন এজেন্ট। শিক্ষক, বন্ধু বা মেন্টরের কাছে যাওয়া বৃদ্ধিরই অংশ।", en: "Honda went back to class to learn metallurgy; Rowling had an agent in her corner. Turning to a teacher, friend or mentor is part of growing." } },
  { icon: "🌧️", title: { bn: "খারাপ দিন মানেই খারাপ জীবন নয়", en: "A bad day is not a bad life" },
    body: { bn: "বৃষ্টি গাছের শত্রু নয়, বরং পানির উৎস। কঠিন সময় সাময়িক — আজকের ঝড় আগামীকালের সবুজের প্রস্তুতি হতে পারে।", en: "Rain is not the plant's enemy; it is its water. Hard times are temporary — today's storm can prepare tomorrow's green." } },
  { icon: "📓", title: { bn: "নিজের যাত্রা লিখে রাখো", en: "Write your journey down" },
    body: { bn: "কী চেষ্টা করলে, কী শিখলে — লিখে রাখলে অগ্রগতি চোখে পড়ে, আর হতাশার দিনে সেই পাতাগুলোই প্রমাণ দেয় তুমি কতদূর এসেছো।", en: "Write what you tried and learned. Progress becomes visible, and on hopeless days those pages prove how far you have come." } },
];

const habits: { icon: string; title: L; sub: L }[] = [
  { icon: "🌅", title: { bn: "আজকের একটা লক্ষ্য লিখলাম", en: "Wrote today's one goal" }, sub: { bn: "ছোট, স্পষ্ট, আজই করা যায় এমন", en: "Small, clear, doable today" } },
  { icon: "📖", title: { bn: "কিছুক্ষণ শিখলাম / পড়লাম", en: "Learned / read for a while" }, sub: { bn: "বই, কোর্স বা অনুশীলন — যেকোনো", en: "Book, course or practice — anything" } },
  { icon: "🔁", title: { bn: "একটা ভুল থেকে শিক্ষা লিখলাম", en: "Wrote one lesson from a mistake" }, sub: { bn: "কী বদলাবো পরেরবার?", en: "What will I change next time?" } },
  { icon: "🚶", title: { bn: "শরীর নাড়ালাম — হাঁটা বা ব্যায়াম", en: "Moved my body — walk or exercise" }, sub: { bn: "গাছেরও রোদ লাগে, তোমারও", en: "Plants need sunlight; so do you" } },
  { icon: "🤝", title: { bn: "কারো কাছে মতামত বা সাহায্য চাইলাম", en: "Asked someone for feedback or help" }, sub: { bn: "একটা মেসেজই যথেষ্ট", en: "One message is enough" } },
  { icon: "🌙", title: { bn: "ঘুমানোর আগে কৃতজ্ঞতার একটা কথা", en: "One gratitude before sleep" }, sub: { bn: "আজ কোন ছোট জিনিসটা ভালো ছিল?", en: "What small thing went well today?" } },
];

const quotes: { text: L; who: string; src: L }[] = [
  { text: { bn: "“তলানিতে পৌঁছানোই হয়ে উঠলো সেই শক্ত ভিত্তি, যার ওপর আমি আমার জীবন আবার গড়লাম।”", en: "“And so rock bottom became the solid foundation on which I rebuilt my life.”" },
    who: "J.K. Rowling", src: { bn: "হার্ভার্ড সমাবর্তন বক্তৃতা, ৫ জুন ২০০৮", en: "Harvard commencement address, 5 June 2008" } },
  { text: { bn: "“ব্যর্থতা হলো আরও বুদ্ধিমত্তার সঙ্গে আবার শুরু করার সুযোগ মাত্র।”", en: "“Failure is only the opportunity more intelligently to begin again.”" },
    who: "Henry Ford", src: { bn: "My Life and Work (১৯২২)", en: "My Life and Work (1922)" } },
  { text: { bn: "“সফলতা আসে বারবার ব্যর্থতা আর আত্মবিশ্লেষণের মধ্য দিয়ে। আমার সফলতা সেই ১ শতাংশ, যা এসেছে ৯৯ শতাংশ ব্যর্থতা থেকে।”", en: "“Success can only be achieved through repeated failure and introspection. In fact, success represents the 1% of your work which results only from the 99% that is called failure.”" },
    who: "Soichiro Honda", src: { bn: "হোন্ডার প্রতিষ্ঠাতার উক্তি হিসেবে উদ্ধৃত", en: "Quoted as the Honda founder's words" } },
  { text: { bn: "“কোনো কিছুতে ব্যর্থ না হয়ে বাঁচা অসম্ভব — যদি না তুমি এত সাবধানে বাঁচো যে বাঁচাই হয় না; সেক্ষেত্রে তুমি এমনিতেই ব্যর্থ।”", en: "“It is impossible to live without failing at something, unless you live so cautiously that you might as well not have lived at all — in which case, you fail by default.”" },
    who: "J.K. Rowling", src: { bn: "হার্ভার্ড সমাবর্তন বক্তৃতা, ২০০৮", en: "Harvard commencement address, 2008" } },
  { text: { bn: "“অ্যাপল থেকে বরখাস্ত হওয়াটাই আমার জীবনের সেরা ঘটনা ছিল। সফলতার ভার নেমে গিয়ে আবার নতুন করে শুরু করার হালকা ভাব ফিরে এসেছিল।”", en: "“Getting fired from Apple was the best thing that could have ever happened to me. The heaviness of being successful was replaced by the lightness of being a beginner again.”" },
    who: "Steve Jobs", src: { bn: "স্ট্যানফোর্ড সমাবর্তন বক্তৃতা, ১২ জুন ২০০৫", en: "Stanford commencement address, 12 June 2005" } },
  { text: { bn: "“তুমি তোমার লক্ষ্যের স্তরে ওঠো না, তুমি তোমার পদ্ধতির (সিস্টেমের) স্তরে নেমে আসো।”", en: "“You do not rise to the level of your goals. You fall to the level of your systems.”" },
    who: "James Clear", src: { bn: "Atomic Habits (২০১৮)", en: "Atomic Habits (2018)" } },
  { text: { bn: "“চেষ্টা করেছো। ব্যর্থ হয়েছো। তাতে কী। আবার চেষ্টা করো। আবার ব্যর্থ হও। আরও ভালোভাবে ব্যর্থ হও।”", en: "“Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.”" },
    who: "Samuel Beckett", src: { bn: "Worstward Ho (১৯৮৩)", en: "Worstward Ho (1983)" } },
];

const faqs: { q: L; a: L }[] = [
  { q: { bn: "ব্যর্থ হলে প্রথমে কী করা উচিত?", en: "What should I do first after failing?" },
    a: { bn: "আগে নিজেকে একটু সময় দাও — হতাশা স্বাভাবিক। তারপর ঠান্ডা মাথায় লিখে ফেলো: ঠিক কী ঘটেছিল, কোন অংশটা তোমার নিয়ন্ত্রণে ছিল, আর পরেরবার একটা কোন জিনিস বদলাবে। বীজও মাটিতে কিছুদিন চুপ করে থাকে, তারপর অঙ্কুর তোলে।", en: "Give yourself a little time first — disappointment is normal. Then calmly write down what happened, which part was in your control, and one thing you will change next time. A seed also rests quietly in the soil before it sprouts." } },
  { q: { bn: "কখন চেষ্টা চালিয়ে যাবো, কখন থামবো?", en: "When should I keep trying, and when should I stop?" },
    a: { bn: "কোনো জাদুকরী নিয়ম নেই। প্রতিবার যদি নতুন কিছু শেখো আর কৌশল বদলাও, চেষ্টা চালিয়ে যাওয়ার মানে আছে। কিন্তু একই পথে বারবার একই ফল এলে পথ বদলানোও বুদ্ধিমানের কাজ — থামা আর দিক বদলানো এক নয়।", en: "There is no magic rule. If each attempt teaches you something and you adjust your strategy, continuing makes sense. But if the same path keeps giving the same result, changing direction is wisdom — stopping and redirecting are not the same." } },
  { q: { bn: "অন্যরা এগিয়ে যাচ্ছে, আমি পিছিয়ে — কী করবো?", en: "Others are ahead and I feel behind — what do I do?" },
    a: { bn: "প্রতিটি গাছের ফোটার মৌসুম আলাদা। অন্যের ফুল দেখে নিজের বীজকে দোষ দিয়ো না। তুলনা করো নিজের গত মাসের সঙ্গে: আজ তুমি কি একটু হলেও এগিয়েছো? সেটাই আসল অগ্রগতি।", en: "Every plant has its own blooming season. Don't blame your seed for someone else's flower. Compare with your own last month: are you even slightly ahead? That is real progress." } },
  { q: { bn: "এই ওয়েবসাইটের গল্পগুলো কি সত্যি?", en: "Are the stories on this site true?" },
    a: { bn: "হ্যাঁ — প্রতিটি গল্প যাচাই করা তথ্যের ওপর ভিত্তি করে লেখা, আর যেখানে জনপ্রিয় গল্পে অতিরঞ্জন আছে (যেমন এডিসনের “১০,০০০ বার” বা স্যান্ডার্সের “১,০০৯ বার প্রত্যাখ্যান”), সেখানে তা স্পষ্ট করে বলা হয়েছে। অনুপ্রেরণার জন্য মিথ্যে সংখ্যার দরকার নেই।", en: "Yes — each story is based on checked facts, and where popular versions exaggerate (like Edison's “10,000 times” or Sanders' “1,009 rejections”), that is stated clearly. Inspiration doesn't need invented numbers." } },
  { q: { bn: "প্রতিদিনের চেকলিস্ট কি সংরক্ষিত থাকে?", en: "Is the daily checklist saved?" },
    a: { bn: "হ্যাঁ, তোমার ব্রাউজারেই (localStorage) সংরক্ষিত থাকে — কোনো সার্ভারে পাঠানো হয় না। নতুন দিনে চেকলিস্ট নিজে থেকেই নতুন করে শুরু হয়।", en: "Yes, it is saved in your own browser (localStorage) — nothing is sent to a server. On a new day the checklist starts fresh automatically." } },
];

const ui = {
  brand: { bn: "বীজ থেকে ফুল", en: "Seed to Flower" },
  brandSub: { bn: "সফলতার পথে", en: "The Path to Success" },
  menu: { bn: "মেনু", en: "Menu" },
  closeMenu: { bn: "মেনু বন্ধ করো", en: "Close menu" },
  backTop: { bn: "উপরে যাও", en: "Back to top" },
  skip: { bn: "মূল অংশে যাও", en: "Skip to content" },
  footAuthor: { bn: "তৈরি করেছেন", en: "Created by" },
  footAuthorRole: { bn: "ওয়েব ডেভেলপার · আধুনিক ওয়েবসাইট বানাই AI দিয়ে", en: "Web developer · Building modern websites with AI" },
  footConnect: { bn: "যোগাযোগ", en: "Connect" },
  footRights: { bn: "সর্বস্বত্ব সংরক্ষিত।", en: "All rights reserved." },
  nav: [
    { href: "#journey", label: { bn: "যাত্রা", en: "Journey" } },
    { href: "#stories", label: { bn: "সত্যি গল্প", en: "True Stories" } },
    { href: "#lessons", label: { bn: "শিক্ষা", en: "Lessons" } },
    { href: "#habits", label: { bn: "প্রতিদিনের অভ্যাস", en: "Daily Habits" } },
    { href: "#articles", label: { bn: "আর্টিকেল", en: "Articles" } },
    { href: "#quotes", label: { bn: "উক্তি", en: "Quotes" } },
    { href: "#faq", label: { bn: "জিজ্ঞাসা", en: "FAQ" } },
  ],
  heroEyebrow: { bn: "🌼 ডেইজির গল্প · ব্যর্থতা থেকে সফলতা", en: "🌼 The daisy's story · Failure to success" },
  heroTitle: { bn: "বীজ থেকে ফুল — সফলতার পথে", en: "From Seed to Flower — The Path to Success" },
  heroQuote: { bn: "“সফলতা আসার আগে কিছু ব্যর্থতা থাকবেই।”", en: "“Before success, there will be some failures.”" },
  heroSub: {
    bn: "একটা ছোট্ট ডেইজি ফুলের ছবি থেকে এই যাত্রা: বীজ, অঙ্কুর, কুঁড়ি, তারপর ফুল। তোমার জীবনের প্রতিটি ব্যর্থতাও ঠিক তেমনই — মাটির নিচের অন্ধকার থেকে রোদে ফোটার প্রস্তুতি।",
    en: "This journey begins with a small daisy: seed, sprout, bud, then flower. Every failure in your life is the same — preparation in the dark underground for blooming in the sun.",
  },
  cta1: { bn: "যাত্রা শুরু করো 🌱", en: "Start the journey 🌱" },
  cta2: { bn: "সত্যি গল্প পড়ো", en: "Read true stories" },
  heroBadge: { bn: "🌼 ডেইজি — ধৈর্যের ফুল", en: "🌼 Daisy — the flower of patience" },
  stats: [
    { n: "🌱", label: { bn: "বীজ থেকে ফুলের যাত্রা", en: "the seed-to-flower journey" } },
    { n: "🌼", label: { bn: "যাচাই করা সত্যি গল্প", en: "verified true stories" } },
    { n: "📚", label: { bn: "বাস্তববাদী আর্টিকেল", en: "realistic articles" } },
    { n: "🌿", label: { bn: "উদ্ভিদ বিজ্ঞান ও প্রতিদিনের অভ্যাস", en: "plant science & daily habits" } },
  ],
  journeyEyebrow: { bn: "ইন্টার‌্যাক্টিভ যাত্রা", en: "Interactive journey" },
  journeyTitle: { bn: "বীজ থেকে ফুলের যাত্রা", en: "The seed-to-flower journey" },
  journeyLead: { bn: "প্রতিটি ধাপে চাপ দাও, অথবা “পরের ধাপ” দিয়ে এগিয়ে যাও। দেখো কীভাবে ব্যর্থতা ধীরে ধীরে সফলতায় বদলে যায়।", en: "Tap each stage, or move forward with “Next stage”. See how failure slowly transforms into success." },
  prev: { bn: "← আগের ধাপ", en: "← Previous" },
  next: { bn: "পরের ধাপ →", en: "Next stage →" },
  restart: { bn: "↺ আবার বীজ থেকে শুরু", en: "↺ Restart from the seed" },
  storiesEyebrow: { bn: "বাস্তব জীবন", en: "Real life" },
  storiesTitle: { bn: "যারা ব্যর্থ হয়ে ফুটেছিল", en: "Those who failed, then bloomed" },
  storiesLead: { bn: "এগুলো রূপকথা নয় — যাচাই করা তথ্যের গল্প। যেখানে জনপ্রিয় সংখ্যা অতিরঞ্জিত, সেখানে সত্যিটাই বলা হয়েছে।", en: "These are not fairy tales — stories built on checked facts. Where popular numbers are exaggerated, the truth is stated instead." },
  lessonsEyebrow: { bn: "মনোবিজ্ঞান ও অভ্যাস", en: "Psychology & habits" },
  lessonsTitle: { bn: "ফুল ফোটানোর শিক্ষা", en: "Lessons for blooming" },
  lessonsLead: { bn: "গবেষণা আর বাস্তব অভিজ্ঞতা থেকে নেওয়া শিক্ষা, যা ব্যর্থতাকে বৃদ্ধিতে বদলে দেয়।", en: "Lessons from research and real experience that turn failure into growth." },
  habitsEyebrow: { bn: "আজকের যত্ন", en: "Today's care" },
  habitsTitle: { bn: "প্রতিদিনের পানি দেওয়ার তালিকা", en: "Your daily watering checklist" },
  habitsLead: { bn: "গাছকে প্রতিদিন পানি দিতে হয়, নিজেকেও। আজকের ছোট কাজগুলো শেষ করে টিক দাও — অগ্রগতি তোমার ব্রাউজারেই সংরক্ষিত থাকবে।", en: "A plant needs water every day; so do you. Tick off today's small tasks — progress is saved in your browser." },
  progressTitle: { bn: "আজকের বৃদ্ধি", en: "Today's growth" },
  progressMsg: [
    { bn: "বীজ মাটিতে আছে — প্রথম কাজটা শুরু করো 🌰", en: "The seed is in the soil — start the first task 🌰" },
    { bn: "অঙ্কুর উঠছে — চালিয়ে যাও 🌱", en: "The sprout is rising — keep going 🌱" },
    { bn: "কুঁড়ি তৈরি হচ্ছে — আরেকটু ধৈর্য 🌿", en: "The bud is forming — a little more patience 🌿" },
    { bn: "আজ ফুল ফুটলো! সব কাজ শেষ 🌼", en: "You bloomed today! All tasks done 🌼" },
  ],
  resetDay: { bn: "আজকের তালিকা রিসেট করো", en: "Reset today's list" },
  quotesEyebrow: { bn: "কথা যারা বলেছেন, সত্যিই বলেছেন", en: "Words really spoken" },
  quotesTitle: { bn: "অনুপ্রেরণার উক্তি", en: "Words to grow by" },
  quotesLead: { bn: "প্রতিটি উক্তির সঙ্গে আসল সূত্র দেওয়া আছে — ভুল নামে চালানো বিখ্যাত লাইন এখানে নেই।", en: "Every quote carries its real source — no famous lines under wrong names here." },
  faqEyebrow: { bn: "মনের প্রশ্ন", en: "Questions of the heart" },
  faqTitle: { bn: "সাধারণ জিজ্ঞাসা", en: "Frequently asked questions" },
  artEyebrow: { bn: "📚 আর্টিকেল লাইব্রেরি", en: "📚 Article library" },
  artTitle: { bn: "বাস্তববাদী আর্টিকেল", en: "Realistic Articles" },
  artLead: { bn: "ব্যর্থতা, ধৈর্য, অভ্যাস, সফলতার গল্প, মনোভাব আর উদ্ভিদ বিজ্ঞান — প্রতিটি লেখা দীর্ঘ ও বিস্তারিত—উপশিরোনাম, গভীর ব্যাখ্যা, বাস্তব উদাহরণ, ভুল ধারণা আর ব্যবহারিক ধাপসহ; সবই যাচাই করা তথ্য ও বাস্তব পরামর্শভিত্তিক; অতিরঞ্জিত গল্প নেই, যেখানে জনপ্রিয় দাবি অপ্রমাণিত সেখানে তা স্পষ্ট বলা হয়েছে। উদ্ভিদ নিয়ে লেখাগুলোতে আছে বীজের অঙ্কুরোদগম, সালোকসংশ্লেষণ, শিকড়, মাটি, পানি, আলো, পরাগায়ন, বাঁশ, কলা, বীজ ব্যাংক, টিস্যু কালচার আর জলজ উদ্ভিদের বিজ্ঞান।", en: "Failure, patience, habits, success stories, mindset and plant science — each one long and detailed, with subheadings, deep explanation, real examples, misconceptions and practical steps; all grounded in checked facts and practical advice; no exaggeration, and unverified popular claims are flagged. The plant articles cover germination, photosynthesis, roots, soil, water, light, pollination, bamboo, banana, seed banks, tissue culture and aquatic plants. Full article text is in Bengali." },
  artSearch: { bn: "আর্টিকেল খুঁজুন…", en: "Search articles…" },
  artAll: { bn: "সব", en: "All" },
  artRead: { bn: "পড়ুন →", en: "Read →" },
  artMin: { bn: "মিনিটে পড়া যাবে", en: "min read" },
  artNone: { bn: "কোনো আর্টিকেল পাওয়া যায়নি — অন্য শব্দে খুঁজুন।", en: "No articles found — try another word." },
  artMore: { bn: "আরও আর্টিকেল দেখুন", en: "Show more articles" },
  artClose: { bn: "বন্ধ করুন ✕", en: "Close ✕" },
  artPrev: { bn: "← আগের আর্টিকেল", en: "← Previous article" },
  artNext: { bn: "পরের আর্টিকেল →", en: "Next article →" },
  artBodyNote: { bn: "", en: "Full article text is in Bengali." },
  footAbout: {
    bn: "একটা ডেইজি ফুলের ছবি আর একটা লাইন — “সফলতা আসার আগে কিছু ব্যর্থতা থাকবেই” — থেকে তৈরি এই ওয়েবসাইট। ব্যর্থতাকে ভয় নয়, বীজ হিসেবে দেখার আমন্ত্রণ।",
    en: "Built from a daisy photo and one line — “Before success, there will be some failures.” An invitation to see failure not as fear, but as a seed.",
  },
  footExplore: { bn: "ঘুরে দেখো", en: "Explore" },
  footStages: { bn: "বৃদ্ধির ধাপ", en: "Growth stages" },
  footBottom: { bn: "🌼 বীজ থেকে ফুল — সফলতার পথে · তোমার ফুল ফোটার দিন আসবেই।", en: "🌼 From Seed to Flower — your blooming day will come." },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const [stage, setStage] = useState(0);
  const [quote, setQuote] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [done, setDone] = useState<boolean[]>(Array(habits.length).fill(false));
  const [artCat, setArtCat] = useState("all");
  const [artQuery, setArtQuery] = useState("");
  const [artShown, setArtShown] = useState(12);
  const [openArt, setOpenArt] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("top");
  const readerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => { readerRef.current?.scrollTo({ top: 0 }); }, [openArt]);
  const filteredArts = useMemo(() => {
    const q = artQuery.trim().toLowerCase();
    return articles.filter((a) =>
      (artCat === "all" || a.cat === artCat) &&
      (!q || a.title.bn.toLowerCase().includes(q) || a.title.en.toLowerCase().includes(q) ||
        a.summary.bn.toLowerCase().includes(q) || a.summary.en.toLowerCase().includes(q)));
  }, [artCat, artQuery]);
  const currentArt = openArt !== null ? articles.find((a) => a.id === openArt) : undefined;
  const catOf = (id: string) => articleCategories.find((c) => c.id === id);
  const t = (x: L) => x[lang];

  const [themeReady, setThemeReady] = useState(false);
  useEffect(() => {
    const savedLang = localStorage.getItem("sofolota-lang-v2");
    if (savedLang === "en" || savedLang === "bn") setLang(savedLang);
    // The pre-paint script in layout already resolved saved/system theme.
    setDark(document.documentElement.dataset.theme === "dark");
    setThemeReady(true);
    try {
      const raw = localStorage.getItem("sofolota-habits");
      if (raw) {
        const parsed = JSON.parse(raw);
        const today = new Date().toDateString();
        if (parsed.date === today && Array.isArray(parsed.done)) setDone(parsed.done);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("sofolota-theme", dark ? "dark" : "light");
  }, [dark, themeReady]);

  // Article reader: lock page scroll and close with Escape.
  useEffect(() => {
    if (openArt === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenArt(null); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openArt]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("sofolota-lang-v2", lang);
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setQuote((q) => (q + 1) % quotes.length), 7000);
    return () => clearInterval(id);
  }, []);

  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setShowTop(window.scrollY > 600);
      const ids = ["top", ...ui.nav.map((n) => n.href.slice(1))];
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, []);

  const toggleHabit = (i: number) => {
    const next = done.map((d, j) => (j === i ? !d : d));
    setDone(next);
    localStorage.setItem("sofolota-habits", JSON.stringify({ date: new Date().toDateString(), done: next }));
  };
  const resetHabits = () => {
    const next = Array(habits.length).fill(false);
    setDone(next);
    localStorage.setItem("sofolota-habits", JSON.stringify({ date: new Date().toDateString(), done: next }));
  };
  const doneCount = done.filter(Boolean).length;
  const pct = Math.round((doneCount / habits.length) * 100);
  const msgIdx = doneCount === 0 ? 0 : doneCount <= 2 ? 1 : doneCount < habits.length ? 2 : 3;
  const s = stages[stage];

  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#main">{t(ui.skip)}</a>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav">
          <a className="logo" href="#top" onClick={() => setMenuOpen(false)} aria-label={t(ui.brand)}>
            <span className="mark" aria-hidden="true">🌼</span>
            <span className="logo-text">{t(ui.brand)}<small>{t(ui.brandSub)}</small></span>
          </a>
          <nav className="navlinks" aria-label="Primary">
            {ui.nav.map((n) => (
              <a key={n.href} href={n.href} className={active === n.href.slice(1) ? "active" : ""}
                aria-current={active === n.href.slice(1) ? "true" : undefined}>{t(n.label)}</a>
            ))}
          </nav>
          <div className="controls">
            <div className="lang-toggle" role="group" aria-label="Language / ভাষা">
              <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")} aria-pressed={lang === "en"}>EN</button>
              <button className={lang === "bn" ? "on" : ""} onClick={() => setLang("bn")} aria-pressed={lang === "bn"}>বাংলা</button>
            </div>
            <button className="pill icon-btn" onClick={() => setDark(!dark)}
              aria-label={lang === "bn" ? "ডার্ক / লাইট থিম বদলাও" : "Toggle dark / light theme"}
              aria-pressed={dark} title={dark ? "Light" : "Dark"}>
              <span className="theme-moon" aria-hidden="true">🌙</span>
              <span className="theme-sun" aria-hidden="true">☀️</span>
            </button>
            <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen} aria-controls="mobile-menu"
              aria-label={menuOpen ? t(ui.closeMenu) : t(ui.menu)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
        <nav id="mobile-menu" className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-label="Mobile" aria-hidden={!menuOpen}>
          <div className="wrap mobile-menu-inner">
            {ui.nav.map((n) => (
              <a key={n.href} href={n.href} className={active === n.href.slice(1) ? "active" : ""}
                tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                <span>{t(n.label)}</span><span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="main"><div id="top" />
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">{t(ui.heroEyebrow)}</span>
              <h1 style={{ marginTop: 16 }}>{t(ui.heroTitle)}</h1>
              <p className="quote">{t(ui.heroQuote)}</p>
              <p className="quote-sub">{t(ui.heroSub)}</p>
              <div className="cta">
                <a className="btn" href="#journey">{t(ui.cta1)}</a>
                <a className="btn ghost" href="#stories">{t(ui.cta2)}</a>
              </div>
            </div>
            <div className="hero-photo">
              <img src={img("flower")} width={1000} height={750} fetchPriority="high" alt={lang === "bn" ? "সবুজ ঘাসে ফোটা সাদা ডেইজি ফুল" : "A white daisy blooming in green grass"} />
              <div className="hero-badge">{t(ui.heroBadge)}</div>
            </div>
          </div>
          <div className="wrap stats">
            {ui.stats.map((st, i) => (
              <div className="stat" key={i}><b>{st.n}</b><span>{t(st.label)}</span></div>
            ))}
          </div>
        </section>

        <section id="journey">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.journeyEyebrow)}</span>
              <h2>{t(ui.journeyTitle)}</h2>
              <p className="lead">{t(ui.journeyLead)}</p>
            </div>
            <div className="stage-tabs" style={{ ["--progress" as string]: stage / (stages.length - 1) }}>
              {stages.map((st, i) => (
                <button key={i} className={`stage-tab ${i === stage ? "active" : ""} ${i < stage ? "done" : ""}`} onClick={() => setStage(i)}>
                  <span className="dot">{st.icon}</span>{t(st.name)}
                </button>
              ))}
            </div>
            <div className="stage-panel" key={stage}>
              <img src={img(s.img)} width={1000} height={750} alt={t(s.name)} />
              <div className="stage-body">
                <div className="tag">{t(s.tag)}</div>
                <h3>{s.icon} {t(s.title)}</h3>
                <p>{t(s.body)}</p>
                <ul>{s.points.map((p, i) => <li key={i}>{t(p)}</li>)}</ul>
              </div>
            </div>
            <div className="stage-nav">
              <button className="btn ghost" disabled={stage === 0} style={{ opacity: stage === 0 ? 0.45 : 1 }} onClick={() => setStage(Math.max(0, stage - 1))}>{t(ui.prev)}</button>
              {stage < stages.length - 1 ? (
                <button className="btn" onClick={() => setStage(stage + 1)}>{t(ui.next)}</button>
              ) : (
                <button className="btn" onClick={() => setStage(0)}>{t(ui.restart)}</button>
              )}
            </div>
          </div>
        </section>

        <section id="stories" className="alt">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.storiesEyebrow)}</span>
              <h2>{t(ui.storiesTitle)}</h2>
              <p className="lead">{t(ui.storiesLead)}</p>
            </div>
            <div className="grid c2">
              {stories.map((st, i) => (
                <article className="card reveal" key={i}>
                  <div className="icon">{st.icon}</div>
                  <h3>{t(st.name)}</h3>
                  <div className="meta" style={{ marginTop: 2 }}>{t(st.role)}</div>
                  <p>{t(st.body)}</p>
                  <div className="lesson">{t(st.lesson)}</div>
                  <div className="meta">{t(st.meta)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lessons">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.lessonsEyebrow)}</span>
              <h2>{t(ui.lessonsTitle)}</h2>
              <p className="lead">{t(ui.lessonsLead)}</p>
            </div>
            <div className="grid c3">
              {lessons.map((l, i) => (
                <article className="card reveal" key={i}>
                  <div className="icon">{l.icon}</div>
                  <h3>{t(l.title)}</h3>
                  <p>{t(l.body)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="habits" className="alt">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.habitsEyebrow)}</span>
              <h2>{t(ui.habitsTitle)}</h2>
              <p className="lead">{t(ui.habitsLead)}</p>
            </div>
            <div className="habit-wrap">
              <div>
                {habits.map((h, i) => (
                  <button key={i} className={`habit ${done[i] ? "done" : ""}`} onClick={() => toggleHabit(i)} aria-pressed={done[i]}>
                    <span className="box">{done[i] ? "✓" : ""}</span>
                    <span>
                      <span className="h-title"><b>{h.icon} {t(h.title)}</b></span>
                      <small>{t(h.sub)}</small>
                    </span>
                  </button>
                ))}
              </div>
              <div className="progress-card">
                <h3 style={{ color: "#fff" }}>{t(ui.progressTitle)}</h3>
                <div className="ring" style={{ ["--p" as string]: pct }}>
                  <div>{doneCount === habits.length ? "🌼" : doneCount > 0 ? "🌱" : "🌰"}</div>
                </div>
                <p>{t(ui.progressMsg[msgIdx])}</p>
                <button className="btn" onClick={resetHabits}>{t(ui.resetDay)}</button>
              </div>
            </div>
          </div>
        </section>

        <section id="articles" className="alt">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.artEyebrow)}</span>
              <h2>{t(ui.artTitle)}</h2>
              <p className="lead">{t(ui.artLead)}</p>
            </div>
            <div className="art-tools">
              <input className="art-search" type="search" value={artQuery}
                placeholder={t(ui.artSearch)} aria-label={t(ui.artSearch)}
                onChange={(e) => { setArtQuery(e.target.value); setArtShown(12); }} />
              <div className="art-chips">
                <button className={`chip ${artCat === "all" ? "on" : ""}`}
                  onClick={() => { setArtCat("all"); setArtShown(12); }}>
                  📚 {t(ui.artAll)}
                </button>
                {articleCategories.map((c) => (
                  <button key={c.id} className={`chip ${artCat === c.id ? "on" : ""}`}
                    onClick={() => { setArtCat(c.id); setArtShown(12); }}>
                    {c.icon} {lang === "bn" ? c.bn : c.en}
                  </button>
                ))}
              </div>
            </div>
            {filteredArts.length === 0 ? (
              <p className="art-none">{t(ui.artNone)}</p>
            ) : (
              <>
                <div className="grid c3">
                  {filteredArts.slice(0, artShown).map((a) => (
                    <article className="card art-card" key={a.id}>
                      <div className="art-meta">
                        <span>{catOf(a.cat)?.icon} {lang === "bn" ? catOf(a.cat)?.bn : catOf(a.cat)?.en}</span>
                      </div>
                      <h3>{t(a.title)}</h3>
                      <p>{t(a.summary)}</p>
                      <button className="btn ghost art-read" onClick={() => setOpenArt(a.id)}>{t(ui.artRead)}</button>
                    </article>
                  ))}
                </div>
                {artShown < filteredArts.length && (
                  <div className="art-more-wrap">
                    <button className="btn" onClick={() => setArtShown(artShown + 12)}>{t(ui.artMore)}</button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <section id="quotes">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.quotesEyebrow)}</span>
              <h2>{t(ui.quotesTitle)}</h2>
              <p className="lead">{t(ui.quotesLead)}</p>
            </div>
            <div className="carousel">
              <blockquote key={quote}>{t(quotes[quote].text)}</blockquote>
              <div className="who">— {quotes[quote].who}</div>
              <div className="src">{t(quotes[quote].src)}</div>
              <div className="dots">
                {quotes.map((_, i) => (
                  <button key={i} className={i === quote ? "on" : ""} onClick={() => setQuote(i)} aria-label={`Quote ${i + 1}`} />
                ))}
              </div>
              <div className="car-nav">
                <button className="pill" aria-label="Previous quote" onClick={() => setQuote((quote - 1 + quotes.length) % quotes.length)}>←</button>
                <button className="pill" aria-label="Next quote" onClick={() => setQuote((quote + 1) % quotes.length)}>→</button>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="alt">
          <div className="wrap">
            <div className="center reveal">
              <span className="eyebrow">{t(ui.faqEyebrow)}</span>
              <h2>{t(ui.faqTitle)}</h2>
            </div>
            <div className="faq">
              {faqs.map((f, i) => (
                <div className={`faq-item ${openFaq === i ? "open" : ""}`} key={i}>
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{t(f.q)}</span><span className="faq-sign" aria-hidden="true">+</span>
                  </button>
                  {openFaq === i && <div className="faq-a">{t(f.a)}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {currentArt && (
        <div className="art-overlay" role="dialog" aria-modal="true" aria-label={t(currentArt.title)} onClick={() => setOpenArt(null)}>
          <div className="art-reader" ref={readerRef} onClick={(e) => e.stopPropagation()}>
            <button className="pill art-close" onClick={() => setOpenArt(null)}>{t(ui.artClose)}</button>
            <div className="art-meta">
              <span>{catOf(currentArt.cat)?.icon} {lang === "bn" ? catOf(currentArt.cat)?.bn : catOf(currentArt.cat)?.en}</span>
            </div>
            <h2>{t(currentArt.title)}</h2>
            {lang === "en" && <p className="art-note">{t(ui.artBodyNote)}</p>}
            {currentArt.body.map((para, i) =>
              para.startsWith("## ") ? <h3 className="art-h3" key={i}>{para.slice(3)}</h3>
              : para.startsWith("> ") ? <blockquote className="art-callout" key={i}>{para.slice(2)}</blockquote>
              : para.startsWith("- ") ? <p className="art-li" key={i}>{para.slice(2)}</p>
              : <p className="art-para" key={i}>{para}</p>)}
            <div className="art-nav">
              <button className="btn ghost" disabled={currentArt.id <= 1}
                style={{ opacity: currentArt.id <= 1 ? 0.45 : 1 }}
                onClick={() => setOpenArt(currentArt.id - 1)}>{t(ui.artPrev)}</button>
              <button className="btn" disabled={currentArt.id >= articles.length}
                style={{ opacity: currentArt.id >= articles.length ? 0.45 : 1 }}
                onClick={() => setOpenArt(currentArt.id + 1)}>{t(ui.artNext)}</button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <div className="wrap foot-grid">
          <div>
            <a className="foot-logo" href="#top"><span className="mark" aria-hidden="true">🌼</span>
              <span>{t(ui.brand)}<small>{t(ui.brandSub)}</small></span></a>
            <p>{t(ui.footAbout)}</p>
            <p className="foot-author">{t(ui.footAuthor)} <strong>Isahak Ali</strong><br />
              <span>{t(ui.footAuthorRole)}</span></p>
          </div>
          <div>
            <h3>{t(ui.footExplore)}</h3>
            {ui.nav.map((n) => <a key={n.href} href={n.href}>{t(n.label)}</a>)}
          </div>
          <div>
            <h3>{t(ui.footStages)}</h3>
            {stages.map((st, i) => (
              <a key={i} href="#journey" onClick={() => setStage(i)}>{st.icon} {t(st.name)} — {t(st.tag)}</a>
            ))}
          </div>
          <div>
            <h3>{t(ui.footConnect)}</h3>
            <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub — isahakdev ↗</a>
            <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn — Md Isahak Ali ↗</a>
            <a href="mailto:mdisahakali354@gmail.com">mdisahakali354@gmail.com</a>
          </div>
        </div>
        <div className="wrap foot-bottom">
          <span>{t(ui.footBottom)}</span>
          <span>© {new Date().getFullYear()} Isahak Ali. {t(ui.footRights)}</span>
        </div>
      </footer>

      <button className={`back-top ${showTop ? "show" : ""}`} aria-label={t(ui.backTop)} title={t(ui.backTop)}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </div>
  );
}
