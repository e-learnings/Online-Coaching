"use strict";
/* ---------------- Data ---------------- */
var ICONS = {
  calc: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="3" width="14" height="18" rx="2" stroke="#fff" stroke-width="1.8"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18M3 17h18" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  brief:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="18" height="12" rx="2" stroke="#fff" stroke-width="1.8"/><path d="M9 8V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v2M3 13h18" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
  chart:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 4v16h16" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M8 16v-5M12 16V8M16 16v-8M20 16V6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 3 8v8l9 5 9-5V8l-9-5Z" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 8l9 5 9-5M12 13v8" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="m3 13 9 5 9-5" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>',
  clock:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2"/><path d="M12 8v4l2.5 1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  check:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m4.5 12.5 5 5L19.5 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
function L(t, d, free) {
  return { title: t, dur: d, free: !!free };
}
function CH(t, lessons) {
  return { title: t, lessons: lessons };
}
var COURSES = [
  {
    id: "acc1",
    cat: "accounting",
    catName: "হিসাববিজ্ঞান",
    title: "হিসাববিজ্ঞান ১ম পত্র",
    sub: "সম্পূর্ণ কোর্স — একাদশ শ্রেণি",
    color: "#0d4f4a",
    icon: "calc",
    lessons: 68,
    hours: 44,
    price: 2200,
    old: 3100,
    desc: "হিসাবের একদম গোড়া থেকে আর্থিক বিবরণী পর্যন্ত — জাবেদা, খতিয়ান, নগদান বই আর রেওয়ামিলের প্রতিটি অঙ্ক ধাপে ধাপে।",
    chapters: [
      CH("অধ্যায় ১–২: হিসাবের মৌল ধারণা ও দুতরফা দাখিলা", [
        L("হিসাববিজ্ঞানের পরিচিতি ও হিসাব সমীকরণ", "14:20", true),
        L("দুতরফা দাখিলা পদ্ধতি — ডেবিট ও ক্রেডিটের নিয়ম", "18:45"),
        L("হিসাবের বইসমূহ ও লেনদেন বিশ্লেষণ", "16:10"),
      ]),
      CH("অধ্যায় ৩–৪: জাবেদা ও খতিয়ান", [
        L("সাধারণ জাবেদা — সব ধরনের দাখিলা", "21:30"),
        L("বিশেষ জাবেদা: ক্রয়, বিক্রয় ও ফেরত জাবেদা", "19:05"),
        L("খতিয়ান তৈরি ও জের নির্ণয়", "17:40"),
      ]),
      CH("অধ্যায় ৫–৭: নগদান বই, ব্যাংক সমন্বয় ও রেওয়ামিল", [
        L("একঘরা, দুইঘরা ও তিনঘরা নগদান বই", "22:15"),
        L("ব্যাংক সমন্বয় বিবরণী — বোর্ড প্রশ্নের সমাধান", "20:00"),
        L("রেওয়ামিল ও ভুল সংশোধন", "18:25"),
      ]),
    ],
  },
  {
    id: "acc2",
    cat: "accounting",
    catName: "হিসাববিজ্ঞান",
    title: "হিসাববিজ্ঞান ২য় পত্র",
    sub: "সম্পূর্ণ কোর্স — দ্বাদশ শ্রেণি",
    color: "#0d4f4a",
    icon: "calc",
    lessons: 64,
    hours: 41,
    price: 2200,
    old: 3100,
    desc: "অংশীদারি কারবার, কোম্পানির আর্থিক বিবরণী, অনুপাত বিশ্লেষণ ও উৎপাদন ব্যয় — দ্বাদশ শ্রেণির সবচেয়ে নম্বর-ওঠা অধ্যায়গুলো।",
    chapters: [
      CH("অধ্যায় ১–২: অংশীদারি কারবারের হিসাব", [
        L("অংশীদারি কারবারের প্রাথমিক ধারণা ও চুক্তিপত্র", "15:30", true),
        L("মুনাফা বণ্টন ও অংশীদারদের মূলধন হিসাব", "20:45"),
        L("অংশীদারের অবসর ও মৃত্যুজনিত হিসাব", "19:20"),
      ]),
      CH("অধ্যায় ৩–৪: কোম্পানির আর্থিক বিবরণী", [
        L("শেয়ার ইস্যু ও শেয়ার মূলধনের হিসাব", "21:10"),
        L("আয় বিবরণী ও আর্থিক অবস্থার বিবরণী", "23:00"),
        L("সংরক্ষিত আয় ও লভ্যাংশের হিসাব", "16:35"),
      ]),
      CH("অধ্যায় ৫–৬: অনুপাত বিশ্লেষণ ও উৎপাদন ব্যয়", [
        L("আর্থিক অনুপাত — তারল্য ও স্বচ্ছলতা অনুপাত", "18:50"),
        L("উৎপাদন ব্যয় বিবরণী তৈরি", "19:40"),
        L("ব্রেক-ইভেন বিশ্লেষণ", "15:55"),
      ]),
    ],
  },
  {
    id: "fin1",
    cat: "finance",
    catName: "ফিন্যান্স",
    title: "ফিন্যান্স, ব্যাংকিং ও বীমা ১ম পত্র",
    sub: "সম্পূর্ণ কোর্স — একাদশ শ্রেণি",
    color: "#8a5a10",
    icon: "bank",
    lessons: 56,
    hours: 36,
    price: 1850,
    old: 2600,
    desc: "অর্থের সময়মূল্য, বন্ড ও শেয়ার মূল্যায়ন, মূলধন বাজেটিং — সূত্র মুখস্থ না করে বুঝে বুঝে শিখুন প্রতিটি অধ্যায়।",
    chapters: [
      CH("অধ্যায় ১–২: অর্থায়নের ধারণা ও আর্থিক বাজার", [
        L("অর্থায়ন কী ও আর্থিক ব্যবস্থাপকের কাজ", "13:45", true),
        L("আর্থিক বাজার ও আর্থিক প্রতিষ্ঠানসমূহ", "15:20"),
        L("মুদ্রাবাজার ও মূলধন বাজার", "14:10"),
      ]),
      CH("অধ্যায় ৩: অর্থের সময়মূল্য", [
        L("ভবিষ্যৎ মূল্য ও বর্তমান মূল্য নির্ণয়", "20:30"),
        L("বার্ষিক বৃত্তি (Annuity) এর অঙ্ক", "19:15"),
        L("ঋণ পরিশোধের সময়সূচি তৈরি", "17:00"),
      ]),
      CH("অধ্যায় ৪–৫: বন্ড, শেয়ার ও মূলধন বাজেটিং", [
        L("বন্ডের মূল্যায়ন ও পরিপক্বতার আয়", "18:40"),
        L("শেয়ারের মূল্যায়ন — লভ্যাংশ মডেল", "17:25"),
        L("NPV ও IRR দিয়ে প্রকল্প মূল্যায়ন", "21:05"),
      ]),
    ],
  },
  {
    id: "fin2",
    cat: "finance",
    catName: "ফিন্যান্স",
    title: "ফিন্যান্স, ব্যাংকিং ও বীমা ২য় পত্র",
    sub: "সম্পূর্ণ কোর্স — দ্বাদশ শ্রেণি",
    color: "#8a5a10",
    icon: "bank",
    lessons: 52,
    hours: 34,
    price: 1850,
    old: 2600,
    desc: "ব্যাংকিং ব্যবস্থা, কেন্দ্রীয় ব্যাংক, বীমার প্রকারভেদ ও ঝুঁকি ব্যবস্থাপনা — তত্ত্ব আর অঙ্ক দুটোই সমান গুরুত্বে।",
    chapters: [
      CH("অধ্যায় ১–২: ব্যাংকিং ব্যবস্থা ও কেন্দ্রীয় ব্যাংক", [
        L("বাণিজ্যিক ব্যাংকের কার্যাবলি", "14:50", true),
        L("কেন্দ্রীয় ব্যাংক ও ঋণ নিয়ন্ত্রণ", "16:30"),
        L("ব্যাংক হিসাবের প্রকারভেদ ও চেক", "13:15"),
      ]),
      CH("অধ্যায় ৩–৪: বীমা", [
        L("বীমার মূলনীতি ও প্রকারভেদ", "15:40"),
        L("জীবন বীমা ও সাধারণ বীমা", "16:05"),
        L("বীমা দাবি নিষ্পত্তির প্রক্রিয়া", "12:50"),
      ]),
      CH("অধ্যায় ৫–৬: ঝুঁকি ও প্রত্যাশিত আয়", [
        L("ঝুঁকি পরিমাপ — পরিমিত ব্যবধান", "19:30"),
        L("পোর্টফোলিও ঝুঁকি ও প্রত্যাশিত আয়", "18:20"),
        L("CAPM মডেলের প্রয়োগ", "16:45"),
      ]),
    ],
  },
  {
    id: "bus",
    cat: "business",
    catName: "ব্যবসায় সংগঠন",
    title: "ব্যবসায় সংগঠন ও ব্যবস্থাপনা",
    sub: "১ম ও ২য় পত্র একসাথে",
    color: "#7c2d3e",
    icon: "brief",
    lessons: 72,
    hours: 46,
    price: 2750,
    old: 3900,
    desc: "একমালিকানা থেকে কোম্পানি সংগঠন, পরিকল্পনা থেকে নিয়ন্ত্রণ — সৃজনশীল প্রশ্নে পূর্ণ নম্বর পাওয়ার কৌশলসহ পুরো সিলেবাস।",
    chapters: [
      CH("পত্র ১: ব্যবসায় ও সংগঠনের রূপ", [
        L("ব্যবসায়ের ধারণা ও আওতা", "13:30", true),
        L("একমালিকানা ও অংশীদারি কারবার", "16:20"),
        L("যৌথ মূলধনি কোম্পানি — গঠন ও প্রকারভেদ", "18:10"),
      ]),
      CH("পত্র ২: ব্যবস্থাপনার কার্যাবলি", [
        L("পরিকল্পনা — প্রকারভেদ ও ধাপসমূহ", "15:45"),
        L("সংগঠিতকরণ ও কর্তৃত্ব অর্পণ", "15:00"),
        L("নেতৃত্ব ও প্রেষণার তত্ত্বসমূহ", "17:30"),
      ]),
      CH("পত্র ২: নিয়ন্ত্রণ ও সমন্বয়", [
        L("নিয়ন্ত্রণ প্রক্রিয়ার ধাপসমূহ", "14:25"),
        L("সমন্বয়ের গুরুত্ব ও কৌশল", "13:40"),
        L("সৃজনশীল প্রশ্ন লেখার কাঠামো", "16:15"),
      ]),
    ],
  },
  {
    id: "eco",
    cat: "economics",
    catName: "অর্থনীতি",
    title: "অর্থনীতি",
    sub: "১ম ও ২য় পত্র একসাথে",
    color: "#33526b",
    icon: "chart",
    lessons: 66,
    hours: 40,
    price: 2550,
    old: 3600,
    desc: "চাহিদা-যোগান, বাজার কাঠামো, জাতীয় আয় ও মুদ্রাস্ফীতি — চিত্র এঁকে বোঝানো প্রতিটি তত্ত্ব, গণিতের অংশসহ।",
    chapters: [
      CH("পত্র ১: মৌল ধারণা ও ভোক্তা আচরণ", [
        L("অর্থনীতির মৌল সমস্যা ও সুযোগ ব্যয়", "14:15", true),
        L("চাহিদা ও যোগানের নিয়ম — চিত্রসহ", "18:30"),
        L("স্থিতিস্থাপকতা নির্ণয়", "17:20"),
      ]),
      CH("পত্র ১: বাজার কাঠামো", [
        L("পূর্ণ প্রতিযোগিতামূলক বাজার", "16:40"),
        L("একচেটিয়া ও অলিগোপলি বাজার", "17:55"),
        L("ভারসাম্য দাম ও পরিমাণ নির্ণয়", "15:35"),
      ]),
      CH("পত্র ২: সামষ্টিক অর্থনীতি", [
        L("জাতীয় আয় পরিমাপের পদ্ধতি", "18:05"),
        L("মুদ্রাস্ফীতি ও বেকারত্ব", "15:50"),
        L("রাজস্ব নীতি ও মুদ্রানীতি", "16:25"),
      ]),
    ],
  },
  {
    id: "mkt",
    cat: "business",
    catName: "উৎপাদন ও বিপণন",
    title: "উৎপাদন ব্যবস্থাপনা ও বিপণন",
    sub: "১ম ও ২য় পত্র একসাথে",
    color: "#6d4c2f",
    icon: "box",
    lessons: 48,
    hours: 30,
    price: 1800,
    old: 2550,
    desc: "উৎপাদন প্রক্রিয়া, মান নিয়ন্ত্রণ, বিপণন মিশ্রণ ও ভোক্তা আচরণ — ঐচ্ছিক বিষয়ে A+ নিশ্চিত করার কোর্স।",
    chapters: [
      CH("পত্র ১: উৎপাদন ব্যবস্থাপনা", [
        L("উৎপাদনের ধারণা ও উৎপাদনশীলতা", "13:20", true),
        L("কারখানার অবস্থান নির্ধারণের উপাদান", "14:45"),
        L("মান নিয়ন্ত্রণ ও TQM", "15:30"),
      ]),
      CH("পত্র ২: বিপণনের মৌল ধারণা", [
        L("বিপণন মিশ্রণ — ৪P বিশ্লেষণ", "16:10"),
        L("পণ্যের জীবনচক্রের স্তরসমূহ", "14:35"),
        L("বাজার বিভাজন ও লক্ষ্য বাজার", "15:05"),
      ]),
      CH("পত্র ২: ভোক্তা ও বিজ্ঞাপন", [
        L("ভোক্তা আচরণের প্রভাবকসমূহ", "14:20"),
        L("বিজ্ঞাপন ও বিক্রয় প্রসারের কৌশল", "13:55"),
        L("ডিজিটাল বিপণনের ধারণা", "15:15"),
      ]),
    ],
  },
  {
    id: "bundle",
    cat: "bundle",
    catName: "ফুল প্যাকেজ",
    title: "HSC কমার্স ফুল প্যাকেজ",
    sub: "সব বিষয় — ১ম ও ২য় পত্র",
    color: "#17302e",
    icon: "layers",
    lessons: 420,
    hours: 271,
    price: 12200,
    old: 15200,
    bundle: true,
    desc: "উপরের সবগুলো কোর্স একসাথে — হিসাববিজ্ঞান, ফিন্যান্স, ব্যবসায় সংগঠন, অর্থনীতি ও বিপণন। ক্লাসরুমে এই প্যাকেজের আলাদা তালিকা থেকে প্রতিটি বিষয়ের লেসন দেখা যাবে।",
    chapters: [
      CH("প্যাকেজে যা যা থাকছে", [
        L("হিসাববিজ্ঞান ১ম ও ২য় পত্র — সম্পূর্ণ", "—", true),
        L("ফিন্যান্স, ব্যাংকিং ও বীমা ১ম ও ২য় পত্র — সম্পূর্ণ", "—"),
        L("ব্যবসায় সংগঠন, অর্থনীতি ও বিপণন — সম্পূর্ণ", "—"),
      ]),
      CH("বোনাস", [
        L("বোর্ড প্রশ্নের মডেল টেস্ট ও সমাধান", "—"),
        L("সব অধ্যায়ের PDF নোট", "—"),
        L("পরীক্ষার আগের রিভিশন ক্লাস", "—"),
      ]),
    ],
  },
];
var CATS = [
  ["all", "সব কোর্স"],
  ["accounting", "হিসাববিজ্ঞান"],
  ["finance", "ফিন্যান্স"],
  ["business", "ব্যবসায়"],
  ["economics", "অর্থনীতি"],
  ["bundle", "ফুল প্যাকেজ"],
];

/* ---------------- State ---------------- */
var cart = []; // course ids
var owned = {}; // course id -> true
var done = {}; // "courseId:ci:li" -> true
var cur = {
  course: null,
  ci: 0,
  li: 0,
  playing: false,
  t: 0,
  dur: 0,
  speed: 1,
  timer: null,
};

function bn(n) {
  return Number(n).toLocaleString("bn-BD");
}
function money(n) {
  return "৳" + bn(n);
}
function byId(id) {
  return document.getElementById(id);
}
function courseById(id) {
  for (var i = 0; i < COURSES.length; i++)
    if (COURSES[i].id === id) return COURSES[i];
  return null;
}
function isOwned(c) {
  return !!owned[c.id] || (owned["bundle"] && !c.bundle);
}
function toast(msg) {
  var t = byId("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(function () {
    t.classList.remove("show");
  }, 2600);
}

/* ---------------- Course cards ---------------- */
var activeCat = "all";
function renderTabs() {
  byId("tabs").innerHTML = CATS.map(function (c) {
    return (
      '<button class="tab' +
      (activeCat === c[0] ? " on" : "") +
      '" data-cat="' +
      c[0] +
      '" role="tab">' +
      c[1] +
      "</button>"
    );
  }).join("");
  var tabs = byId("tabs").querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++)
    tabs[i].addEventListener("click", function () {
      activeCat = this.getAttribute("data-cat");
      renderTabs();
      renderCourses();
    });
}
function renderCourses() {
  var q = byId("searchInput").value.trim();
  var grid = byId("courseGrid");
  grid.innerHTML = "";
  var shown = 0;
  COURSES.forEach(function (c) {
    if (activeCat !== "all" && c.cat !== activeCat) return;
    if (q && (c.title + " " + c.catName + " " + c.sub).indexOf(q) === -1)
      return;
    shown++;
    var off = c.old ? Math.round((1 - c.price / c.old) * 100) : 0;
    var own = isOwned(c);
    var el = document.createElement("article");
    el.className = "card";
    el.innerHTML =
      '<div class="cover" style="background:' +
      c.color +
      '"><span class="free">১ম লেসন ফ্রি</span><span class="ic">' +
      ICONS[c.icon] +
      '</span><span class="paper">' +
      c.catName +
      " • " +
      c.sub +
      "</span></div>" +
      '<div class="body"><h3>' +
      c.title +
      '</h3><p class="desc">' +
      c.desc +
      "</p>" +
      '<div class="meta"><span>' +
      ICONS.play +
      " " +
      bn(c.lessons) +
      "টি লেসন</span><span>" +
      ICONS.clock +
      " " +
      bn(c.hours) +
      " ঘণ্টা ভিডিও</span></div>" +
      '<div class="price-row"><span class="price">' +
      money(c.price) +
      "</span>" +
      (c.old
        ? '<span class="old">' +
          money(c.old) +
          '</span><span class="off">' +
          bn(off) +
          "% ছাড়</span>"
        : "") +
      "</div></div>" +
      (own
        ? '<div class="owned-tag">✓ কেনা হয়েছে — ক্লাসরুমে দেখুন</div>'
        : '<div class="actions"><button class="btn btn-ghost" data-detail="' +
          c.id +
          '">বিস্তারিত</button><button class="btn btn-teal" data-add="' +
          c.id +
          '">কার্টে যোগ</button><button class="btn btn-amber" data-buy="' +
          c.id +
          '">কিনুন</button></div>');
    grid.appendChild(el);
  });
  byId("emptyMsg").style.display = shown ? "none" : "block";
  bindCardButtons(grid);
}
function bindCardButtons(scope) {
  scope.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () {
      addToCart(this.getAttribute("data-add"), true);
    });
  });
  scope.querySelectorAll("[data-buy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = this.getAttribute("data-buy");
      if (cart.indexOf(id) === -1) cart.push(id);
      updateCart();
      openCheckout();
    });
  });
  scope.querySelectorAll("[data-detail]").forEach(function (b) {
    b.addEventListener("click", function () {
      openDetail(this.getAttribute("data-detail"));
    });
  });
}

/* ---------------- Detail modal ---------------- */
function openDetail(id) {
  var c = courseById(id);
  if (!c) return;
  byId("dTitle").textContent = c.title;
  var own = isOwned(c);
  var html =
    '<div class="cover" style="background:' +
    c.color +
    ';border-radius:14px;height:110px;margin-bottom:14px"><span class="ic">' +
    ICONS[c.icon] +
    '</span><span class="paper">' +
    c.catName +
    " • " +
    c.sub +
    "</span></div>" +
    '<p style="color:var(--ink2);margin:0 0 10px">' +
    c.desc +
    "</p>" +
    '<div class="meta" style="margin-bottom:14px"><span>' +
    ICONS.play +
    " " +
    bn(c.lessons) +
    "টি লেসন</span><span>" +
    ICONS.clock +
    " " +
    bn(c.hours) +
    " ঘণ্টা ভিডিও</span><span>মেয়াদ: HSC পরীক্ষা পর্যন্ত</span></div>" +
    "<h4 style=\"margin:0 0 10px;font-family:'Baloo Da 2',sans-serif\">অধ্যায় ও লেসনসমূহ</h4>";
  c.chapters.forEach(function (ch, ci) {
    html +=
      '<div class="chap' +
      (ci === 0 ? " open" : "") +
      '"><button type="button" data-chap>' +
      ch.title +
      '<span aria-hidden="true">▾</span></button><ul>' +
      ch.lessons
        .map(function (l) {
          return (
            "<li><span>" +
            (l.free ? "▶ " : "") +
            l.title +
            '</span><span style="color:var(--ink2)">' +
            (l.free
              ? '<b style="color:var(--amber-dark)">ফ্রি প্রিভিউ</b> • '
              : "") +
            l.dur +
            "</span></li>"
          );
        })
        .join("") +
      "</ul></div>";
  });
  html += own
    ? '<button class="btn btn-teal btn-block" id="dWatch" style="margin-top:8px">ক্লাসরুমে গিয়ে দেখুন</button>'
    : '<div class="price-row" style="margin:6px 0 4px"><span class="price">' +
      money(c.price) +
      "</span>" +
      (c.old
        ? '<span class="old">' +
          money(c.old) +
          '</span><span class="off">' +
          bn(Math.round((1 - c.price / c.old) * 100)) +
          "% ছাড়</span>"
        : "") +
      "</div>" +
      (c.bundle
        ? '<p style="color:var(--ink2);margin:0 0 12px;font-size:.92rem">আলাদা কিনলে মোট ৳১৫,২০০ — ডিসকাউন্টে সাশ্রয় ৳৩,০০০</p>'
        : '<div style="margin-bottom:8px"></div>') +
      '<div style="display:flex;gap:8px"><button class="btn btn-ghost" style="flex:1" id="dAdd">কার্টে যোগ করুন</button><button class="btn btn-amber" style="flex:1" id="dBuy">এখনই কিনুন</button></div>';
  byId("dBody").innerHTML = html;
  byId("detailModal").classList.add("show");
  byId("dBody")
    .querySelectorAll("[data-chap]")
    .forEach(function (b) {
      b.addEventListener("click", function () {
        this.parentElement.classList.toggle("open");
      });
    });
  var add = byId("dAdd"),
    buy = byId("dBuy"),
    watch = byId("dWatch");
  if (add)
    add.addEventListener("click", function () {
      addToCart(c.id, true);
      closeDetail();
    });
  if (buy)
    buy.addEventListener("click", function () {
      if (cart.indexOf(c.id) === -1) cart.push(c.id);
      updateCart();
      closeDetail();
      openCheckout();
    });
  if (watch)
    watch.addEventListener("click", function () {
      closeDetail();
      selectCourse(c.bundle ? "acc1" : c.id);
      document
        .getElementById("classroom")
        .scrollIntoView({ behavior: "smooth" });
    });
}
function closeDetail() {
  byId("detailModal").classList.remove("show");
}

/* ---------------- Cart ---------------- */
function addToCart(id, open) {
  if (isOwned(courseById(id))) {
    toast("এই কোর্সটি ইতিমধ্যে কেনা আছে");
    return;
  }
  if (cart.indexOf(id) === -1) {
    cart.push(id);
    toast("কার্টে যোগ হয়েছে");
  } else {
    toast("কোর্সটি ইতিমধ্যে কার্টে আছে");
  }
  updateCart();
  if (open) openCart();
}
function updateCart() {
  var badge = byId("cartCount");
  badge.hidden = cart.length === 0;
  badge.textContent = bn(cart.length);
  var box = byId("cartItems");
  if (!cart.length) {
    box.innerHTML =
      '<p style="color:var(--ink2);text-align:center;padding:22px 0">কার্ট খালি আছে।<br/>পছন্দের কোর্সটি কার্টে যোগ করুন।</p>';
  } else
    box.innerHTML = cart
      .map(function (id) {
        var c = courseById(id);
        return (
          '<div class="citem"><span class="dot" style="background:' +
          c.color +
          '"></span><div><b>' +
          c.title +
          '</b><span style="color:var(--ink2);font-size:.88rem">' +
          c.sub +
          '</span><div style="font-weight:800;color:var(--teal)">' +
          money(c.price) +
          '</div></div><button class="rm" data-rm="' +
          id +
          '" aria-label="কার্ট থেকে সরান">সরান</button></div>'
        );
      })
      .join("");
  box.querySelectorAll("[data-rm]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = this.getAttribute("data-rm");
      cart = cart.filter(function (x) {
        return x !== id;
      });
      updateCart();
    });
  });
  var total = cart.reduce(function (s, id) {
    return s + courseById(id).price;
  }, 0);
  byId("cartTotal").textContent = money(total);
  byId("checkoutBtn").disabled = cart.length === 0;
}
function openCart() {
  byId("cartDrawer").classList.add("show");
  byId("scrim").classList.add("show");
}
function closeCart() {
  byId("cartDrawer").classList.remove("show");
  byId("scrim").classList.remove("show");
}

/* ---------------- Checkout ---------------- */
function openCheckout() {
  if (!cart.length) {
    toast("আগে কার্টে কোর্স যোগ করুন");
    return;
  }
  closeCart();
  var total = cart.reduce(function (s, id) {
    return s + courseById(id).price;
  }, 0);
  var lines = cart
    .map(function (id) {
      var c = courseById(id);
      return (
        '<div class="sumline"><span>' +
        c.title +
        "</span><b>" +
        money(c.price) +
        "</b></div>"
      );
    })
    .join("");
  byId("payBody").innerHTML =
    lines +
    '<div class="sumline" style="border-bottom:none;font-size:1.08rem"><span><b>সর্বমোট</b></span><b style="color:var(--teal)">' +
    money(total) +
    "</b></div>" +
    '<div style="background:var(--amber-soft);border:1.5px solid var(--amber);border-radius:14px;padding:14px 16px;margin-top:12px;text-align:center"><div style="font-weight:700;color:var(--ink2);font-size:.92rem">এই নম্বরে Send Money করুন — বিকাশ / নগদ / রকেট (Personal)</div><a href="tel:+01884525717" style="display:block;font-family:\'Baloo Da 2\',sans-serif;font-size:1.9rem;font-weight:800;color:var(--teal);text-decoration:none;letter-spacing:.03em;line-height:1.2;margin:4px 0">01884525717</a><button type="button" id="copyNum" style="background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:6px 16px;font-weight:700;min-height:38px;color:var(--ink)">📋 নম্বরটি কপি করুন</button><div style="color:var(--ink2);font-size:.88rem;margin-top:8px">টাকা পাঠানোর পর নিচে আপনার তথ্য ও TrxID দিন</div></div>' +
    '<form id="payForm" novalidate style="margin-top:14px">' +
    '<div class="field"><label for="fName">আপনার নাম</label><input id="fName" type="text" placeholder="যেমন: রাহিম উদ্দিন" autocomplete="name" /><p class="err" id="eName">নামটি লিখুন</p></div>' +
    '<div class="field"><label for="fPhone">মোবাইল নম্বর</label><input id="fPhone" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" autocomplete="tel" /><p class="err" id="ePhone">সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)</p></div>' +
    '<div class="field"><label>পেমেন্ট মাধ্যম</label><div class="payopts">' +
    '<label><input type="radio" name="pay" value="বিকাশ" checked />বিকাশ<small>সবচেয়ে জনপ্রিয়</small></label>' +
    '<label><input type="radio" name="pay" value="নগদ" />নগদ<small>সহজ পেমেন্ট</small></label>' +
    '<label><input type="radio" name="pay" value="রকেট" />রকেট<small>ডাচ-বাংলা ব্যাংক</small></label>' +
    "</div></div>" +
    '<div class="field"><label for="fTrx">ট্রান্স্যাকশন আইডি (TrxID)</label><input id="fTrx" type="text" placeholder="পেমেন্টের পর প্রাপ্ত TrxID লিখুন" /><p class="err" id="eTrx">TrxID লিখুন (কমপক্ষে ৬ অক্ষর)</p></div>' +
    '<button class="btn btn-amber btn-block" type="submit" style="font-size:1.05rem">পেমেন্ট নিশ্চিত করে ভর্তি হোন — ' +
    money(total) +
    "</button>" +
    '<p style="color:var(--ink2);font-size:.88rem;text-align:center;margin:10px 0 0">নিশ্চিত করলেই কোর্সগুলো “আমার ক্লাসরুমে” আনলক হয়ে যাবে।</p></form>';
  byId("payModal").classList.add("show");
  var copyBtn = byId("copyNum");
  if (copyBtn)
    copyBtn.addEventListener("click", function () {
      var num = "01326301035";
      function done() {
        copyBtn.textContent = "✓ কপি হয়েছে";
        setTimeout(function () {
          copyBtn.textContent = "📋 নম্বরটি কপি করুন";
        }, 2000);
        toast("পেমেন্ট নম্বর কপি হয়েছে: 01326301035");
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(done).catch(done);
      } else {
        done();
      }
    });
  byId("payForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = byId("fName").value.trim(),
      phone = byId("fPhone").value.replace(/[\s-]/g, ""),
      trx = byId("fTrx").value.trim();
    var ok = true;
    byId("eName").style.display = name.length >= 3 ? "none" : "block";
    if (name.length < 3) ok = false;
    var phoneOk = /^01[3-9]\d{8}$/.test(phone);
    byId("ePhone").style.display = phoneOk ? "none" : "block";
    if (!phoneOk) ok = false;
    byId("eTrx").style.display = trx.length >= 6 ? "none" : "block";
    if (trx.length < 6) ok = false;
    if (!ok) return;
    var method = document.querySelector('input[name="pay"]:checked').value;
    cart.forEach(function (id) {
      owned[id] = true;
    });
    var bought = cart.slice();
    cart = [];
    updateCart();
    renderCourses();
    renderMyCourses();
    byId("payBody").innerHTML =
      '<div class="success"><div class="ok">' +
      ICONS.check.replace('width="20" height="20"', 'width="38" height="38"') +
      "</div>" +
      '<h3 style="font-size:1.4rem">ভর্তি সম্পন্ন হয়েছে, ' +
      name.split(" ")[0] +
      "!</h3>" +
      '<p style="color:var(--ink2)">' +
      method +
      " পেমেন্ট গৃহীত হয়েছে (TrxID: " +
      trx +
      ")।<br/>" +
      bn(bought.length) +
      "টি কোর্স এখন আপনার ক্লাসরুমে আনলক আছে — HSC পরীক্ষা পর্যন্ত যেকোনো সময় দেখতে পারবেন।</p>" +
      '<button class="btn btn-teal btn-block" id="goRoom" style="margin-top:8px">ক্লাসরুমে গিয়ে ক্লাস শুরু করুন</button></div>';
    byId("goRoom").addEventListener("click", function () {
      byId("payModal").classList.remove("show");
      selectCourse(bought.indexOf("bundle") > -1 ? "acc1" : bought[0]);
      document
        .getElementById("classroom")
        .scrollIntoView({ behavior: "smooth" });
    });
    toast("ভর্তি সম্পন্ন — শুভকামনা!");
  });
}
function closePay() {
  byId("payModal").classList.remove("show");
}

/* ---------------- Classroom / player ---------------- */
function flatLessons(c) {
  var out = [];
  c.chapters.forEach(function (ch, ci) {
    ch.lessons.forEach(function (l, li) {
      out.push({ ci: ci, li: li, chap: ch.title, lesson: l });
    });
  });
  return out;
}
function renderMyCourses() {
  var box = byId("myCourses");
  box.innerHTML = "";
  COURSES.filter(function (c) {
    return !c.bundle;
  }).forEach(function (c) {
    var b = document.createElement("button");
    b.textContent = c.title
      .replace(" ১ম পত্র", " ১ম")
      .replace(" ২য় পত্র", " ২য়");
    if (cur.course === c.id) b.className = "on";
    b.addEventListener("click", function () {
      selectCourse(c.id);
    });
    box.appendChild(b);
  });
}
function selectCourse(id) {
  stopTimer();
  cur.course = id;
  cur.playing = false;
  var c = courseById(id);
  var flat = flatLessons(c);
  /* jump to first unfinished accessible lesson */
  var start = 0;
  for (var i = 0; i < flat.length; i++) {
    var f = flat[i];
    if (canPlay(c, f.lesson) && !done[id + ":" + f.ci + ":" + f.li]) {
      start = i;
      break;
    }
  }
  loadLesson(start, false);
  renderMyCourses();
  renderLessons();
}
function canPlay(c, l) {
  return l.free || isOwned(c);
}
function renderLessons() {
  var c = courseById(cur.course);
  if (!c) return;
  var flat = flatLessons(c);
  var ul = byId("lessonList");
  ul.innerHTML = "";
  flat.forEach(function (f, idx) {
    var key = cur.course + ":" + f.ci + ":" + f.li;
    var playable = canPlay(c, f.lesson);
    var li = document.createElement("li");
    if (cur.flatIndex === idx) li.className = "on";
    li.innerHTML =
      '<span class="n">' +
      bn(idx + 1) +
      '</span><span class="t"><b>' +
      f.lesson.title +
      "</b><small>" +
      f.chap +
      " • " +
      f.lesson.dur +
      "</small></span>" +
      (done[key]
        ? '<span class="st done">✓ দেখা হয়েছে</span>'
        : f.lesson.free
          ? '<span class="st free">ফ্রি প্রিভিউ</span>'
          : playable
            ? '<span class="st">আনলক</span>'
            : '<span class="st">🔒 লক</span>');
    li.setAttribute("role", "button");
    li.tabIndex = 0;
    li.addEventListener("click", function () {
      if (!canPlay(c, f.lesson)) {
        toast("এই লেসনটি লক করা — কোর্সটি কিনলে আনলক হবে");
        byId("lockNote").hidden = false;
        return;
      }
      loadLesson(idx, true);
    });
    ul.appendChild(li);
  });
  var total = flat.length,
    d = flat.filter(function (f) {
      return done[cur.course + ":" + f.ci + ":" + f.li];
    }).length;
  var pct = total ? Math.round((d / total) * 100) : 0;
  byId("courseProgress").style.width = pct + "%";
  byId("courseProgressText").textContent =
    c.title +
    " — " +
    bn(d) +
    "/" +
    bn(total) +
    "টি লেসন দেখা হয়েছে (" +
    bn(pct) +
    "%)";
  byId("lockNote").hidden = isOwned(c);
}
function parseDur(s) {
  if (!s || s === "—") return 600;
  var p = s.split(":");
  return +p[0] * 60 + +p[1];
}
function fmtT(s) {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
}
function loadLesson(flatIndex, autoplay) {
  var c = courseById(cur.course);
  var flat = flatLessons(c);
  var f = flat[flatIndex];
  if (!f) return;
  stopTimer();
  cur.flatIndex = flatIndex;
  cur.ci = f.ci;
  cur.li = f.li;
  cur.t = 0;
  cur.dur = parseDur(f.lesson.dur);
  cur.playing = false;
  byId("boardSub").textContent = c.title + " • " + f.chap;
  byId("boardTitle").textContent = f.lesson.title;
  byId("boardPoints").textContent =
    "শিক্ষক: Commerce Library শিক্ষক টিম • বাংলা ব্যাখ্যা • সাথে নোট ডাউনলোড করা যাবে";
  byId("nowTitle").textContent = f.lesson.title;
  byId("nowMeta").textContent =
    c.title +
    " • " +
    f.chap +
    (f.lesson.free && !isOwned(c) ? " • ফ্রি প্রিভিউ লেসন" : "");
  setPlayUI(false);
  updateProgress();
  renderLessons();
  if (autoplay) startPlay();
}
function setPlayUI(playing) {
  byId("player").classList.toggle("playing", playing);
  byId("screen").classList.toggle("playing", playing);
  byId("playIcon").innerHTML = playing
    ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>'
    : '<path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>';
}
function updateProgress() {
  var pct = cur.dur ? (cur.t / cur.dur) * 100 : 0;
  byId("progressFill").style.width = pct + "%";
  byId("progressBar").setAttribute("aria-valuenow", Math.round(pct));
  byId("timeLabel").textContent = fmtT(cur.t) + " / " + fmtT(cur.dur);
}
function stopTimer() {
  if (cur.timer) {
    clearInterval(cur.timer);
    cur.timer = null;
  }
}
function startPlay() {
  if (cur.course == null) return;
  cur.playing = true;
  setPlayUI(true);
  stopTimer();
  /* demo playback runs faster than real time so progress is visible */
  cur.timer = setInterval(function () {
    cur.t += 1 * cur.speed;
    if (cur.t >= cur.dur) {
      cur.t = cur.dur;
      pausePlay();
      markDone();
      toast("লেসনটি শেষ হয়েছে ✓");
    }
    updateProgress();
  }, 120);
}
function pausePlay() {
  cur.playing = false;
  setPlayUI(false);
  stopTimer();
}
function markDone() {
  if (cur.course == null) return;
  done[cur.course + ":" + cur.ci + ":" + cur.li] = true;
  renderLessons();
}

/* ---------------- MCQ Practice ---------------- */
function MQ(ch, part, q, opts, ans, why, theory, src) {
  return {
    ch: ch,
    part: part,
    q: q,
    opts: opts,
    ans: ans,
    why: why,
    theory: theory,
    src: src || "",
  };
}
/* src-এর ধরন: "board:ঢাকা বোর্ড ২০২৪" = বিগত সালের আসল বোর্ড প্রশ্ন, "model:মডেল টেস্ট — ..." = অনলাইন মডেল টেস্টের প্রশ্ন।
   বোর্ড/মডেল প্রশ্নগুলো অনলাইনের প্রকাশিত প্রশ্নব্যাংক থেকে নেওয়া — উৎসের তালিকা MCQ অংশের নিচে দেওয়া আছে। */
function mcqSrcInfo(q) {
  if (!q || !q.src) return null;
  var i = q.src.indexOf(":");
  if (i < 0) return { type: "board", label: q.src };
  return { type: q.src.slice(0, i), label: q.src.slice(i + 1) };
}
function MCH(name, detail, topics) {
  return { name: name, detail: detail, topics: topics };
}
var MCQ_SUBJECTS = [
  {
    id: "acc1",
    title: "হিসাববিজ্ঞান ১ম পত্র",
    color: "#0d4f4a",
    total: 62,
    chapters: [
      MCH(
        "অধ্যায় ১: হিসাববিজ্ঞান পরিচিতি",
        "হিসাববিজ্ঞানের ভিত্তি — হিসাব সমীকরণ, লেনদেন বিশ্লেষণ আর ডেবিট-ক্রেডিটের নিয়ম। এই অধ্যায়ের ধারণা দুর্বল হলে পরের সব অধ্যায়ে ভুল হবে, তাই বোর্ডেও এখান থেকে প্রতিবছর প্রশ্ন আসে।",
        [
          "হিসাববিজ্ঞান পরিচিতি ও হিসাব সমীকরণ",
          "লেনদেন বিশ্লেষণ ও মূলধন আনয়ন",
          "ডেবিট-ক্রেডিট নিয়ম",
        ],
      ),
      MCH(
        "অধ্যায় ২: হিসাবের বইসমূহ",
        "লেনদেন প্রথমে জাবেদায়, তারপর খতিয়ানে স্থানান্তর — এই ধারাবাহিক প্রক্রিয়াটাই এই অধ্যায়ের মূল বিষয়। নগদান বইও এই অধ্যায়ের অংশ।",
        [
          "সাধারণ জাবেদা — ধারে বিক্রয়",
          "খতিয়ান — হিসাবের প্রধান বই",
          "বিশেষ জাবেদা ও ডেবিট নোট",
          "তিনঘরা নগদান বই",
          "ব্যাংক হিসাব",
        ],
      ),
      MCH(
        "অধ্যায় ৩: ব্যাংক সমন্বয় বিবরণী",
        "নগদান বইয়ের ব্যাংক জের ও ব্যাংক বিবরণীর জেরের পার্থক্যের কারণ নির্ণয় করে মেলানোই এই অধ্যায়ের কাজ। বাস্তব ব্যাংকিংয়ের সাথে সরাসরি সম্পর্কিত।",
        [
          "ব্যাংক সমন্বয় বিবরণী",
          "ব্যাংক জের ও নগদান জেরের পার্থক্যের কারণ",
          "অনাদায়ী চেক ও ব্যাংক চার্জ",
        ],
      ),
      MCH(
        "অধ্যায় ৪: রেওয়ামিল",
        "খতিয়ানের জের দিয়ে রেওয়ামিল তৈরি, গাণিতিক নির্ভুলতা যাচাই আর ভুল ধরা ও সংশোধনের অধ্যায়।",
        ["রেওয়ামিল ও ভুল সংশোধন", "রেওয়ামিলের সীমাবদ্ধতা", "অনিশ্চিত হিসাব"],
      ),
      MCH(
        "অধ্যায় ৫: হিসাববিজ্ঞানের নীতিমালা",
        "হিসাব রাখার স্বীকৃত ধারণা ও নীতিমালা — মিলকরণ, পূর্ণ প্রকাশ, রক্ষণশীলতা ও ধারাবাহিকতা।",
        [
          "হিসাববিজ্ঞানের ধারণা ও নীতিমালা",
          "মিলকরণ ও পূর্ণ প্রকাশ নীতি",
          "রক্ষণশীলতা ও ধারাবাহিকতা",
        ],
      ),
      MCH(
        "অধ্যায় ৬: প্রাপ্য হিসাবসমূহের হিসাবরক্ষণ",
        "দেনাদার, অনাদায়ী পাওনা ও তার সঞ্চিতি এবং প্রাপ্য বিলের হিসাবরক্ষণ।",
        [
          "প্রাপ্য হিসাব ও অনাদায়ী পাওনা",
          "অনাদায়ী পাওনা সঞ্চিতি",
          "প্রাপ্য বিল ও নোট",
        ],
      ),
      MCH(
        "অধ্যায় ৭: কার্যপত্র",
        "আর্থিক বিবরণী তৈরির আগে সমন্বয়সহ হিসাব সাজানোর কার্যপত্র — কাঠামো ও বর্ধিত কার্যপত্র।",
        ["কার্যপত্রের ধারণা ও কাঠামো", "সমন্বয় দাখিলা", "বর্ধিত কার্যপত্র"],
      ),
      MCH(
        "অধ্যায় ৮: দৃশ্যমান ও অদৃশ্যমান সম্পদের হিসাবরক্ষণ",
        "স্থায়ী সম্পদের অবচয়, অবচয়ের পদ্ধতি এবং সুনাম-পেটেন্টের মতো অদৃশ্যমান সম্পদের অবলোপন।",
        [
          "স্থায়ী সম্পদ ও অবচয়",
          "অবচয়ের পদ্ধতিসমূহ",
          "অদৃশ্যমান সম্পদ ও অবলোপন",
        ],
      ),
      MCH(
        "অধ্যায় ৯: আর্থিক বিবরণী",
        "বিশদ আয় বিবরণী ও আর্থিক অবস্থার বিবরণী তৈরির পূর্ণাঙ্গ অধ্যায় — একাদশ শ্রেণির সবচেয়ে বেশি নম্বরের অংশ।",
        [
          "বিশদ আয় বিবরণী",
          "আর্থিক অবস্থার বিবরণী",
          "মালিকানা স্বত্বের পরিবর্তন বিবরণী",
        ],
      ),
      MCH(
        "অধ্যায় ১০: একতরফা দাখিলা পদ্ধতি",
        "অসম্পূর্ণ তথ্য থেকে মূলধন নির্ণয় ও লাভ-ক্ষতি বের করা এবং একতরফা পদ্ধতিকে দুতরফায় রূপান্তর।",
        [
          "একতরফা দাখিলার ধারণা",
          "মূলধন নির্ণয় পদ্ধতি",
          "একতরফা থেকে দুতরফায় রূপান্তর",
        ],
      ),
    ],
    questions: [
      MQ(
        0,
        0,
        "হিসাব সমীকরণ কোনটি?",
        [
          "সম্পদ = দায় + মালিকানা স্বত্ব",
          "সম্পদ = দায় − মালিকানা স্বত্ব",
          "দায় = সম্পদ + মালিকানা স্বত্ব",
          "মালিকানা স্বত্ব = সম্পদ + দায়",
        ],
        0,
        "তুমি সম্পদ, দায় ও মালিকানা স্বত্বের সম্পর্কটি উল্টোভাবে ভেবেছ। প্রতিষ্ঠানের সব সম্পদের দাবিদার দুই পক্ষ — বাইরের পাওনাদার (দায়) আর মালিক (মালিকানা স্বত্ব)। তাই সম্পদ সবসময় এই দুইয়ের যোগফলের সমান হয়।",
        "তত্ত্ব: হিসাব সমীকরণ A = L + OE। প্রতিটি লেনদেনের পরও এই সমীকরণের দুই পাশ সমান থাকে — এটাই দুতরফা দাখিলা পদ্ধতির ভিত্তি।",
      ),
      MQ(
        0,
        0,
        "হিসাববিজ্ঞানকে ‘ব্যবসায়ের ভাষা’ বলা হয় কেন?",
        [
          "এটি শুধু অঙ্কের বিষয় বলে",
          "এটি আর্থিক তথ্য সাজিয়ে সিদ্ধান্ত গ্রহণের উপযোগী করে উপস্থাপন করে বলে",
          "এতে শুধু ইংরেজি শব্দ ব্যবহৃত হয় বলে",
          "এটি শুধু ব্যাংকের জন্য প্রয়োজন বলে",
        ],
        1,
        "শুধু অঙ্ক জানাই হিসাববিজ্ঞান নয় — লেনদেনের তথ্য সংগ্রহ, সাজানো ও বিশ্লেষণ করে মালিক, ব্যবস্থাপক ও বিনিয়োগকারীর সিদ্ধান্তের উপযোগী করে তোলাই এর কাজ, তাই একে ব্যবসায়ের ভাষা বলা হয়।",
        "তত্ত্ব: হিসাববিজ্ঞানের ধাপ — লেনদেন শনাক্তকরণ → লিপিবদ্ধকরণ → শ্রেণিবদ্ধকরণ → সংক্ষেপণ → আর্থিক বিবরণীতে উপস্থাপন ও বিশ্লেষণ।",
      ),
      MQ(
        0,
        0,
        "মালিক কারবার থেকে নগদ ২০,০০০ টাকা উত্তোলন করলে হিসাব সমীকরণে কী পরিবর্তন হবে?",
        [
          "সম্পদ ও দায় বাড়বে",
          "সম্পদ ও মালিকানা স্বত্ব দুটোই কমবে",
          "শুধু দায় কমবে",
          "কোনো পরিবর্তন হবে না",
        ],
        1,
        "উত্তোলনে নগদ টাকা (সম্পদ) কমে যায়, আর মালিকের দাবি অর্থাৎ মালিকানা স্বত্বও ঠিক একই পরিমাণ কমে — দায়ের কোনো পরিবর্তন হয় না।",
        "তত্ত্ব: উত্তোলন হলো মূলধনের বিপরীত হিসাব। ব্যক্তিগত প্রয়োজনে উত্তোলন কারবারের খরচ নয় — এটি মালিকানা স্বত্ব হ্রাস করে, ফলে সমীকরণের দুই পাশই ২০,০০০ টাকা করে কমে।",
      ),
      MQ(
        0,
        1,
        "মালিক নগদ ৫০,০০০ টাকা দিয়ে কারবার শুরু করলেন। এটি কোন ধরনের লেনদেন?",
        [
          "শুধু সম্পদ বাড়বে",
          "সম্পদ ও মালিকানা স্বত্ব দুটোই বাড়বে",
          "সম্পদ ও দায় দুটোই বাড়বে",
          "শুধু দায় বাড়বে",
        ],
        1,
        "শুধু নগদ (সম্পদ) বাড়ে ভাবলে ভুল হবে — টাকাটা মালিক দিয়েছেন, তাই কারবারের কাছে মালিকের দাবি অর্থাৎ মূলধনও একই পরিমাণ বেড়ে যায়।",
        "তত্ত্ব: মূলধন আনয়ন একটি বিনিময়মূলক লেনদেন। নগদ হিসাব ডেবিট, মূলধন হিসাব ক্রেডিট — দুই দিকেই ৫০,০০০ টাকা বাড়ে বলে সমীকরণ ভারসাম্যে থাকে।",
      ),
      MQ(
        0,
        2,
        "আসবাবপত্র ক্রয় করা হলে ডেবিট হবে কোন হিসাব?",
        ["নগদ হিসাব", "ক্রয় হিসাব", "আসবাবপত্র হিসাব", "মূলধন হিসাব"],
        2,
        "ক্রয় হিসাব ডেবিট হয় শুধু পণ্য ক্রয়ে (পুনরায় বিক্রির জন্য কেনা জিনিস)। আসবাবপত্র দীর্ঘদিন ব্যবহারের জন্য কেনা হয়, তাই এটি আলাদা সম্পদ হিসাব।",
        "তত্ত্ব: সম্পদ বাড়লে ডেবিট হয়। আসবাবপত্র একটি স্থায়ী সম্পদ — ক্রয় হিসাব শুধু ব্যবসায়িক পণ্যের জন্য ব্যবহৃত হয়।",
      ),
      MQ(
        1,
        0,
        "ধারে পণ্য বিক্রয় করা হলে জাবেদা দাখিলা কোনটি হবে?",
        [
          "নগদ হিসাব ডেবিট, বিক্রয় হিসাব ক্রেডিট",
          "দেনাদার হিসাব ডেবিট, বিক্রয় হিসাব ক্রেডিট",
          "বিক্রয় হিসাব ডেবিট, দেনাদার হিসাব ক্রেডিট",
          "দেনাদার হিসাব ডেবিট, নগদ হিসাব ক্রেডিট",
        ],
        1,
        "ধারে বিক্রয়ে নগদ টাকা আসে না, আসে পাওনা — অর্থাৎ দেনাদার সৃষ্টি হয়। নগদ হিসাব ডেবিট করা যাবে না, কারণ টাকা এখনো পাওয়া যায়নি।",
        "তত্ত্ব: ধারে বিক্রয় = দেনাদার হিসাব ডেবিট (সম্পদ বাড়ল), বিক্রয় হিসাব ক্রেডিট (আয় বাড়ল)। নগদে বিক্রয় হলেই কেবল নগদ হিসাব ডেবিট হতো।",
      ),
      MQ(
        1,
        1,
        "খতিয়ানকে বলা হয় —",
        [
          "হিসাবের প্রাথমিক বই",
          "হিসাবের প্রধান বই",
          "লেনদেনের ডায়েরি",
          "সহকারী বই",
        ],
        1,
        "জাবেদা হলো প্রাথমিক বই, কারণ লেনদেন সেখানে প্রথম লেখা হয়। খতিয়ানে হিসাব অনুযায়ী শ্রেণিবদ্ধ করে স্থানান্তর করা হয় বলে এটিই প্রধান বই।",
        "তত্ত্ব: হিসাব প্রক্রিয়ার ধাপ — লেনদেন → জাবেদা (প্রাথমিক বই) → খতিয়ান (প্রধান বই) → রেওয়ামিল → আর্থিক বিবরণী।",
      ),
      MQ(
        1,
        2,
        "ক্রয় ফেরত জাবেদায় কোন তথ্যটি লেখা হয়?",
        ["নগদ মূল্য", "ডেবিট নোটের বিবরণ", "চেক নম্বর", "ব্যাংকের নাম"],
        1,
        "ক্রয় ফেরতের ভিত্তি হলো ডেবিট নোট — ক্রেতা বিক্রেতাকে এই নোট পাঠিয়ে জানায় যে পণ্য ফেরত দেওয়া হচ্ছে এবং তার হিসাব ডেবিট করা হলো।",
        "তত্ত্ব: বিক্রয় ফেরতের ভিত্তি ক্রেডিট নোট, আর ক্রয় ফেরতের ভিত্তি ডেবিট নোট — এই জোড়াটি পরীক্ষায় প্রায়ই আসে।",
      ),
      MQ(
        1,
        3,
        "তিনঘরা নগদান বইতে ঘর তিনটি হলো —",
        [
          "নগদ, ব্যাংক ও বাট্টা",
          "নগদ, ক্রয় ও বিক্রয়",
          "ব্যাংক, দেনাদার ও পাওনাদার",
          "নগদ, বাট্টা ও চেক",
        ],
        0,
        "ক্রয়-বিক্রয় বা দেনাদার-পাওনাদারের জন্য নগদান বইতে আলাদা ঘর থাকে না। তিনঘরা নগদান বই শুধু নগদ, ব্যাংক আর নগদ বাট্টার হিসাব একসাথে রাখে।",
        "তত্ত্ব: তিনঘরা নগদান বই = নগদ ঘর + ব্যাংক ঘর + বাট্টা ঘর। প্রাপ্ত বাট্টা ডেবিট দিকে, প্রদত্ত বাট্টা ক্রেডিট দিকে লেখা হয়।",
      ),
      MQ(
        2,
        0,
        "ব্যাংক সমন্বয় বিবরণী তৈরি করা হয় কেন?",
        [
          "ব্যাংক বিবরণী ও নগদান বইয়ের ব্যাংক ঘরের জেরের পার্থক্যের কারণ নির্ণয় করতে",
          "নগদ তহবিলের জের বের করতে",
          "রেওয়ামিল মেলাতে",
          "লাভ-ক্ষতি নির্ণয় করতে",
        ],
        0,
        "ব্যাংক সমন্বয়ের উদ্দেশ্য লাভ বা রেওয়ামিল নয় — একই ব্যাংক হিসাবের দুটি জের (প্রতিষ্ঠানের বইয়ে ও ব্যাংকের বিবরণীতে) কেন আলাদা হলো, তার কারণগুলো খুঁজে মেলানোই এর কাজ।",
        "তত্ত্ব: পার্থক্যের সাধারণ কারণ — জমা দেওয়া কিন্তু ব্যাংকে ওঠেনি এমন চেক, ইস্যু করা কিন্তু উপস্থাপিত হয়নি এমন চেক, ব্যাংক চার্জ ও সরাসরি জমা।",
      ),
      MQ(
        3,
        0,
        "রেওয়ামিলের দুই পাশ না মিললে বুঝতে হবে —",
        [
          "কারবারে লোকসান হয়েছে",
          "কোনো হিসাবগত ভুল হয়েছে",
          "মূলধন কমে গেছে",
          "ব্যাংক জের ভুল আছে",
        ],
        1,
        "রেওয়ামিল না মেলা লাভ-লোকসানের লক্ষণ নয়। এটি শুধু গাণিতিক নির্ভুলতার পরীক্ষা — না মিললে জাবেদা, খতিয়ান বা জের টানায় কোথাও ভুল আছে।",
        "তত্ত্ব: তবে রেওয়ামিল মিললেও সব ভুল ধরা পড়ে না — যেমন নীতিগত ভুল বা পুরোপুরি বাদ পড়া লেনদেন রেওয়ামিল মিললেও থেকে যায়।",
      ),
      MQ(
        0,
        1,
        "উদ্দীপকটি পড়ো: ২০২৩ সালের ১লা জানুয়ারি মিঃ ফাহিম নগদ ৩,০০,০০০ টাকা, পণ্যদ্রব্য ১,০০,০০০ টাকা এবং ৬০,০০০ টাকার ঋণ নিয়ে ব্যবসায় শুরু করেন। মিঃ ফাহিমের মোট সম্পদের পরিমাণ কত?",
        ["৩,০০,০০০ টাকা", "৩,৬০,০০০ টাকা", "৪,০০,০০০ টাকা", "৪,৬০,০০০ টাকা"],
        2,
        "শুধু নগদ টাকাই সম্পদ নয় — পণ্যদ্রব্যও সম্পদ। নগদ ৩,০০,০০০ + পণ্যদ্রব্য ১,০০,০০০ = মোট সম্পদ ৪,০০,০০০ টাকা। ঋণের ৬০,০০০ টাকা দায়ের দিকে যাবে, সম্পদ থেকে বাদ যাবে না।",
        "তত্ত্ব: মোট সম্পদ = নগদ + পণ্যদ্রব্য = ৪,০০,০০০ টাকা। মালিকানা স্বত্ব = সম্পদ − দায় = ৪,০০,০০০ − ৬০,০০০ = ৩,৪০,০০০ টাকা।",
        "board:ঢাকা বোর্ড ২০২৪",
      ),
      MQ(
        3,
        0,
        "উদ্দীপক: মেশিন সংস্থাপন ব্যয় ৫০,০০০ টাকা ভুলে মজুরির মধ্যে অন্তর্ভুক্ত করা হয়েছে। এটি কোন ধরনের ভুল?",
        ["লেখার ভুল", "পরিপূরক ভুল", "করণিক ভুল", "নীতিগত ভুল"],
        3,
        "মেশিন সংস্থাপন ব্যয় মূলধনী ব্যয়, কিন্তু তা মুনাফাজাতীয় ব্যয় (মজুরি) হিসেবে দেখানো হয়েছে — ব্যয়ের প্রকৃতি বা নীতিই ভুল হয়েছে, অঙ্কের হিসাবের ভুল নয়। তাই এটি নীতিগত ভুল।",
        "তত্ত্ব: মূলধনী ব্যয়কে মুনাফাজাতীয় ব্যয় ধরা (বা উল্টোটা) = নীতিগত ভুল। এই ভুলে রেওয়ামিল মিললেও লাভ ও সম্পদের মূল্য ভুল হয়।",
        "board:ঢাকা বোর্ড ২০২৪",
      ),
      MQ(
        1,
        2,
        "উদ্দীপক: ২০২৩ সালের ১ মার্চ মিঃ মোস্তাক ২/১০, n/৩০ শর্তে ২০,০০০ টাকার পণ্য ক্রয় করেন। তিনি ১০ দিনের মধ্যে পাওনা পরিশোধ করলে বাট্টা পাবেন কত টাকা?",
        ["২০০ টাকা", "৪০০ টাকা", "২,০০০ টাকা", "২,৪০০ টাকা"],
        1,
        "শর্ত ২/১০ মানে ১০ দিনের মধ্যে পরিশোধে ২% বাট্টা। ২০,০০০ × ২% = ৪০০ টাকা। ২,০০০ টাকা ধরলে তা ১০% হয়ে যায় — শর্তের প্রথম সংখ্যাটিই বাট্টার হার।",
        "তত্ত্ব: ২/১০, n/৩০ = ১০ দিনে পরিশোধে ২% নগদ বাট্টা, অন্যথায় পুরো টাকা ৩০ দিনে পরিশোধযোগ্য। বাট্টা বাদে পরিশোধ করতে হবে ২০,০০০ − ৪০০ = ১৯,৬০০ টাকা।",
        "board:ঢাকা বোর্ড ২০২৪",
      ),
      MQ(
        0,
        0,
        "ব্যাংক জমাতিরিক্ত উত্তোলন (Bank Overdraft) কোন ধরনের হিসাব?",
        ["মূলধন হিসাব", "সম্পদ হিসাব", "দায় হিসাব", "উত্তোলন হিসাব"],
        2,
        "জমাতিরিক্ত উত্তোলন মানে ব্যাংকে জমার চেয়ে বেশি টাকা তোলা — অর্থাৎ ব্যাংকের কাছে ঋণী থাকা। তাই এটি মালিকের ব্যক্তিগত উত্তোলন নয়, প্রতিষ্ঠানের দায়।",
        "তত্ত্ব: ব্যাংক জমাতিরিক্ত = চলতি দায়। আর্থিক অবস্থার বিবরণীতে দায়ের দিকে দেখানো হয়।",
        "model:মডেল প্রশ্ন — প্রথম আলো (HSC ২০২৩, অধ্যায় ১)",
      ),
      MQ(
        0,
        1,
        "সেবা প্রদান করে নগদ পাওয়া গেলে হিসাব সমীকরণে কী প্রভাব পড়বে?",
        [
          "সম্পদ বৃদ্ধি ও দায় বৃদ্ধি",
          "সম্পদ বৃদ্ধি ও মালিকানাস্বত্ব বৃদ্ধি",
          "সম্পদ বৃদ্ধি ও সম্পদ হ্রাস",
          "দায় হ্রাস ও মালিকানাস্বত্ব বৃদ্ধি",
        ],
        1,
        "সেবা দিয়ে নগদ পেলে নগদ (সম্পদ) বাড়ে এবং সেবা আয় মালিকানাস্বত্ব বাড়ায়। কোনো দায় সৃষ্টি হয় না, কারণ কাজটি সম্পন্ন করেই টাকা পাওয়া গেছে।",
        "তত্ত্ব: আয় অর্জন → মালিকানাস্বত্ব বৃদ্ধি। নগদে সেবা বিক্রয়: নগদ হিসাব ডেবিট, সেবা আয় হিসাব ক্রেডিট।",
        "model:মডেল প্রশ্ন — প্রথম আলো (HSC ২০২৩, অধ্যায় ১)",
      ),
      MQ(
        0,
        0,
        "হিসাব তথ্যের অভ্যন্তরীণ ব্যবহারকারী কে?",
        ["আয়কর কর্তৃপক্ষ", "পাওনাদার", "ব্যবস্থাপক", "বিনিয়োগকারী"],
        2,
        "আয়কর কর্তৃপক্ষ, পাওনাদার ও বিনিয়োগকারী — সবাই প্রতিষ্ঠানের বাইরের পক্ষ, অর্থাৎ বহিঃস্থ ব্যবহারকারী। ব্যবস্থাপক প্রতিষ্ঠানের ভেতরের লোক, তাই তিনিই অভ্যন্তরীণ ব্যবহারকারী।",
        "তত্ত্ব: অভ্যন্তরীণ ব্যবহারকারী — মালিক, ব্যবস্থাপক ও কর্মকর্তা। বহিঃস্থ ব্যবহারকারী — পাওনাদার, বিনিয়োগকারী, সরকার ও ব্যাংক।",
        "model:মডেল প্রশ্ন — প্রথম আলো (HSC ২০২৩, অধ্যায় ১)",
      ),
      MQ(
        0,
        0,
        "নিজের কাজের জন্য অন্যের নিকট বা তৃতীয় পক্ষের নিকট দায়বদ্ধতাকে কী বলে?",
        ["মূল্যবোধ", "নৈতিকতা", "জবাবদিহি", "ভাবমূর্তি"],
        2,
        "নৈতিকতা হলো ভালো-মন্দের বোধ, কিন্তু নিজের কাজের হিসাব অন্যের কাছে দেওয়ার বাধ্যবাধকতাকেই জবাবদিহি (Accountability) বলে — এটি হিসাববিজ্ঞানের একটি মৌল ধারণা।",
        "তত্ত্ব: জবাবদিহি থেকেই হিসাবরক্ষণের প্রয়োজন জন্ম নেয় — ব্যবস্থাপক মালিকের কাছে, মালিক সমাজের কাছে দায়বদ্ধ।",
        "model:মডেল প্রশ্ন — প্রথম আলো (HSC ২০২৩, অধ্যায় ১)",
      ),
      MQ(
        0,
        1,
        "লেনদেনের উৎস কী?",
        ["ক্রয়", "বিক্রয়", "অর্থ", "ঘটনা"],
        3,
        "ক্রয়-বিক্রয় নিজেই ঘটনা, আর অর্থ হলো মাধ্যম মাত্র। যেকোনো আর্থিক ঘটনা ঘটলেই তা থেকে লেনদেনের সৃষ্টি হয় — তাই লেনদেনের উৎস হলো ঘটনা।",
        "তত্ত্ব: সব ঘটনাই লেনদেন নয় — শুধু অর্থের অঙ্কে পরিমাপযোগ্য ও আর্থিক অবস্থার পরিবর্তন ঘটায় এমন ঘটনাই লেনদেন।",
        "model:মডেল প্রশ্ন — প্রথম আলো (HSC ২০২৩, অধ্যায় ১)",
      ),
      MQ(
        0,
        0,
        "নিট লাভের অর্থ কে দাবি করতে পারে?",
        ["মালিক", "সরকার", "বিনিয়োগকারী", "ঋণদানকারী"],
        0,
        "সরকার, বিনিয়োগকারী বা ঋণদানকারী নিট লাভের দাবিদার নন — তাঁদের দাবি যথাক্রমে কর, লভ্যাংশ বা সুদে সীমাবদ্ধ। ব্যবসায়ের সব আয়-ব্যয়ের পর যা থাকে, তা মালিকেরই প্রাপ্য।",
        "তত্ত্ব: নিট লাভ মালিকের দাবি, কারণ লাভ হলে মালিকানা স্বত্ব বাড়ে আর লোকসান হলে কমে। তাই নিট লাভ মালিকানা স্বত্বের অংশ হিসেবেই দেখানো হয়।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        4,
        "ব্যাংক হিসাব প্রধানত কত প্রকার?",
        ["২ প্রকার", "৩ প্রকার", "৪ প্রকার", "৫ প্রকার"],
        1,
        "ব্যাংক হিসাবের নানা উপ-ধরন থাকলেও প্রধান ভাগ তিনটিই — এর বেশি ভাগ ধরলে উপ-ধরনগুলোকে প্রধান হিসাব ধরে ফেলা হয়।",
        "তত্ত্ব: প্রধান ব্যাংক হিসাব তিন প্রকার — চলতি হিসাব, সঞ্চয়ী হিসাব ও স্থায়ী (মেয়াদি) হিসাব। প্রয়োজনে বিশেষ চলতির মতো উপ-ধরন এগুলো থেকেই তৈরি হয়।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        0,
        "অবচয় একটি — i. ব্যয় বহন প্রক্রিয়া ii. মূল্যহ্রাসজনিত ব্যয় iii. অনগদ ব্যয়। নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "শুধু দুটি বৈশিষ্ট্য বেছে নিলে একটি বাদ পড়ে যায় — অবচয়ের তিনটি বৈশিষ্ট্যই একসাথে সত্য: এটি ব্যয় বণ্টনের প্রক্রিয়া, মূল্যহ্রাসজনিত ব্যয় এবং এতে কোনো নগদ অর্থ বেরিয়ে যায় না।",
        "তত্ত্ব: অবচয় হলো স্থায়ী সম্পদের ক্রয়মূল্যকে তার ব্যবহারকাল জুড়ে ব্যয় হিসেবে বণ্টন করার প্রক্রিয়া। এটি অনগদ (Non-cash) ব্যয় — অবচয় ধরার সময় কোনো নগদ পরিশোধ হয় না।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        0,
        "ক্রয় ফেরত রেওয়ামিলের ক্রেডিট পাশে দেখানো হয় কেন?",
        [
          "আয় হ্রাসের জন্য",
          "আয় বৃদ্ধির জন্য",
          "ব্যয় বৃদ্ধির জন্য",
          "ব্যয় হ্রাসের জন্য",
        ],
        3,
        "ক্রয় ফেরত কোনো আয় নয় — পণ্য ফেরত গেলে মোট ক্রয়ের পরিমাণ কমে যায়। ক্রয় একটি ব্যয়, তাই তার হ্রাস ক্রেডিট পাশে দেখানো হয়।",
        "তত্ত্ব: রেওয়ামিলে ক্রয় ডেবিট পাশে থাকে। ক্রয় ফেরত সেই ব্যয়কে কমায় বলে বিপরীত পাশে অর্থাৎ ক্রেডিট পাশে বসে — একে ক্রয়ের বিপরীত হিসাবও বলা হয়।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        0,
        "মিরাজ অ্যান্ড সন্স-এর হিসাবরক্ষক রেওয়ামিলে পণ্য ক্রয় ৫০,০০০ টাকার পরিবর্তে ৬০,০০০ টাকা এবং পণ্য বিক্রয় ৭০,০০০ টাকার পরিবর্তে ৮০,০০০ টাকা লিপিবদ্ধ করলেন; তবু রেওয়ামিল মিলে গেল। ভুলটি কোন ধরনের?",
        ["পরিপূরক ভুল", "বাদ পড়ার ভুল", "নীতিগত ভুল", "লেখার ভুল"],
        0,
        "কোনো লেনদেন বাদ পড়েনি, নীতিও ভুল হয়নি — দুই পাশেই ঠিক ১০,০০০ টাকা করে বেশি লেখা হয়েছে, ফলে একটি ভুল অপরটিকে পূরণ করে দিয়েছে। তাই রেওয়ামিল মিলে গেছে।",
        "তত্ত্ব: পরিপূরক ভুল (Compensating Error) — দুই বা ততোধিক ভুলের অঙ্ক পরস্পর সমান ও বিপরীত হলে তারা একে অপরকে পূরণ করে, তাই রেওয়ামিলে এই ভুল ধরা পড়ে না।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        2,
        "ব্যাংক চার্জ ২৬০ টাকা নগদান বইতে ভুলক্রমে ৬২০ টাকা ডেবিট করা হয়েছে। এর ফলে নগদান বই ও ব্যাংক বিবরণীর উদ্বৃত্তের মধ্যে গরমিলের পরিমাণ কত হবে?",
        ["২৬০ টাকা", "৩৬০ টাকা", "৬২০ টাকা", "৮৮০ টাকা"],
        1,
        "গরমিল পুরো ৬২০ বা ২৬০ টাকা নয় — সঠিক চার্জ ২৬০ টাকার বাইরে অতিরিক্ত যতটুকু ডেবিট হয়েছে, গরমিল ঠিক ততটুকুই: ৬২০ − ২৬০ = ৩৬০ টাকা।",
        "তত্ত্ব: অঙ্কের ভুলে গরমিল = ভুল অঙ্ক − সঠিক অঙ্ক। এখানে নগদান বইয়ের জের ৩৬০ টাকা কম দেখাবে, ব্যাংক সমন্বয় বিবরণীতে এই পার্থক্যটিই সমন্বয় করতে হবে।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        0,
        "একটি ফার্মের বিক্রীত পণ্যের ব্যয় ৫,৪০,০০০ টাকা, সমাপনী মজুদ পণ্য ৩৫,০০০ টাকা এবং প্রারম্ভিক মজুদ পণ্যের মূল্য ২৫,০০০ টাকা হলে, চলতি বছরের ক্রয়ের পরিমাণ কত?",
        ["৬,০০,০০০ টাকা", "৫,৫০,০০০ টাকা", "৫,৩০,০০০ টাকা", "৪,৮০,০০০ টাকা"],
        1,
        "সূত্রটি উল্টো করে প্রয়োগ করতে হবে — বিক্রীত পণ্যের ব্যয়ের সাথে সমাপনী মজুদ যোগ করে প্রারম্ভিক মজুদ বাদ দিলেই ক্রয় পাওয়া যায়: ৫,৪০,০০০ + ৩৫,০০০ − ২৫,০০০ = ৫,৫০,০০০ টাকা।",
        "তত্ত্ব: বিক্রীত পণ্যের ব্যয় = প্রারম্ভিক মজুদ + ক্রয় − সমাপনী মজুদ। সুতরাং ক্রয় = বিক্রীত পণ্যের ব্যয় + সমাপনী মজুদ − প্রারম্ভিক মজুদ।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        1,
        "জামাল ট্রেডার্সের সমাপনী মজুদ পণ্য মূল্যায়ন করা হয়েছে ৬৫,০০০ টাকা, যার মধ্যে আগুনে বিনষ্ট পণ্য ৭,০০০ টাকা এবং ৪,০০০ টাকার মনিহারি অন্তর্ভুক্ত রয়েছে। সমাপনী মজুদের প্রকৃত মূল্য কত?",
        ["৫৪,০০০ টাকা", "৫৫,৪০০ টাকা", "৬৮,০০০ টাকা", "৭৬,০০০ টাকা"],
        0,
        "আগুনে বিনষ্ট পণ্য আর বিক্রির জন্য রাখা নেই, আর মনিহারি (স্টেশনারি) বিক্রয়যোগ্য পণ্যই নয় — দুটোই মজুদ থেকে বাদ যাবে: ৬৫,০০০ − ৭,০০০ − ৪,০০০ = ৫৪,০০০ টাকা।",
        "তত্ত্ব: সমাপনী মজুদে শুধু বিক্রয়যোগ্য অবস্থায় থাকা পণ্যই থাকে। বিনষ্ট পণ্য ক্ষতি হিসেবে এবং মনিহারি আলাদা সম্পদ/খরচ হিসেবে দেখাতে হয়।",
        "board:সিলেট বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        0,
        "ব্যবসায়ের সম্পদের ওপর মালিকের অধিকারকে কী বলে?",
        ["মালিকানা স্বত্ব", "সম্পদ", "দায়", "আয়"],
        0,
        "সম্পদ হলো ব্যবসায়ের মালিকানাধীন জিনিস, দায় হলো বাইরের পক্ষের দাবি। সম্পদের ওপর মালিকের নিজের দাবি বা অধিকারটিকেই মালিকানা স্বত্ব বলে।",
        "তত্ত্ব: হিসাব সমীকরণ অনুযায়ী মালিকানা স্বত্ব = মোট সম্পদ − মোট দায়। ব্যবসায়ের সম্পদ থেকে পাওনাদারদের দাবি বাদ দিলে যা অবশিষ্ট থাকে, তার ওপরই মালিকের অধিকার।",
        "board:ঢাকা ও যশোর বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        0,
        0,
        "ধারে বিক্রয়ের ফলে হিসাব সমীকরণ (A = L + OE)-এর কোন উপাদানের পরিবর্তন ঘটবে?",
        ["A ও L", "A ও OE", "L ও OE", "A, L ও OE"],
        1,
        "ধারে বিক্রয়ে কোনো দায় (L) সৃষ্টি হয় না — পাওনা হিসেবে সম্পদ (A) বাড়ে, আর বিক্রয় আয় মালিকানা স্বত্ব (OE) বাড়ায়। তাই পরিবর্তন শুধু A ও OE-তে।",
        "তত্ত্ব: ধারে বিক্রয় = দেনাদার/প্রাপ্য হিসাব (সম্পদ) বৃদ্ধি + বিক্রয় আয় (মালিকানা স্বত্ব) বৃদ্ধি। লেনদেনের পরও A = L + OE সমীকরণ ভারসাম্যে থাকে।",
        "board:ঢাকা ও সিলেট বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        7,
        2,
        "পেটেন্ট এবং গ্রন্থস্বত্ব কোন ধরনের সম্পদ?",
        [
          "চলতি সম্পত্তি",
          "অস্পর্শনীয় সম্পত্তি",
          "ত্বরিত সম্পত্তি",
          "ভূয়া সম্পত্তি",
        ],
        1,
        "পেটেন্ট বা গ্রন্থস্বত্ব চোখে দেখা বা ছোঁয়া যায় না, কিন্তু এগুলো থেকে ভবিষ্যতে অর্থনৈতিক সুবিধা পাওয়া যায় — তাই এগুলো চলতি বা ভূয়া সম্পদ নয়, অস্পর্শনীয় (অদৃশ্যমান) সম্পদ।",
        "তত্ত্ব: যেসব সম্পদের বাহ্যিক অস্তিত্ব নেই কিন্তু আইনগত অধিকার থেকে আয় আসে (পেটেন্ট, গ্রন্থস্বত্ব, সুনাম, ট্রেডমার্ক) সেগুলো অস্পর্শনীয় সম্পদ; মেয়াদ শেষে এগুলো অবলোপন করা হয়।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        2,
        1,
        "ব্যাংক বিবরণীতে ডেবিট হবে— i. ধার্যকৃত সুদ ii. ধার্যকৃত চার্জ iii. মঞ্জুরিকৃত সুদ; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        0,
        "ব্যাংক বিবরণীতে গ্রাহকের হিসাব ব্যাংকের কাছে দায়। ব্যাংক সুদ বা চার্জ ধার্য করলে গ্রাহকের জমা কমে, অর্থাৎ ব্যাংক গ্রাহকের হিসাব ডেবিট করে। কিন্তু মঞ্জুরিকৃত সুদে জমা বাড়ে — তা ক্রেডিট হয়, ডেবিট নয়।",
        "তত্ত্ব: ব্যাংকের বইয়ে গ্রাহকের জমা = ব্যাংকের দায়। দায় কমলে ডেবিট, বাড়লে ক্রেডিট। ধার্যকৃত সুদ ও চার্জ জমা কমায় বলে ডেবিট; মঞ্জুরিকৃত সুদ জমা বাড়ায় বলে ক্রেডিট।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        9,
        1,
        "মি. আরিফের ১ জানুয়ারি তারিখে হিসাবের উদ্বৃত্ত ছিল: হাতে নগদ ১,০৫,০০০ টাকা, ব্যাংকে জমা ১,১০,০০০ টাকা, আসবাবপত্র ১,১৫,০০০ টাকা, মজুদ পণ্য ১,২০,০০০ টাকা, প্রদেয় হিসাব ৩৩,০০০ টাকা ও বকেয়া বেতন ১৮,০০০ টাকা। মি. আরিফের মোট সম্পদ কত টাকা?",
        ["৩,৯৯,০০০ টাকা", "৪,৩২,০০০ টাকা", "৪,১৭,০০০ টাকা", "৪,৫০,০০০ টাকা"],
        3,
        "প্রদেয় হিসাব ও বকেয়া বেতন হলো দায় — সম্পদের যোগফলে এগুলো আসবে না। শুধু সম্পদগুলো যোগ করলেই মোট সম্পদ পাওয়া যায়: ১,০৫,০০০ + ১,১০,০০০ + ১,১৫,০০০ + ১,২০,০০০ = ৪,৫০,০০০ টাকা।",
        "তত্ত্ব: মোট সম্পদ = সব চলতি ও স্থায়ী সম্পদের যোগফল। দায় বাদ দিয়ে সম্পদ বের করা হয় না; দায় বাদ দিলে যা পাওয়া যায় তা হলো মূলধন।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        9,
        1,
        "মি. আরিফের ১ জানুয়ারি তারিখে হাতে নগদ ১,০৫,০০০ টাকা, ব্যাংকে জমা ১,১০,০০০ টাকা, আসবাবপত্র ১,১৫,০০০ টাকা, মজুদ পণ্য ১,২০,০০০ টাকা, প্রদেয় হিসাব ৩৩,০০০ টাকা ও বকেয়া বেতন ১৮,০০০ টাকা ছিল। মি. আরিফের প্রারম্ভিক মূলধন কত টাকা?",
        ["৫১,০০০ টাকা", "২,১৫,০০০ টাকা", "৩,৯৯,০০০ টাকা", "৪,৫০,০০০ টাকা"],
        2,
        "মোট সম্পদ ৪,৫০,০০০ টাকা থেকে মোট দায় (৩৩,০০০ + ১৮,০০০ = ৫১,০০০) বাদ দিলেই প্রারম্ভিক মূলধন পাওয়া যায়: ৪,৫০,০০০ − ৫১,০০০ = ৩,৯৯,০০০ টাকা। শুধু দায়ের যোগফল বা মোট সম্পদকে মূলধন ভাবলে ভুল হবে।",
        "তত্ত্ব: একতরফা দাখিলায় মূলধন নির্ণয় পদ্ধতি — প্রারম্ভিক মূলধন = মোট সম্পদ − মোট দায় (হিসাব সমীকরণ A = L + OE থেকে OE = A − L)।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        7,
        0,
        "২০২২ সালের ১ জানুয়ারি মি. রূপম ১,৩৫,০০০ টাকা মূল্যের একটি যন্ত্রপাতি ক্রয় করলেন। যন্ত্রটির সংস্থাপন ব্যয় ২৫,০০০ টাকা, আয়ুষ্কাল ৫ বছর এবং মেয়াদ শেষে ভগ্নাবশেষ মূল্য হবে ১০,০০০ টাকা। যন্ত্রটির অবচয়যোগ্য মূল্য কত টাকা?",
        ["১,৩৫,০০০ টাকা", "১,৪৫,০০০ টাকা", "১,৫০,০০০ টাকা", "১,৬০,০০০ টাকা"],
        2,
        "শুধু ক্রয়মূল্য নিলে ভুল হবে — সংস্থাপন ব্যয়ও সম্পদের মূল্যের অংশ। মোট মূল্য = ১,৩৫,০০০ + ২৫,০০০ = ১,৬০,০০০ টাকা; সেখান থেকে ভগ্নাবশেষ মূল্য ১০,০০০ বাদ দিলে অবচয়যোগ্য মূল্য = ১,৫০,০০০ টাকা।",
        "তত্ত্ব: অবচয়যোগ্য মূল্য = (ক্রয়মূল্য + সংস্থাপন ব্যয়সহ মোট অর্জন মূল্য) − ভগ্নাবশেষ মূল্য। সম্পদ ব্যবহার উপযোগী করা পর্যন্ত সব ব্যয় মূল্যের অন্তর্ভুক্ত।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        7,
        1,
        "মি. রূপম ১,৩৫,০০০ টাকায় কেনা যন্ত্রপাতিতে সংস্থাপন ব্যয় করেন ২৫,০০০ টাকা। যন্ত্রটির আয়ুষ্কাল ৫ বছর ও ভগ্নাবশেষ মূল্য ১০,০০০ টাকা। সরলরৈখিক পদ্ধতিতে বার্ষিক অবচয় কত টাকা?",
        ["২৭,০০০ টাকা", "১৯,০০০ টাকা", "৩০,০০০ টাকা", "৩২,০০০ টাকা"],
        2,
        "অবচয়যোগ্য মূল্য = (১,৩৫,০০০ + ২৫,০০০) − ১০,০০০ = ১,৫০,০০০ টাকা। সরলরৈখিক পদ্ধতিতে প্রতি বছর সমান অবচয় হয়: ১,৫০,০০০ ÷ ৫ = ৩০,০০০ টাকা।",
        "তত্ত্ব: সরলরৈখিক পদ্ধতিতে বার্ষিক অবচয় = অবচয়যোগ্য মূল্য ÷ আয়ুষ্কাল। এই পদ্ধতিতে প্রতি বছর অবচয়ের পরিমাণ সমান থাকে।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        8,
        0,
        "সমন্বিত ক্রয় নির্ণয়ের সূত্র কোনটি?",
        [
          "ক্রয় + সমাপনী মজুদ − প্রারম্ভিক মজুদ",
          "প্রারম্ভিক মজুদ + ক্রয় − সমাপনী মজুদ",
          "প্রারম্ভিক মজুদ + সমাপনী মজুদ − ক্রয়",
          "ক্রয় − প্রারম্ভিক মজুদ + সমাপনী মজুদ",
        ],
        1,
        "সমন্বিত ক্রয়ে বছরের শুরুতে থাকা মজুদ যোগ হয়, কারণ সেটাও বিক্রির জন্য হাতে ছিল; আর বছর শেষে অবশিষ্ট মজুদ বাদ যায়, কারণ তা বিক্রি হয়নি। তাই সূত্র: প্রারম্ভিক মজুদ + ক্রয় − সমাপনী মজুদ।",
        "তত্ত্ব: সমন্বিত ক্রয় = প্রারম্ভিক মজুদ পণ্য + নিট ক্রয় − সমাপনী মজুদ পণ্য। এটি বিশদ আয় বিবরণীতে বিক্রীত পণ্যের ব্যয় নির্ণয়ের ভিত্তি।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        1,
        "হিসাববিজ্ঞানের কোন নীতি অনুযায়ী আয়ের বিপরীতে ব্যয়কে চার্জ করা হয়?",
        [
          "পূর্ণ প্রকাশ নীতি",
          "মিলকরণ নীতি",
          "রক্ষণশীলতা নীতি",
          "ধারাবাহিকতা নীতি",
        ],
        1,
        "পূর্ণ প্রকাশ মানে সব গুরুত্বপূর্ণ তথ্য জানানো, রক্ষণশীলতা মানে সম্ভাব্য ক্ষতির আগাম হিসাব — কোনোটিই আয়-ব্যয় মেলানোর নীতি নয়। যে বছরে আয় অর্জিত হয়, সেই আয় অর্জনের ব্যয়কে একই বছরে খরচ দেখানোর নীতিই মিলকরণ নীতি।",
        "তত্ত্ব: মিলকরণ (Matching) নীতি — কোনো হিসাবকালের আয়ের সাথে সেই আয় অর্জনে incurred ব্যয়কে একই কালে স্বীকৃতি দিতে হয়, যাতে প্রকৃত লাভ-ক্ষতি জানা যায়।",
        "board:ঢাকা বোর্ড ২০১৭ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        2,
        "কু-ঋণ (অনাদায়ী পাওনা) সঞ্চিতি কোন নীতির ভিত্তিতে রাখা হয়?",
        [
          "মিলকরণ নীতি",
          "পূর্ণ প্রকাশ নীতি",
          "রক্ষণশীলতা নীতি",
          "বস্তুনিষ্ঠতা নীতি",
        ],
        2,
        "সব দেনাদার টাকা পরিশোধ নাও করতে পারে — এই সম্ভাব্য ক্ষতির কথা আগেই ভেবে সঞ্চিতি রাখা হয়। ‘সম্ভাব্য সব ক্ষতির হিসাব রাখো, কিন্তু সম্ভাব্য লাভের হিসাব রেখো না’ — এই সতর্কতাই রক্ষণশীলতা নীতি।",
        "তত্ত্ব: রক্ষণশীলতা (Conservatism) নীতি অনুযায়ী প্রত্যাশিত ক্ষতি আগাম স্বীকৃতি দেওয়া হয়, কিন্তু প্রত্যাশিত লাভ আদায় না হওয়া পর্যন্ত স্বীকৃতি দেওয়া হয় না। অনাদায়ী পাওনা সঞ্চিতি এরই প্রয়োগ।",
        "board:সম্মিলিত বোর্ড ২০২৬ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        2,
        "বিক্রয় ফেরত লিপিবদ্ধ করার জন্য কোন দলিল ব্যবহৃত হয়?",
        ["ডেবিট ভাউচার", "ডেবিট নোট", "ক্রেডিট ভাউচার", "ক্রেডিট নোট"],
        3,
        "ক্রেতা পণ্য ফেরত পাঠালে বিক্রেতা ক্রেতাকে ক্রেডিট নোট পাঠায় — যার মানে ক্রেতার হিসাব ওই পরিমাণ ক্রেডিট (কমানো) হলো। ডেবিট নোট পাঠায় ক্রেতা, যখন সে পণ্য ফেরত দেয় বা কম পণ্য পায়।",
        "তত্ত্ব: বিক্রেতা → ক্রেতা: ক্রেডিট নোট (বিক্রয় ফেরতের দলিল)। ক্রেতা → বিক্রেতা: ডেবিট নোট (ক্রয় ফেরতের দলিল)। দলিল দেখেই বিশেষ জাবেদায় দাখিলা হয়।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        3,
        1,
        "কোন ধরনের ভুল থাকা সত্ত্বেও রেওয়ামিল মিলে যাবে?",
        ["করণিক ভুল", "নীতিগত ভুল", "যোগের ভুল", "উদ্বৃত্ত নিরূপণে ভুল"],
        1,
        "তুমি যদি যোগের ভুল বা উদ্বৃত্ত নিরূপণের ভুল বেছে নাও, মনে রেখো এগুলো করণিক ভুল—এতে ডেবিট বা ক্রেডিটের এক পাশ কম-বেশি হয়, তাই রেওয়ামিল মেলে না। নীতিগত ভুলে ভুল খাতে লেখা হলেও ডেবিট-ক্রেডিট সমান থাকে, তাই রেওয়ামিল মিলে যায়।",
        "তত্ত্ব: নীতিগত ভুলে ডেবিট ও ক্রেডিট উভয় দিকে সমপরিমাণ টাকা লেখা হয় বলে রেওয়ামিলের যোগফল মিলে যায়, কিন্তু ভুলটি ধরা পড়ে না।",
        "board:রাজশাহী বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        3,
        1,
        "রেওয়ামিলে ধরা পড়ে না— i. বাদ পড়ার ভুল ii. পরিপূরক ভুল iii. নীতিগত ভুল; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "তুমি যদি শুধু এক বা দুটি ভুল বেছে নাও, ভুল করবে—বাদ পড়ার ভুলে লেনদেনই লেখা হয় না, পরিপূরক ভুলে দুই পাশে সমান ভুল হয়, আর নীতিগত ভুলে ভুল খাতে সমান টাকা লেখা হয়; তাই তিনটি ভুলই রেওয়ামিলে ধরা পড়ে না।",
        "তত্ত্ব: যে ভুলে ডেবিট ও ক্রেডিটের যোগফলে কোনো পার্থক্য হয় না, সেই ভুল রেওয়ামিলে ধরা পড়ে না—বাদ পড়া, পরিপূরক ও নীতিগত ভুল এর উদাহরণ।",
        "board:বরিশাল বোর্ড ২০২৫ — হুবহু",
      ),
      MQ(
        3,
        2,
        "অনিশ্চিত হিসাব হলো একটি—",
        ["অস্থায়ী হিসাব", "চলতি হিসাব", "স্থায়ী হিসাব", "সঞ্চয়ী হিসাব"],
        0,
        "তুমি যদি স্থায়ী হিসাব বেছে নাও, মনে রেখো অনিশ্চিত হিসাব কোনো স্থায়ী সম্পদ বা দায় নয়—রেওয়ামিলের গরমিল সাময়িকভাবে মেলাতে এটি খোলা হয় এবং ভুল ধরা পড়লে বন্ধ করে দেওয়া হয়।",
        "তত্ত্ব: অনিশ্চিত হিসাব একটি অস্থায়ী ও সাময়িক হিসাব; রেওয়ামিলের ডেবিট ও ক্রেডিট কলামের পার্থক্যের সমান অঙ্কে এটি খোলা হয়।",
        "board:দিনাজপুর বোর্ড ২০২৪ — হুবহু",
      ),
      MQ(
        4,
        0,
        "হিসাববিজ্ঞানের কোন ধারণার উপর ভিত্তি করে আর্থিক অবস্থার বিবরণী প্রস্তুত করা হয়?",
        [
          "আর্থিক মূল্যের একক ধারণা",
          "ব্যবসায় সত্তা ধারণা",
          "চলমান প্রতিষ্ঠান ধারণা",
          "হিসাবকাল ধারণা",
        ],
        2,
        "তুমি যদি ব্যবসায় সত্তা বা হিসাবকাল ধারণা বেছে নাও, মনে রেখো সেগুলো যথাক্রমে মালিক ও ব্যবসায়কে আলাদা করা এবং হিসাবকাল ভাগ করার সঙ্গে জড়িত; আর্থিক অবস্থার বিবরণী তৈরি হয় এই ধারণায় যে প্রতিষ্ঠানটি ভবিষ্যতেও চলতে থাকবে।",
        "তত্ত্ব: চলমান প্রতিষ্ঠান ধারণা অনুযায়ী ধরে নেওয়া হয় প্রতিষ্ঠান অনির্দিষ্টকাল ধরে চলবে, তাই সম্পদ ও দায় চলমান মূল্যে আর্থিক অবস্থার বিবরণীতে দেখানো হয়।",
        "board:দিনাজপুর বোর্ড ২০২৪ — হুবহু",
      ),
      MQ(
        4,
        0,
        "নামিক হিসাবগুলোকে হিসাবকাল শেষে বন্ধ করে দেওয়া হয় কোন ধারণা অনুসারে?",
        [
          "হিসাবকাল ধারণা",
          "মিলকরণ নীতি",
          "আদায়করণ নীতি",
          "বস্তুনিষ্ঠতা ধারণা",
        ],
        0,
        "তুমি যদি মিলকরণ নীতি বেছে নাও, মনে রেখো মিলকরণ নীতি আয় ও ব্যয় মেলানোর কথা বলে, আর নামিক হিসাব বন্ধ করার কথা বলে হিসাবকাল ধারণা—প্রতিটি হিসাবকালের আয়-ব্যয় আলাদা রাখতেই নামিক হিসাব বন্ধ করা হয়।",
        "তত্ত্ব: হিসাবকাল ধারণা অনুযায়ী ব্যবসায়ের জীবনকে নির্দিষ্ট হিসাবকালে ভাগ করা হয় এবং প্রতিটি হিসাবকাল শেষে আয় ও ব্যয়ের নামিক হিসাব বন্ধ করা হয়।",
        "model:NCTB Books — HSC হিসাববিজ্ঞান ১ম পত্র অধ্যায় ৫ গাইড",
      ),
      MQ(
        5,
        0,
        "প্রাপ্য হিসাবের যে অর্থ আদায় হওয়ার সম্ভাবনা নেই, তাকে কী বলে?",
        [
          "অনাদায়ী পাওনা",
          "অনাদায়ী পাওনা সঞ্চিতি",
          "বাট্টা সঞ্চিতি",
          "বিক্রয় বাট্টা",
        ],
        0,
        "তুমি যদি অনাদায়ী পাওনা সঞ্চিতি বেছে নাও, মনে রেখো সঞ্চিতি হলো ভবিষ্যতের সম্ভাব্য ক্ষতির জন্য আগাম রাখা তহবিল; আর যে পাওনা সত্যিই আদায় হবে না বলে নিশ্চিত, সেটাই অনাদায়ী পাওনা।",
        "তত্ত্ব: ধারে বিক্রয়ের ফলে সৃষ্ট প্রাপ্য হিসাবের যে অংশ আদায়যোগ্য নয়, তাকে অনাদায়ী পাওনা বা কুঋণ বলে এবং এটি ব্যয় হিসেবে দেখানো হয়।",
        "model:SATT Academy — অনাদায়ী পাওনা ও সঞ্চিতির ধারণা প্রশ্নব্যাংক",
      ),
      MQ(
        5,
        1,
        "হিসাব বছরের শুরুতে অনাদায়ী পাওনা সঞ্চিতি ৮,০০০ টাকা এবং প্রাপ্য হিসাব ২৫,০০০ টাকা। অনাদায়ী পাওনা সঞ্চিতি ৫,০০০ টাকায় কমাতে হবে। নতুন অনাদায়ী পাওনা সঞ্চিতি কত টাকা হবে?",
        ["৫,০০০ টাকা", "৮,০০০ টাকা", "১২,০০০ টাকা", "১৩,০০০ টাকা"],
        0,
        "তুমি যদি ৮,০০০ টাকা বেছে নাও, সেটি পুরনো সঞ্চিতি; আর ১২,০০০ বা ১৩,০০০ টাকা পেতে গেলে পুরনো ও নতুন অঙ্ক যোগ করতে হয়, যা এখানে করতে নেই—সঞ্চিতিকে নামিয়ে ৫,০০০ টাকায় আনতে হবে, অতিরিক্ত ৩,০০০ টাকা আয় হিসেবে ফেরত যাবে।",
        "তত্ত্ব: নতুন অনাদায়ী পাওনা সঞ্চিতি হলো বছর শেষে রাখতে হবে এমন সঞ্চিতির পরিমাণ; পুরনো সঞ্চিতির চেয়ে কম হলে পার্থক্যটুকু আয়ে ফেরত দেখানো হয়।",
        "board:এইচএসসি সাপ্লিমেন্টারি ২০২৬ — হুবহু",
      ),
      MQ(
        6,
        0,
        "বহুল ব্যবহৃত কার্যপত্র তৈরি করতে কয়টি কলামের প্রয়োজন?",
        ["১২টি", "১০টি", "৮টি", "৬টি"],
        1,
        "তুমি যদি ১২টি বা ৮টি বেছে নাও, মনে রেখো দশ ঘরা কার্যপত্রেই রেওয়ামিল, সমন্বয়, সমন্বিত রেওয়ামিল, আয় বিবরণী ও আর্থিক অবস্থার বিবরণীর জন্য ৫ জোড়া অর্থাৎ মোট ১০টি টাকার কলাম থাকে।",
        "তত্ত্ব: বহুল ব্যবহৃত দশ ঘরা কার্যপত্রে ৫ জোড়া ডেবিট-ক্রেডিট কলাম থাকে—রেওয়ামিল, সমন্বয়, সমন্বিত রেওয়ামিল, আয় বিবরণী ও আর্থিক অবস্থার বিবরণী।",
        "board:ঢাকা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        6,
        1,
        "বকেয়া বেতনের জন্য সমন্বয় জাবেদা হবে—",
        [
          "বেতন খরচ ডেবিট এবং নগদান ক্রেডিট",
          "প্রদেয় বেতন ডেবিট এবং বেতন খরচ ক্রেডিট",
          "প্রদেয় বেতন ডেবিট এবং নগদান ক্রেডিট",
          "বেতন খরচ ডেবিট এবং প্রদেয় বেতন ক্রেডিট",
        ],
        3,
        "তুমি যদি নগদান ক্রেডিট বেছে নাও, মনে রেখো বকেয়া বেতনে এখনো নগদ দেওয়া হয়নি, তাই নগদান আসবে না; বরং বেতন খরচ বাড়বে বলে বেতন খরচ ডেবিট হবে এবং বকেয়া বেতন দায় হিসেবে ক্রেডিট হবে।",
        "তত্ত্ব: বকেয়া খরচের সমন্বয় দাখিলায় সংশ্লিষ্ট খরচ হিসাব ডেবিট ও বকেয়া খরচ হিসাব ক্রেডিট করা হয়, কারণ খরচ হয়েছে কিন্তু নগদ পরিশোধ হয়নি।",
        "board:কুমিল্লা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        0,
        0,
        "মৌলিক হিসাব সমীকরণ হিসাববিজ্ঞানের কোন ধারণার উপর প্রতিষ্ঠিত?",
        ["হিসাবকাল ধারণা", "সত্তা ধারণা", "মিলকরণ ধারণা", "চলমান ধারণা"],
        1,
        "হিসাবকাল বা মিলকরণ ধারণা দিয়ে সমীকরণের ভিত্তি বোঝা যায় না। হিসাব সমীকরণে কারবারকে মালিকের কাছ থেকে সম্পূর্ণ আলাদা একটি সত্তা ধরা হয় — কারবারের সম্পদ, দায় ও মালিকের দাবি আলাদাভাবে দেখানো হয় বলেই A = L + OE সমীকরণটি দাঁড়ায়।",
        "তত্ত্ব: ব্যবসায়িক সত্তা (Business Entity) ধারণা অনুযায়ী কারবার ও মালিক দুটি পৃথক সত্তা। এই ধারণার ওপর ভিত্তি করেই মৌলিক হিসাব সমীকরণ প্রতিষ্ঠিত।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        1,
        1,
        "হিসাবচক্রের কোন ধাপগুলোর কাজ সারা বছর চলমান থাকে?",
        [
          "লেনদেন শনাক্তকরণ, সাধারণ জাবেদা ও খতিয়ান",
          "সাধারণ জাবেদা, সমন্বয় জাবেদা ও খতিয়ান",
          "সাধারণ জাবেদা, খতিয়ান ও রেওয়ামিল",
          "লেনদেন শনাক্তকরণ, সমন্বয় জাবেদা ও খতিয়ান",
        ],
        0,
        "সমন্বয় জাবেদা ও রেওয়ামিল হিসাবকালের শেষে তৈরি হয়, সারা বছর ধরে নয়। সারা বছর চলমান ধাপ হলো লেনদেন শনাক্তকরণ, সেগুলো সাধারণ জাবেদায় লেখা এবং খতিয়ানে স্থানান্তর করা — লেনদেন ঘটলেই এই তিনটি কাজ চলতে থাকে।",
        "তত্ত্ব: হিসাবচক্রের চলমান ধাপ — লেনদেন শনাক্তকরণ → জাবেদা → খতিয়ান। সমন্বয়, রেওয়ামিল ও আর্থিক বিবরণী শুধু হিসাবকাল শেষে হয়।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        2,
        1,
        "উদ্দীপকটি পড়ো: ব্যাংক চার্জ ৫৪০ টাকা নগদান বইতে ভুলক্রমে ৪৫০ টাকা ক্রেডিট করা হয়েছে। উভয় বইয়ের উদ্বৃত্তের মধ্যে গরমিলের পরিমাণ কত?",
        ["৯৯০ টাকা", "৫৪০ টাকা", "৪৫০ টাকা", "৯০ টাকা"],
        0,
        "শুধু ৫৪০ বা শুধু ৪৫০ ধরলে ভুল হবে, আবার বিয়োগ করে ৯০ ধরলেও হবে না। ব্যাংক চার্জ নগদান বইতে ডেবিট হওয়ার কথা ছিল, কিন্তু ক্রেডিট করা হয়েছে — ফলে জের একদিকে ৫৪০ টাকা কমেনি, অন্যদিকে ৪৫০ টাকা বেড়ে গেছে। মোট গরমিল = ৫৪০ + ৪৫০ = ৯৯০ টাকা।",
        "তত্ত্ব: কোনো অঙ্ক ভুল পাশে লেখা হলে গরমিল হয় অঙ্কটির দ্বিগুণ প্রভাবের যোগফল — এখানে সঠিক ডেবিট ৫৪০ ও ভুল ক্রেডিট ৪৫০ মিলে গরমিল ৯৯০ টাকা।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        2,
        2,
        "নিচের কোনটি NSF চেকের প্রভাবে ঘটে?",
        [
          "জমাকৃত চেক প্রত্যাখ্যান",
          "ইস্যুকৃত চেক উপস্থাপন",
          "জমাকৃত চেক আদায়",
          "ইস্যুকৃত চেক পরিশোধ",
        ],
        0,
        "NSF মানে Not Sufficient Funds — আদেষ্টার হিসাবে পর্যাপ্ত টাকা না থাকায় ব্যাংক জমা দেওয়া চেকটি পরিশোধ না করে ফেরত দেয়, অর্থাৎ জমাকৃত চেক প্রত্যাখ্যাত হয়। ইস্যুকৃত চেকের উপস্থাপন বা পরিশোধের সাথে এর সম্পর্ক নেই।",
        "তত্ত্ব: NSF চেক প্রত্যাখ্যাত হলে নগদান বইয়ের ব্যাংক জের কমিয়ে সমন্বয় করতে হয় — প্রাপ্য হিসাব ডেবিট ও ব্যাংক হিসাব ক্রেডিট করে দাখিলা দেওয়া হয়।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        3,
        0,
        "রেওয়ামিল যোগসূত্র তৈরি করে—",
        [
          "খতিয়ান ও নগদান বইয়ের মধ্যে",
          "জাবেদা ও খতিয়ানের মধ্যে",
          "নগদান বই ও আর্থিক অবস্থার বিবরণীর মধ্যে",
          "খতিয়ান ও আর্থিক অবস্থার বিবরণীর মধ্যে",
        ],
        3,
        "জাবেদা থেকে খতিয়ানে স্থানান্তরের যোগসূত্র জাবেদা নিজেই। রেওয়ামিল খতিয়ানের সব হিসাবের জের নিয়ে তৈরি হয় এবং সেই জের দিয়েই আর্থিক বিবরণী প্রস্তুত করা হয় — তাই রেওয়ামিল খতিয়ান ও আর্থিক অবস্থার বিবরণীর মধ্যে যোগসূত্রের কাজ করে।",
        "তত্ত্ব: হিসাব প্রক্রিয়ার ধারা — জাবেদা → খতিয়ান → রেওয়ামিল → আর্থিক বিবরণী। রেওয়ামিল হলো খতিয়ান ও আর্থিক বিবরণীর সংযোগ সেতু।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        5,
        1,
        "উদ্দীপকটি পড়ো: ২০২৫ সালের ১ জানুয়ারি রহমত ব্রাদার্স-এর অনাদায়ী পাওনা সঞ্চিতির পরিমাণ ৭০০ টাকা। প্রাপ্য হিসাবের জের ৩৫,০০০ টাকা এবং অলিখিত অনাদায়ী পাওনা ৩,০০০ টাকা। প্রাপ্য হিসাবের ওপর ৮% হারে অনাদায়ী পাওনা সঞ্চিতি ধার্য করা হলে আয় বিবরণীতে অনাদায়ী পাওনা খরচের পরিমাণ কত?",
        ["৫,৮০০ টাকা", "৫,৫৬০ টাকা", "৪,৮৬০ টাকা", "৩,০০০ টাকা"],
        2,
        "শুধু অলিখিত অনাদায়ী পাওনা ৩,০০০ টাকাই খরচ নয়। প্রথমে প্রাপ্য হিসাব থেকে অলিখিত অনাদায়ী বাদ দিতে হবে: ৩৫,০০০ − ৩,০০০ = ৩২,০০০ টাকা; এর ৮% = নতুন সঞ্চিতি ২,৫৬০ টাকা। খরচ = অলিখিত অনাদায়ী ৩,০০০ + নতুন সঞ্চিতি ২,৫৬০ − পুরনো সঞ্চিতি ৭০০ = ৪,৮৬০ টাকা।",
        "তত্ত্ব: অনাদায়ী পাওনা খরচ = চলতি বছরের অনাদায়ী পাওনা + সমাপনী সঞ্চিতি − প্রারম্ভিক সঞ্চিতি। সঞ্চিতি সবসময় অলিখিত অনাদায়ী বাদ দেওয়ার পরের প্রাপ্য হিসাবের ওপর ধার্য হয়।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        5,
        0,
        "উদ্দীপকটি পড়ো: রহমত ব্রাদার্স-এর প্রাপ্য হিসাবের জের ৩৫,০০০ টাকা, অলিখিত অনাদায়ী পাওনা ৩,০০০ টাকা এবং প্রাপ্য হিসাবের ওপর ৮% হারে অনাদায়ী পাওনা সঞ্চিতি ধার্য করা হয়েছে। বছর শেষে আর্থিক অবস্থার বিবরণীতে প্রাপ্য হিসাবের নিট পরিমাণ কত দেখাতে হবে?",
        ["৩৫,০০০ টাকা", "৩২,০০০ টাকা", "২৯,৪৪০ টাকা", "২৮,৭৪০ টাকা"],
        2,
        "শুধু অলিখিত অনাদায়ী বাদ দিয়ে ৩২,০০০ টাকা দেখালেই হবে না — সঞ্চিতিও বাদ দিতে হবে। নিট প্রাপ্য = ৩৫,০০০ − ৩,০০০ − (৩২,০০০ × ৮% = ২,৫৬০) = ২৯,৪৪০ টাকা।",
        "তত্ত্ব: আর্থিক অবস্থার বিবরণীতে প্রাপ্য হিসাব দেখানো হয় নিট আদায়যোগ্য মূল্যে — মোট প্রাপ্য থেকে অনাদায়ী পাওনা ও অনাদায়ী পাওনা সঞ্চিতি বাদ দিয়ে।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        6,
        0,
        "কার্যপত্রে নিট মুনাফা কোথায় দেখানো হয়?",
        [
          "আয় বিবরণী ক্রেডিট, আর্থিক অবস্থার বিবরণী ডেবিট",
          "আয় বিবরণী ক্রেডিট, আর্থিক অবস্থার বিবরণী ক্রেডিট",
          "আয় বিবরণী ডেবিট, আর্থিক অবস্থার বিবরণী ক্রেডিট",
          "আয় বিবরণী ডেবিট, আর্থিক অবস্থার বিবরণী ডেবিট",
        ],
        2,
        "নিট মুনাফা হলে আয় বিবরণীর ক্রেডিট পাশ (আয়) ডেবিট পাশের (ব্যয়) চেয়ে বড় হয় — ভারসাম্য আনতে নিট মুনাফা আয় বিবরণীর ডেবিট দিকে বসে। আর মুনাফায় মূলধন বাড়ে বলে আর্থিক অবস্থার বিবরণীতে তা ক্রেডিট দিকে যায়। দুটোই একই পাশে বসে না।",
        "তত্ত্ব: কার্যপত্রে নিট মুনাফা — আয় বিবরণী কলামে ডেবিট, আর্থিক অবস্থার বিবরণী কলামে ক্রেডিট। নিট ক্ষতি হলে ঠিক উল্টোটা হয়।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        7,
        0,
        "‘পুঞ্জীভূত অবচয়’ কোন ধরনের হিসাব?",
        [
          "বিপরীত সম্পত্তি হিসাব",
          "দায় হিসাব",
          "বিপরীত দায় হিসাব",
          "মালিকানা স্বত্ব হিসাব",
        ],
        0,
        "পুঞ্জীভূত অবচয় কোনো পাওনাদারের দাবি নয়, তাই দায় নয়। এটি সংশ্লিষ্ট স্থায়ী সম্পদের মূল্য থেকে বাদ যায় বলে সম্পদের বিপরীত হিসাব — এর ক্রেডিট জের সম্পদের বইমূল্য কমিয়ে দেখায়।",
        "তত্ত্ব: পুঞ্জীভূত অবচয় একটি বিপরীত সম্পদ (Contra Asset) হিসাব। আর্থিক অবস্থার বিবরণীতে সম্পদের ক্রয়মূল্য থেকে এটি বাদ দিয়ে নিট বইমূল্য দেখানো হয়।",
        "board:যশোর বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        5,
        2,
        "ধারে পণ্য বিক্রয়ের বিপরীতে ক্রেতার লিখিত স্বীকৃতিপত্রকে কী বলে?",
        ["প্রদেয় বিল", "প্রাপ্য বিল", "প্রাপ্য হিসাব", "অনাদায়ী পাওনা"],
        1,
        "প্রদেয় বিল বিক্রেতার দায়, আর প্রাপ্য হিসাব মৌখিক পাওনা—লিখিত স্বীকৃতিপত্র হলো প্রাপ্য বিল।",
        "তত্ত্ব: প্রাপ্য বিল হলো ক্রেতা কর্তৃক স্বাক্ষরিত লিখিত দলিল, যাতে নির্দিষ্ট তারিখে নির্দিষ্ট অর্থ পরিশোধের প্রতিশ্রুতি থাকে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        6,
        2,
        "বর্ধিত কার্যপত্রে রেওয়ামিলের পর অতিরিক্ত কোন কলামগুলো থাকে?",
        [
          "শুধু নগদান কলাম",
          "আয় বিবরণী ও উদ্বৃত্তপত্রের কলাম",
          "শুধু ক্রয় কলাম",
          "শুধু বিক্রয় কলাম",
        ],
        1,
        "বর্ধিত কার্যপত্র শুধু রেওয়ামিল নয়, এতে সমন্বয়সহ আয় বিবরণী ও উদ্বৃত্তপত্রের কলামও থাকে।",
        "তত্ত্ব: বর্ধিত কার্যপত্রে রেওয়ামিল, সমন্বয়, সমন্বিত রেওয়ামিল, আয় বিবরণী ও উদ্বৃত্তপত্রের কলাম থাকে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        8,
        2,
        "মালিকানা স্বত্বের পরিবর্তন বিবরণীতে প্রধানত কী দেখানো হয়?",
        [
          "শুধু নগদ প্রাপ্তি",
          "প্রারম্ভিক ও সমাপনী মূলধনের পরিবর্তন",
          "শুধু ধারে বিক্রয়",
          "শুধু সম্পদ ক্রয়",
        ],
        1,
        "এই বিবরণী নগদ প্রবাহ বা শুধু বিক্রয়ের বিবরণী নয়, এটি মূলধনের পরিবর্তনের বিবরণী।",
        "তত্ত্ব: মালিকানা স্বত্বের পরিবর্তন বিবরণীতে প্রারম্ভিক মূলধন, অতিরিক্ত মূলধন, নিট লাভ, উত্তোলন ও সমাপনী মূলধন দেখানো হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        0,
        "কোন পদ্ধতিতে সব লেনদেনের দুটি দিক লেখা হয় না?",
        ["দুতরফা দাখিলা", "একতরফা দাখিলা", "নগদান পদ্ধতি", "বকেয়া পদ্ধতি"],
        1,
        "দুতরফা পদ্ধতিতে প্রতিটি লেনদেনের ডেবিট ও ক্রেডিট দুটোই লেখা হয়, একতরফায় তা হয় না।",
        "তত্ত্ব: একতরফা দাখিলা পদ্ধতি হলো অসম্পূর্ণ হিসাবরক্ষণ পদ্ধতি, যেখানে কিছু লেনদেনের একটিমাত্র দিক লেখা হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        2,
        "একতরফা দাখিলা পদ্ধতির হিসাবকে দুতরফা দাখিলায় রূপান্তর করতে প্রথমে কী করতে হয়?",
        [
          "শুধু নগদ বই তৈরি করা",
          "প্রারম্ভিক সম্পদ ও দায় নির্ণয় করে প্রারম্ভিক উদ্বৃত্তপত্র তৈরি করা",
          "শুধু বিক্রয় হিসাব করা",
          "সব হিসাব বন্ধ করে দেওয়া",
        ],
        1,
        "শুধু নগদ বই বা বিক্রয় হিসাব করলেই রূপান্তর হয় না, সম্পদ-দায় নির্ণয় ছাড়া প্রারম্ভিক মূলধন পাওয়া যায় না।",
        "তত্ত্ব: রূপান্তরে প্রথমে প্রারম্ভিক ও সমাপনী সম্পদ-দায় নির্ণয় করে প্রারম্ভিক মূলধন বের করতে হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
    ],
  },
  {
    id: "acc2",
    title: "হিসাববিজ্ঞান ২য় পত্র",
    color: "#0d4f4a",
    total: 69,
    chapters: [
      MCH(
        "অধ্যায় ১: অব্যবসায়ী প্রতিষ্ঠানের হিসাব",
        "ক্লাব, সমিতি ও শিক্ষাপ্রতিষ্ঠানের মতো মুনাফাহীন প্রতিষ্ঠানের প্রাপ্তি-প্রদান ও আয়-ব্যয় হিসাব।",
        [
          "প্রাপ্তি ও প্রদান হিসাব",
          "আয়-ব্যয় হিসাব",
          "অব্যবসায়ী প্রতিষ্ঠানের আর্থিক অবস্থার বিবরণী",
        ],
      ),
      MCH(
        "অধ্যায় ২: অংশীদারি কারবারের হিসাব",
        "মুনাফা বণ্টন, মূলধনের সুদ, বেতন ও উত্তোলনের হিসাব — অংশীদারি অধ্যায়ের প্রাণ। চুক্তিপত্রে যা আছে আর যা নেই, দুই অবস্থাতেই নিয়ম আলাদা।",
        [
          "চুক্তি না থাকলে মুনাফা বণ্টন",
          "উত্তোলনের ওপর সুদ",
          "মুনাফা বণ্টন হিসাব",
        ],
      ),
      MCH(
        "অধ্যায় ৩: নগদ প্রবাহ বিবরণী",
        "পরিচালন, বিনিয়োগ ও অর্থায়ন — তিন কার্যক্রম থেকে নগদ আসা-যাওয়ার বিবরণী।",
        [
          "নগদ প্রবাহের ধারণা",
          "পরিচালন কার্যক্রম থেকে নগদ প্রবাহ",
          "বিনিয়োগ ও অর্থায়ন কার্যক্রম",
        ],
      ),
      MCH(
        "অধ্যায় ৪: যৌথ মূলধনি কোম্পানির মূলধন",
        "শেয়ার ইস্যু, অধিহার ও বাট্টা, শেয়ার বাজেয়াপ্ত ও পুনঃইস্যুর হিসাব।",
        [
          "শেয়ার অধিহার",
          "শেয়ার বাট্টা ও শেয়ার অবহার",
          "শেয়ার বাজেয়াপ্ত ও পুনঃইস্যু",
        ],
      ),
      MCH(
        "অধ্যায় ৫: যৌথ মূলধনি কোম্পানির আর্থিক বিবরণী",
        "কোম্পানি আইন অনুযায়ী আয় বিবরণী ও আর্থিক অবস্থার বিবরণী — দ্বাদশ শ্রেণির সবচেয়ে বেশি নম্বরের অংশ।",
        ["আয় বিবরণী", "চলতি দায় ও আর্থিক অবস্থার বিবরণী", "লভ্যাংশ"],
      ),
      MCH(
        "অধ্যায় ৬: আর্থিক বিবরণী বিশ্লেষণ",
        "আর্থিক বিবরণীর সংখ্যা থেকে প্রতিষ্ঠানের তারল্য, স্বচ্ছলতা ও মুনাফা অর্জনের ক্ষমতা বিচার করা।",
        [
          "চলতি অনুপাত",
          "তারল্য ও স্বচ্ছলতা অনুপাত",
          "মুনাফা অর্জন ক্ষমতার অনুপাত",
        ],
      ),
      MCH(
        "অধ্যায় ৭: উৎপাদন ব্যয় হিসাব",
        "পণ্যের উৎপাদন ব্যয় বের করার বিবরণী — মুখ্য ব্যয় থেকে মোট ব্যয় পর্যন্ত ধাপে ধাপে।",
        [
          "উৎপাদন ব্যয় বিবরণী",
          "মুখ্য ব্যয় (Prime Cost)",
          "কারখানা ব্যয় ও মোট ব্যয়",
        ],
      ),
      MCH(
        "অধ্যায় ৮: মজুদ পণ্যের হিসাবরক্ষণ পদ্ধতি",
        "FIFO, LIFO ও ভারিত গড় পদ্ধতিতে মজুদ পণ্যের মূল্যায়ন ও হিসাবরক্ষণ।",
        ["FIFO পদ্ধতি", "LIFO ও ভারিত গড় পদ্ধতি", "মজুদ মূল্যায়ন"],
      ),
      MCH(
        "অধ্যায় ৯: ব্যয় ও ব্যয়ের শ্রেণিবিভাগ",
        "স্থায়ী ও পরিবর্তনশীল ব্যয়ের শ্রেণিবিভাগ, ব্রেক-ইভেন বিশ্লেষণ ও অবদান।",
        [
          "স্থায়ী ও পরিবর্তনশীল ব্যয়",
          "ব্রেক-ইভেন বিন্দু",
          "অবদান ও নিরাপত্তা মার্জিন",
        ],
      ),
      MCH(
        "অধ্যায় ১০: বেতন ও মজুরি হিসাব",
        "শ্রমিকের মজুরি, ওভারটাইম ও বোনাসের হিসাব এবং মজুরি বিবরণী তৈরি।",
        ["মজুরি ও বেতনের ধারণা", "ওভারটাইম ও বোনাস", "মজুরি বিবরণী"],
      ),
    ],
    questions: [
      MQ(
        1,
        0,
        "অংশীদারি চুক্তিপত্র না থাকলে মুনাফা বণ্টন হবে —",
        [
          "মূলধনের অনুপাতে",
          "সমান হারে",
          "জ্যেষ্ঠ অংশীদার বেশি পাবেন",
          "বেতন অনুযায়ী",
        ],
        1,
        "চুক্তি থাকলে মুনাফা চুক্তির অনুপাতে বণ্টন হয়, কিন্তু চুক্তিই না থাকলে মূলধনের অনুপাত প্রযোজ্য নয় — আইন অনুযায়ী সব অংশীদার সমান ভাগ পাবেন।",
        "তত্ত্ব: অংশীদারি আইন ১৯৩২ অনুযায়ী চুক্তির অনুপস্থিতিতে: মুনাফা সমান হারে, মূলধনের ওপর সুদ নেই, বেতন নেই, উত্তোলনে সুদ নেই, ঋণে ৬% সুদ।",
      ),
      MQ(
        1,
        1,
        "অংশীদারের উত্তোলনের ওপর সুদ ধার্য করা হয় কেন?",
        [
          "উত্তোলন বাড়াতে",
          "বছরের মাঝখানে টাকা তোলার জন্য মূলধনের ব্যবহারের মূল্য হিসেবে",
          "ব্যাংকের নিয়ম অনুযায়ী",
          "লাভ কমাতে",
        ],
        1,
        "উত্তোলনে সুদ কোনো শাস্তি নয় — অংশীদার বছরের মাঝে টাকা তুলে নিলে কারবার সেই টাকা ব্যবহার করতে পারে না, সেই সুযোগ-ব্যয়ের ক্ষতিপূরণই এই সুদ, যা কারবারের আয়।",
        "তত্ত্ব: উত্তোলনের সুদ কারবারের আয়, অংশীদারের ব্যয়। গড় সময় পদ্ধতিতে নিয়মিত উত্তোলনে সাধারণত ৬ মাসের সুদ ধরা হয়।",
      ),
      MQ(
        1,
        2,
        "মুনাফা বণ্টন হিসাবে কোনটি দেখানো হয় না?",
        [
          "মূলধনের সুদ",
          "অংশীদারের বেতন",
          "কারবারের বিক্রয়",
          "অংশীদারের কমিশন",
        ],
        2,
        "বিক্রয় হলো আয় বিবরণীর (লাভ-ক্ষতি হিসাবের) বিষয়। মুনাফা বণ্টন হিসাবে শুধু নিট মুনাফা কীভাবে অংশীদারদের মধ্যে ভাগ হলো — সুদ, বেতন, কমিশন বাদ দিয়ে — তাই দেখানো হয়।",
        "তত্ত্ব: ধারাবাহিকতা মনে রাখুন — প্রথমে লাভ-ক্ষতি হিসাবে নিট মুনাফা, তারপর মুনাফা বণ্টন হিসাবে সেই মুনাফার বণ্টন।",
      ),
      MQ(
        3,
        0,
        "শেয়ার অধিহারে (Premium) ইস্যু করলে অতিরিক্ত অর্থ যায় কোন হিসাবে?",
        [
          "মূলধন হিসাবে",
          "শেয়ার অধিহার হিসাবে",
          "সাধারণ সঞ্চিতিতে",
          "লাভ-ক্ষতি হিসাবে",
        ],
        1,
        "অধিহার মূলধনের অংশ নয় — এটি আলাদা ‘শেয়ার অধিহার হিসাব’-এ জমা হয় এবং কোম্পানি আইনে নির্দিষ্ট কাজেই (যেমন বোনাস শেয়ার ইস্যু) ব্যবহার করা যায়।",
        "তত্ত্ব: শেয়ারের অভিহিত মূল্যই শেয়ার মূলধন। তার বেশি পাওয়া অর্থ অধিহার, কমে ইস্যু হলে তা বাট্টা (Discount)।",
      ),
      MQ(
        4,
        1,
        "আর্থিক অবস্থার বিবরণীতে চলতি দায় কোনটি?",
        ["দীর্ঘমেয়াদি ঋণ", "বকেয়া খরচ", "সাধারণ সঞ্চিতি", "শেয়ার মূলধন"],
        1,
        "বকেয়া খরচ এক বছরের মধ্যে পরিশোধ করতে হয়, তাই চলতি দায়। দীর্ঘমেয়াদি ঋণ অচলতি দায়, আর সঞ্চিতি ও শেয়ার মূলধন মালিকানা স্বত্বের অংশ।",
        "তত্ত্ব: এক বছরের মধ্যে পরিশোধযোগ্য দায় = চলতি দায়। যেমন: পাওনাদার, বকেয়া খরচ, প্রদেয় বিল, অগ্রিম প্রাপ্ত আয়।",
      ),
      MQ(
        4,
        2,
        "লভ্যাংশ ঘোষণা করা হয় কোনটি থেকে?",
        [
          "শেয়ার মূলধন থেকে",
          "বণ্টনযোগ্য মুনাফা থেকে",
          "শেয়ার অধিহার থেকে",
          "দীর্ঘমেয়াদি ঋণ থেকে",
        ],
        1,
        "লভ্যাংশ মূলধন ফেরত দেওয়া নয় — এটি কোম্পানির অর্জিত ও বণ্টনযোগ্য মুনাফা থেকে শেয়ারহোল্ডারদের দেওয়া অংশ। মূলধন থেকে লভ্যাংশ দেওয়া আইনত নিষেধ।",
        "তত্ত্ব: লভ্যাংশের উৎস = চলতি বছরের মুনাফা + আগের বছরের সঞ্চিত মুনাফা − সঞ্চিতিতে স্থানান্তর।",
      ),
      MQ(
        5,
        0,
        "চলতি অনুপাত নির্ণয়ের সূত্র কোনটি?",
        [
          "চলতি সম্পদ ÷ চলতি দায়",
          "চলতি দায় ÷ চলতি সম্পদ",
          "মোট সম্পদ ÷ মোট দায়",
          "নিট মুনাফা ÷ বিক্রয় × ১০০",
        ],
        0,
        "অনুপাত সবসময় ‘কী দিয়ে কী মাপছি’ তা মনে রাখলে ভুল হয় না — চলতি দায় মেটানোর ক্ষমতা মাপা হয় চলতি সম্পদকে চলতি দায় দিয়ে ভাগ করে।",
        "তত্ত্ব: আদর্শ চলতি অনুপাত ২:১। তারল্য (Quick) অনুপাতের আদর্শ মান ১:১, যেখানে মজুদ পণ্য বাদ দিয়ে হিসাব হয়।",
      ),
      MQ(
        6,
        1,
        "উৎপাদন ব্যয় বিবরণীতে ‘মুখ্য ব্যয়’ (Prime Cost) কোনটি?",
        [
          "প্রত্যক্ষ কাঁচামাল + প্রত্যক্ষ মজুরি + প্রত্যক্ষ খরচ",
          "কারখানার উপরিব্যয় + অফিস খরচ",
          "মোট ব্যয় − বিক্রয় খরচ",
          "শুধু কাঁচামালের ব্যয়",
        ],
        0,
        "মুখ্য ব্যয়ে শুধু প্রত্যক্ষ ব্যয়গুলো আসে — কারখানার উপরিব্যয় যোগ হলে তা হয় কারখানা ব্যয় (Works Cost), মুখ্য ব্যয় নয়।",
        "তত্ত্ব: ধাপগুলো — মুখ্য ব্যয় → + কারখানা উপরিব্যয় = কারখানা ব্যয় → + প্রশাসনিক উপরিব্যয় = উৎপাদন ব্যয় → + বিক্রয় উপরিব্যয় = মোট ব্যয়।",
      ),
      MQ(
        8,
        1,
        "ব্রেক-ইভেন বিন্দুতে প্রতিষ্ঠানের অবস্থা কী?",
        [
          "সর্বোচ্চ লাভ হয়",
          "লাভও নয়, লোকসানও নয়",
          "শুধু লোকসান হয়",
          "বিক্রয় শূন্য থাকে",
        ],
        1,
        "ব্রেক-ইভেন মানে সমচ্ছেদ বিন্দু — এই পরিমাণ বিক্রয়ে মোট আয় ও মোট ব্যয় সমান হয়। এর বেশি বিক্রয় মানেই লাভ, কম মানেই লোকসান।",
        "তত্ত্ব: ব্রেক-ইভেন একক = স্থায়ী ব্যয় ÷ (একক বিক্রয়মূল্য − একক পরিবর্তনশীল ব্যয়)। হর-এর অংশটিকে বলে অবদান (Contribution)।",
      ),
      MQ(
        1,
        2,
        "ক, খ ও গ কোনো ব্যবসায়ের তিনজন অংশীদার এবং তাদের মুনাফা বণ্টনের অনুপাত ৩:২:১। কারবারে ৩০,০০০ টাকা মুনাফা অর্জিত হলে ‘খ’ এর মুনাফার অংশ কত টাকা?",
        ["৩০,০০০ টাকা", "২০,০০০ টাকা", "১০,০০০ টাকা", "৫,০০০ টাকা"],
        2,
        "অনুপাতের যোগফল ৩+২+১ = ৬। ‘খ’ এর ভাগ মোটের ২/৬ অংশ। ৩০,০০০ × ২/৬ = ১০,০০০ টাকা।",
        "তত্ত্ব: মুনাফার অংশ = মোট মুনাফা × (নিজের অনুপাত ÷ অনুপাতের যোগফল)।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        3,
        0,
        "উদ্দীপকটি পড়ো: গামা কোম্পানির অনুমোদিত মূলধন প্রতিটি ১০ টাকা মূল্যের ১,০০,০০০ শেয়ারে বিভক্ত। প্রথম বছর কোম্পানি ১ টাকা অধিহারে ৬০,০০০ শেয়ার ইস্যু করে। ৮০,০০০ শেয়ারের আবেদন পাওয়া গেল। শেয়ার অধিহারের পরিমাণ কত টাকা?",
        ["২০,০০০ টাকা", "৪০,০০০ টাকা", "৬০,০০০ টাকা", "৮০,০০০ টাকা"],
        2,
        "অধিহার পাওয়া যায় ইস্যুকৃত শেয়ারের ওপর, আবেদনের সংখ্যার ওপর নয়। ৬০,০০০ শেয়ার × ১ টাকা = ৬০,০০০ টাকা। অতিরিক্ত আবেদনের টাকা পরে ফেরত বা সমন্বয় করা হয়।",
        "তত্ত্ব: শেয়ার অধিহার = ইস্যুকৃত (বণ্টিত) শেয়ার সংখ্যা × প্রতিটি শেয়ারে অধিহারের পরিমাণ।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        3,
        0,
        "উদ্দীপকটি পড়ো: গামা কোম্পানির অনুমোদিত মূলধন প্রতিটি ১০ টাকা মূল্যের ১,০০,০০০ শেয়ারে বিভক্ত। প্রথম বছর কোম্পানি ১ টাকা অধিহারে ৬০,০০০ শেয়ার ইস্যু করে। ৮০,০০০ শেয়ারের আবেদন পাওয়া গেল। শেয়ার আবেদনে কত টাকা পাওয়া গেল?",
        ["৬,০০,০০০ টাকা", "৬,৬০,০০০ টাকা", "৮,০০,০০০ টাকা", "৮,৮০,০০০ টাকা"],
        3,
        "আবেদনের সময় প্রতিটি শেয়ারের জন্য অভিহিত মূল্য + অধিহার = ১০ + ১ = ১১ টাকা করে জমা পড়ে। ৮০,০০০ আবেদন × ১১ টাকা = ৮,৮০,০০০ টাকা।",
        "তত্ত্ব: আবেদনে প্রাপ্ত অর্থ = আবেদনকৃত শেয়ার সংখ্যা × (অভিহিত মূল্য + অধিহার)। বণ্টনের পর অতিরিক্ত আবেদনের অর্থ ফেরত দেওয়া হয়।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        1,
        1,
        "অংশীদারগণ প্রতি মাসের শুরুতে নির্দিষ্ট পরিমাণ অর্থ উত্তোলন করলে উত্তোলনের ওপর কত মাসের সুদ ধরতে হবে?",
        ["৫.৫ মাসের", "৬ মাসের", "৬.৫ মাসের", "১২ মাসের"],
        2,
        "মাসের শুরুতে তুললে প্রথম উত্তোলনে ১২ মাস ও শেষ উত্তোলনে ১ মাস সুদ ধরা হয় — গড় (১২+১)/২ = ৬.৫ মাস। মাসের মাঝামাঝি হলে ৬ মাস, মাসের শেষে হলে ৫.৫ মাস হতো।",
        "তত্ত্ব: নিয়মিত উত্তোলনে গড় সময় — মাসের শুরুতে ৬.৫ মাস, মাঝামাঝি ৬ মাস, শেষে ৫.৫ মাস।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        1,
        0,
        "অংশীদারি চুক্তির অবর্তমানে একজন অংশীদার নিচের কোনটি প্রাপ্য হবেন?",
        ["মূলধনের সুদ", "ঋণের সুদ", "বেতন", "কমিশন"],
        1,
        "চুক্তি না থাকলে মূলধনের সুদ, বেতন ও কমিশন — কোনোটিই পাওয়া যায় না। তবে অংশীদার কারবারকে মূলধনের বাইরে ঋণ দিলে তার ওপর ৬% হারে সুদ প্রাপ্য হবেন — এটিই একমাত্র ব্যতিক্রম।",
        "তত্ত্ব: অংশীদারি আইন ১৯৩২ (চুক্তির অবর্তমানে): মুনাফা সমান হারে, মূলধনে সুদ নেই, বেতন নেই, উত্তোলনে সুদ নেই, কিন্তু ঋণে সুদ ৬%।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        1,
        0,
        "বিথি তার অংশীদারি কারবারে বছরের মাঝামাঝি সময়ে ১,০০,০০০ টাকা ঋণ প্রদান করে। তার সুদের পরিমাণ কত টাকা?",
        ["১,৫০০ টাকা", "২,৫০০ টাকা", "৩,০০০ টাকা", "৩,৫০০ টাকা"],
        2,
        "চুক্তিতে হার উল্লেখ না থাকলে ঋণের সুদ ৬%। বছরের মাঝামাঝি ঋণ দেওয়ায় সময় ৬ মাস। সুদ = ১,০০,০০০ × ৬% × ৬/১২ = ৩,০০০ টাকা। পুরো বছরের সুদ ধরা যাবে না।",
        "তত্ত্ব: অংশীদারের ঋণের সুদ মুনাফা বণ্টনের আগেই খরচ হিসেবে ধরা হয় এবং চুক্তি না থাকলে হার ৬%।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        3,
        1,
        "কোম্পানি আইন অনুসারে সর্বোচ্চ কত অবহারে (বাট্টায়) একটি কোম্পানি শেয়ার ইস্যু করতে পারে?",
        ["৫%", "৭%", "১০%", "১৫%"],
        2,
        "কোম্পানি আইনে শেয়ার অবহারের সর্বোচ্চ সীমা অভিহিত মূল্যের ১০% — এর বেশি ছাড়ে শেয়ার ইস্যু করা যায় না।",
        "তত্ত্ব: শেয়ার অবহার সর্বোচ্চ ১০% এবং নির্দিষ্ট শর্ত ও অনুমোদনসাপেক্ষে তা দেওয়া যায়।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        3,
        1,
        "১০০ টাকা মূল্যের শেয়ার ৯০ টাকায় ইস্যু করা হলে শেয়ার মূলধন হিসাবে কত টাকা করে হিসাবভুক্ত হবে?",
        ["১০ টাকা", "৯০ টাকা", "১০০ টাকা", "১১০ টাকা"],
        2,
        "শেয়ার মূলধনে সবসময় অভিহিত মূল্যই (১০০ টাকা) জমা হয়। কম পাওয়া ১০ টাকা আলাদা ‘শেয়ার অবহার’ হিসাবে ডেবিট দেখানো হয়।",
        "তত্ত্ব: ইস্যুমূল্য যাই হোক, শেয়ার মূলধন = শেয়ার সংখ্যা × অভিহিত মূল্য। পার্থক্যটি অধিহার (+) বা অবহার (−) হিসাবে আলাদা থাকে।",
        "board:কুমিল্লা বোর্ড ২০২১",
      ),
      MQ(
        4,
        1,
        "সুনাম (Goodwill) কোন ধরনের সম্পদ?",
        ["স্থায়ী সম্পদ", "চলতি সম্পদ", "অলীক সম্পদ", "অস্পর্শনীয় সম্পদ"],
        3,
        "সুনাম দেখা বা ছোঁয়া যায় না, তবু এর আর্থিক মূল্য আছে — তাই এটি অস্পর্শনীয় (অদৃশ্যমান) সম্পদ। অলীক সম্পদ (যেমন প্রাথমিক খরচ) কোনো বাস্তব মূল্য বহন করে না, সুনাম তেমন নয়।",
        "তত্ত্ব: অস্পর্শনীয় সম্পদ — সুনাম, পেটেন্ট, কপিরাইট, ট্রেডমার্ক। অলীক সম্পদ — প্রাথমিক খরচ, শেয়ার অবহার।",
        "board:সিলেট বোর্ড ২০২২",
      ),
      MQ(
        1,
        0,
        "অংশীদারি ব্যবসায়ে অংশীদারদের দায় কীরূপ?",
        ["অসীম", "সসীম", "মূলধন দ্বারা সীমাবদ্ধ", "আইন দ্বারা সীমাবদ্ধ"],
        0,
        "অংশীদারি কারবারের আলাদা আইনগত সত্তা নেই, তাই কারবারের দেনার জন্য প্রত্যেক অংশীদার ব্যক্তিগতভাবে অসীম দায়ে দায়ী — প্রয়োজনে ব্যক্তিগত সম্পত্তি দিয়েও দেনা মেটাতে হতে পারে।",
        "তত্ত্ব: সীমিত দায় শুধু কোম্পানির ক্ষেত্রে প্রযোজ্য; সাধারণ অংশীদারিতে দায় অসীম ও যৌথ।",
        "board:সিলেট বোর্ড ২০২২",
      ),
      MQ(
        1,
        0,
        "চুক্তির অবর্তমানে কোন সালের অংশীদারি আইন প্রযোজ্য হয়?",
        ["১৯১৩ সালের", "১৯২২ সালের", "১৯৩২ সালের", "১৯৯৪ সালের"],
        2,
        "১৯৯৪ হলো কোম্পানি আইনের সাল। অংশীদারি কারবার নিয়ন্ত্রিত হয় অংশীদারি আইন ১৯৩২ দ্বারা — চুক্তি না থাকলে এই আইনের নিয়মগুলোই প্রযোজ্য হয়।",
        "তত্ত্ব: অংশীদারি আইন ১৯৩২-এ চুক্তির অবর্তমানের নিয়মগুলো (সমান হারে মুনাফা, ঋণে ৬% সুদ ইত্যাদি) দেওয়া আছে।",
        "board:সিলেট বোর্ড ২০২২",
      ),
      MQ(
        3,
        1,
        "উদ্দীপক: গামা কোম্পানি ১০% অবহারে শেয়ার ইস্যু করে ৮,১০,০০০ টাকা পেল। গামা কোম্পানির বাট্টার (অবহারের) পরিমাণ কত?",
        ["৮১,০০০ টাকা", "৯০,০০০ টাকা", "৮,১০,০০০ টাকা", "৯,০০,০০০ টাকা"],
        1,
        "প্রাপ্ত টাকা অভিহিত মূল্যের ৯০%। অভিহিত মূল্য = ৮,১০,০০০ ÷ ৯০% = ৯,০০,০০০ টাকা। বাট্টা = ৯,০০,০০০ − ৮,১০,০০০ = ৯০,০০০ টাকা। প্রাপ্ত টাকার ১০% (৮১,০০০) ধরলে ভুল হবে, কারণ বাট্টা হিসাব হয় অভিহিত মূল্যের ওপর।",
        "তত্ত্ব: অবহারে ইস্যুতে প্রাপ্ত অর্থ = অভিহিত মূল্য × (১০০% − অবহারের হার)।",
        "board:সিলেট বোর্ড ২০২২",
      ),
      MQ(
        1,
        0,
        "আশা ও নিশা একটি অংশীদারি কারবারের দুইজন অংশীদার। তাদের প্রারম্ভিক মূলধন যথাক্রমে ১,৫০,০০০ টাকা ও ১,০০,০০০ টাকা। আশা কারবার পরিচালনায় অংশগ্রহণ করে না। আশা কোন ধরনের অংশীদার?",
        [
          "নামমাত্র অংশীদার",
          "নিষ্ক্রিয় অংশীদার",
          "সাধারণ অংশীদার",
          "প্রতিবন্ধ অংশীদার",
        ],
        1,
        "মূলধন দিয়ে মুনাফায় অংশ নিলেও পরিচালনায় অংশ না নেওয়া অংশীদার হলো নিষ্ক্রিয় (ঘুমন্ত) অংশীদার। নামমাত্র অংশীদার মূলধনও দেন না, শুধু নিজের নাম ব্যবহার করতে দেন।",
        "তত্ত্ব: অংশীদারের প্রকার — সক্রিয়, নিষ্ক্রিয়, নামমাত্র, মুনাফাভোগী ও প্রতিবন্ধ (Estoppel) অংশীদার।",
        "board:দিনাজপুর বোর্ড ২০২১",
      ),
      MQ(
        3,
        1,
        "উদ্দীপক: মিতালী লি. ২০২০ সালের ১ জানুয়ারি ১০ টাকা মূল্যের ২,৫০,০০০ শেয়ারে নিবন্ধিত হয়। কোম্পানি প্রতি শেয়ার ১০% অবহারে ১,৫০,০০০ শেয়ার জনসাধারণের নিকট বিক্রয়ের জন্য ইস্যু করে। শেয়ার অবহারের পরিমাণ কত?",
        ["৪,০০,০০০ টাকা", "২,৫০,০০০ টাকা", "১,৫০,০০০ টাকা", "১,০০,০০০ টাকা"],
        2,
        "প্রতি শেয়ারে অবহার = ১০ টাকার ১০% = ১ টাকা। মোট অবহার = ১,৫০,০০০ শেয়ার × ১ টাকা = ১,৫০,০০০ টাকা। নিবন্ধিত মোট শেয়ার (২,৫০,০০০) দিয়ে হিসাব করলে ভুল হবে — অবহার ধরা হয় শুধু ইস্যুকৃত শেয়ারে।",
        "তত্ত্ব: মোট অবহার = ইস্যুকৃত শেয়ার সংখ্যা × অভিহিত মূল্য × অবহারের হার।",
        "board:দিনাজপুর বোর্ড ২০২১",
      ),
      MQ(
        1,
        0,
        "চুক্তির অবর্তমানে অংশীদারের প্রদত্ত ঋণের সুদের হার কত?",
        ["৫%", "৬%", "৮%", "১০%"],
        1,
        "অংশীদারি আইন ১৯৩২ অনুযায়ী চুক্তিতে হার উল্লেখ না থাকলে অংশীদারের ঋণের ওপর বার্ষিক ৬% হারে সুদ দিতে হয়। মূলধনের সুদ চুক্তি ছাড়া মোটেই পাওয়া যায় না — এই দুটো গুলিয়ে ফেললেই ভুল হয়।",
        "তত্ত্ব: ঋণের সুদ মুনাফা বণ্টনের আগের খরচ; মূলধনের সুদ মুনাফা বণ্টনের অংশ (Appropriation)।",
        "model:মডেল টেস্ট — Courstika (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        0,
        "কোনটি অংশীদারি ব্যবসায়ের মূল ভিত্তি?",
        ["চুক্তিপত্র", "অনুমতিপত্র", "নিবন্ধনপত্র", "ট্রেড লাইসেন্স"],
        0,
        "অংশীদারি সম্পর্ক সৃষ্টিই হয় চুক্তি থেকে — চুক্তি মৌখিক বা লিখিত হতে পারে, তবে লিখিত চুক্তিপত্রই এর মূল ভিত্তি। নিবন্ধন বাংলাদেশে অংশীদারির জন্য বাধ্যতামূলক নয়।",
        "তত্ত্ব: ‘অংশীদারির সারমর্ম হলো চুক্তি’ — চুক্তি ছাড়া একসাথে ব্যবসা করলেও আইনগত অংশীদারি সম্পর্ক তৈরি হয় না।",
        "model:মডেল টেস্ট — Courstika (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        2,
        "একটি অংশীদারি কারবারে A, B ও C তিনজন অংশীদার। তাদের মুনাফা বণ্টনের অনুপাত ৩:২:১। বণ্টনযোগ্য মুনাফা ৯০,০০০ টাকা হলে C এর মুনাফার পরিমাণ কত?",
        ["১৫,০০০ টাকা", "৩০,০০০ টাকা", "৪৫,০০০ টাকা", "৬০,০০০ টাকা"],
        0,
        "অনুপাতের যোগফল ৩+২+১ = ৬। C এর ভাগ ১/৬ অংশ। ৯০,০০০ × ১/৬ = ১৫,০০০ টাকা। A পাবে ৪৫,০০০ ও B পাবে ৩০,০০০ টাকা — তিনটির যোগফল মিলিয়ে দেখুন ৯০,০০০ হয় কিনা।",
        "তত্ত্ব: প্রত্যেকের অংশ = বণ্টনযোগ্য মুনাফা × (নিজের অনুপাত ÷ অনুপাতের যোগফল)।",
        "model:মডেল টেস্ট — Courstika (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        0,
        "আইন অনুযায়ী অংশীদারি ব্যবসায়ের নিবন্ধন—",
        ["বাধ্যতামূলক", "বাধ্যতামূলক নয়", "চুক্তি সাপেক্ষ", "শর্ত সাপেক্ষ"],
        1,
        "বাংলাদেশে অংশীদারি আইন ১৯৩২ অনুযায়ী নিবন্ধন ঐচ্ছিক — বাধ্যতামূলক নয়। তবে অনিবন্ধিত কারবার তৃতীয় পক্ষের বিরুদ্ধে সহজে মামলা করতে পারে না বলে নিবন্ধন করাই বুদ্ধিমানের কাজ।",
        "তত্ত্ব: অনিবন্ধিত অংশীদারি কারবারের অসুবিধা — অংশীদারগণ কারবারের পক্ষে বা পরস্পরের বিরুদ্ধে আদালতে অধিকার প্রতিষ্ঠা করতে বাধাগ্রস্ত হন।",
        "model:মডেল প্রশ্ন — প্রথম আলো (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        0,
        "অংশীদারি ব্যাংক ব্যবসায়ে সর্বোচ্চ সদস্য সংখ্যা কত?",
        ["১০ জন", "২০ জন", "২৫ জন", "৫০ জন"],
        0,
        "সাধারণ অংশীদারিতে সর্বোচ্চ ২০ জন সদস্য থাকতে পারেন, কিন্তু ব্যাংকিং ব্যবসায়ের অংশীদারিতে সীমা ১০ জন — এই ব্যতিক্রমটি পরীক্ষায় প্রায়ই আসে।",
        "তত্ত্ব: সদস্য সংখ্যা — সর্বনিম্ন ২ জন; সর্বোচ্চ সাধারণ ব্যবসায়ে ২০ জন, ব্যাংকিং ব্যবসায়ে ১০ জন।",
        "model:মডেল প্রশ্ন — প্রথম আলো (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        0,
        "অংশীদারি ব্যবসায়ে অংশীদারদের কোন অনুপাতে মূলধন বিনিয়োগ করতে হয়?",
        [
          "সমান অনুপাতে",
          "একটি নির্দিষ্ট অনুপাতে",
          "মুনাফা বণ্টন অনুপাতে",
          "অংশীদারি চুক্তি অনুযায়ী",
        ],
        3,
        "মূলধন বিনিয়োগের অনুপাত আইনে বেঁধে দেওয়া নেই — অংশীদাররা নিজেদের চুক্তিতে যেভাবে ঠিক করেন, সেভাবেই মূলধন দেন। মুনাফা বণ্টন অনুপাতের সাথে মূলধনের অনুপাত এক হওয়া বাধ্যতামূলক নয়।",
        "তত্ত্ব: চুক্তিপত্রেই মূলধনের পরিমাণ, মুনাফা বণ্টনের অনুপাত ও সুদের হার নির্ধারিত থাকে — চুক্তিই অংশীদারির ভিত্তি।",
        "model:মডেল প্রশ্ন — প্রথম আলো (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        2,
        "অংশীদারদের মূলধন হিসাব সংরক্ষণের পদ্ধতি কয়টি?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        0,
        "পদ্ধতি দুটি — স্থিতিশীল (Fixed) মূলধন পদ্ধতি, যেখানে আলাদা চলতি হিসাব রাখা হয়; এবং পরিবর্তনশীল (Fluctuating) মূলধন পদ্ধতি, যেখানে সব সমন্বয় মূলধন হিসাবেই হয়।",
        "তত্ত্ব: স্থিতিশীল পদ্ধতিতে মূলধন হিসাবের জের সাধারণত বদলায় না; সুদ, বেতন, মুনাফা ও উত্তোলন চলতি হিসাবে যায়।",
        "model:মডেল প্রশ্ন — প্রথম আলো (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        1,
        2,
        "লাভ-লোকসান আবণ্টন (Appropriation) হিসাবের ব্যালেন্স কোথায় স্থানান্তর করা হয়?",
        [
          "লাভ-লোকসান হিসাবে",
          "আর্থিক বিবরণীতে",
          "মূলধন বা চলতি হিসাবে",
          "স্থিতিশীল মূলধন হিসাবে",
        ],
        2,
        "আবণ্টন হিসাবের কাজ শেষ হলে প্রত্যেক অংশীদারের ভাগের মুনাফা তার মূলধন হিসাবে (পরিবর্তনশীল পদ্ধতিতে) বা চলতি হিসাবে (স্থিতিশীল পদ্ধতিতে) স্থানান্তর করা হয়। সরাসরি আর্থিক বিবরণীতে নয়।",
        "তত্ত্ব: ধারাবাহিকতা — লাভ-লোকসান হিসাবে নিট মুনাফা → আবণ্টন হিসাবে বণ্টন → অংশীদারদের মূলধন/চলতি হিসাব।",
        "model:মডেল প্রশ্ন — প্রথম আলো (হিসাববিজ্ঞান ২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        5,
        0,
        "সান কোম্পানির মোট সম্পদ ৮,০০,০০০ টাকা, যার ১/৪ অংশ চলতি সম্পদ। চলতি দায় ১,০০,০০০ টাকা হলে কার্যকরী মূলধনের পরিমাণ কত?",
        ["১,০০,০০০ টাকা", "২,০০,০০০ টাকা", "৩,০০,০০০ টাকা", "৬,০০,০০০ টাকা"],
        0,
        "মোট সম্পদ দিয়ে সরাসরি হিসাব হবে না — আগে চলতি সম্পদ বের করতে হবে: ৮,০০,০০০ × ১/৪ = ২,০০,০০০ টাকা। সেখান থেকে চলতি দায় বাদ দিলেই কার্যকরী মূলধন।",
        "তত্ত্ব: কার্যকরী মূলধন = চলতি সম্পদ − চলতি দায় = ২,০০,০০০ − ১,০০,০০০ = ১,০০,০০০ টাকা। এটি দৈনন্দিন কারবার পরিচালনার জন্য হাতে থাকা তহবিল নির্দেশ করে।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        0,
        "জনাব খানের কারবারের চলতি সম্পদ ও চলতি দায় সমান। দৈনন্দিন কারবার পরিচালনার জন্য তার কোন ধরনের সম্পদ বৃদ্ধি করা প্রয়োজন?",
        ["স্থায়ী সম্পদ", "চলতি সম্পদ", "অলীক সম্পদ", "অস্পর্শনীয় সম্পদ"],
        1,
        "স্থায়ী সম্পদ বাড়ালে দৈনন্দিন খরচ মেটানোর তহবিল বাড়বে না। চলতি সম্পদ ও চলতি দায় সমান হলে কার্যকরী মূলধন শূন্য — দৈনন্দিন কারবার চালাতে চলতি সম্পদই বাড়াতে হবে।",
        "তত্ত্ব: কার্যকরী মূলধন = চলতি সম্পদ − চলতি দায়। দুটি সমান হলে কার্যকরী মূলধন শূন্য হয়; ধনাত্মক কার্যকরী মূলধন ছাড়া দৈনন্দিন ব্যয় নির্বাহ কঠিন হয়ে পড়ে।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        3,
        0,
        "কোন ধরনের শেয়ারহোল্ডারগণ কারবার পরিচালনায় অংশগ্রহণ করতে পারে?",
        ["রাইট শেয়ার", "বোনাস শেয়ার", "সাধারণ শেয়ার", "অগ্রাধিকার শেয়ার"],
        2,
        "রাইট ও বোনাস শেয়ার ইস্যুর ধরন মাত্র, আর অগ্রাধিকার শেয়ারহোল্ডারদের ভোটাধিকার সীমিত। পরিচালক নির্বাচনে ভোট দিয়ে পরিচালনায় অংশ নেওয়ার অধিকার সাধারণ শেয়ারহোল্ডারদেরই থাকে।",
        "তত্ত্ব: সাধারণ শেয়ারহোল্ডারগণ কোম্পানির প্রকৃত মালিক — তাঁদের ভোটাধিকার আছে। অগ্রাধিকার শেয়ারহোল্ডারগণ নির্দিষ্ট হারে লভ্যাংশে অগ্রাধিকার পেলেও সাধারণত পরিচালনায় অংশ নিতে পারেন না।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        4,
        0,
        "শাপলা লি. বছরের শুরুতে ৫,০০,০০০ টাকার মেশিন ক্রয় করে; সংস্থাপন ব্যয় ১০,০০০ টাকা মজুরির মধ্যে অন্তর্ভুক্ত রয়েছে (মোট মজুরি ৪০,০০০ টাকা)। ১০% হারে অবচয়ের পরিমাণ কত?",
        ["৫০,০০০ টাকা", "৫১,০০০ টাকা", "৫৪,০০০ টাকা", "৫৫,০০০ টাকা"],
        1,
        "শুধু ক্রয়মূল্যের ওপর অবচয় ধরলে ভুল হবে — সংস্থাপন ব্যয় মেশিনের মূল্যের অংশ, মজুরি নয়। মেশিনের মোট মূল্য ৫,০০,০০০ + ১০,০০০ = ৫,১০,০০০ টাকা; তার ১০% = ৫১,০০০ টাকা। মোট মজুরির ৪০,০০০ টাকা এখানে বিভ্রান্তির জন্য দেওয়া।",
        "তত্ত্ব: সম্পদ ব্যবহার উপযোগী করতে যাবতীয় ব্যয় (ক্রয়মূল্য + সংস্থাপন + পরিবহন) মূলধনজাতীয় ব্যয় হিসেবে সম্পদের মূল্যে যোগ হয় এবং অবচয় সেই মোট মূল্যের ওপরই ধার্য হয়।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        1,
        0,
        "অংশীদারি ব্যবসায়ের সর্বোচ্চ সদস্য সংখ্যা কত?",
        ["২ জন", "৭ জন", "২০ জন", "৫০ জন"],
        2,
        "২ জন হলো সর্বনিম্ন সংখ্যা। সাধারণ অংশীদারি ব্যবসায়ে সর্বোচ্চ ২০ জন সদস্য থাকতে পারেন — এর বেশি হলে তা কোম্পানি হিসেবে নিবন্ধন করতে হয়।",
        "তত্ত্ব: অংশীদারি আইন অনুযায়ী সদস্য সংখ্যা সর্বনিম্ন ২ জন, সাধারণ ব্যবসায়ে সর্বোচ্চ ২০ জন এবং ব্যাংকিং ব্যবসায়ে সর্বোচ্চ ১০ জন।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        3,
        1,
        "শেয়ার অবহার কোন ধরনের সম্পদ?",
        ["অলীক সম্পদ", "চলতি সম্পদ", "স্থায়ী সম্পদ", "ভাসমান সম্পদ"],
        0,
        "অবহারের কোনো বাস্তব বা বিক্রয়যোগ্য মূল্য নেই — এটি শেয়ার ইস্যুতে হওয়া মূলধনজাতীয় ক্ষতি, যা ভবিষ্যৎ মুনাফা দিয়ে ধীরে ধীরে অবলোপন করা হয়। এমন মূল্যহীন সম্পদকেই অলীক সম্পদ বলে।",
        "তত্ত্ব: অলীক সম্পদ (Fictitious Asset) — যার কোনো বাস্তব মূল্য নেই, যেমন শেয়ার অবহার, প্রাথমিক খরচ। আর্থিক অবস্থার বিবরণীতে সম্পদের দিকে দেখিয়ে ক্রমে অবলোপন করা হয়।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        3,
        0,
        "স্টার কোম্পানি ১০ টাকা মূল্যের ১,০০,০০০ শেয়ারে নিবন্ধিত হলো। কোম্পানি ৮% অবহারে ৮০% শেয়ার ইস্যু করল। ইস্যুকৃত মূলধনের পরিমাণ কত?",
        ["১০,০০,০০০ টাকা", "৮,৬৪,০০০ টাকা", "৮,০০,০০০ টাকা", "৭,৩৬,০০০ টাকা"],
        2,
        "অবহার বাদ দিয়ে হিসাব করলে ভুল হবে — মূলধন সবসময় অভিহিত মূল্যে ধরা হয়। ইস্যুকৃত শেয়ার ১,০০,০০০ × ৮০% = ৮০,০০০টি; মূলধন = ৮০,০০০ × ১০ = ৮,০০,০০০ টাকা। অবহারের ৮% আলাদা হিসাবে থাকে।",
        "তত্ত্ব: ইস্যুকৃত মূলধন = ইস্যুকৃত শেয়ার সংখ্যা × অভিহিত মূল্য। অধিহার বা অবহার যাই থাকুক, শেয়ার মূলধনে অভিহিত মূল্যই জমা হয়।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        7,
        0,
        "প্রারম্ভিক উদ্বৃত্ত ৫০০ একক @২০ টাকা; জানু. ১০ ক্রয় ৩০০ একক @২২ টাকা; জানু. ১৫ ইস্যু ৬০০ একক। FIFO পদ্ধতিতে ইস্যুকৃত মালের মূল্য কত?",
        ["১২,০০০ টাকা", "১২,২০০ টাকা", "১২,৬০০ টাকা", "১৩,২০০ টাকা"],
        1,
        "সব একক একই দরে ধরলে ভুল হবে — FIFO-তে আগের মাল আগে ইস্যু হয়। প্রথমে প্রারম্ভিক ৫০০ একক @২০ টাকা, বাকি ১০০ একক পরের ক্রয় থেকে @২২ টাকা: ৫০০×২০ + ১০০×২২ = ১২,২০০ টাকা।",
        "তত্ত্ব: FIFO (First In, First Out) — আগের কেনা মাল আগে ইস্যু ধরা হয়। ফলে সমাপনী মজুদে সবসময় সর্বশেষ দরের মাল থাকে।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        1,
        "স্বল্পমেয়াদি তারল্য অনুপাত হলো— i. তারল্য অনুপাত ii. চলতি অনুপাত iii. কার্যকরী মূলধন অনুপাত; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        0,
        "কার্যকরী মূলধন অনুপাত স্বল্পমেয়াদি তারল্য মাপে না — এটি মোট সম্পদের সাথে কার্যকরী মূলধনের সম্পর্ক দেখায়। স্বল্পমেয়াদি দায় পরিশোধের ক্ষমতা মাপা হয় তারল্য (ত্বরিত) অনুপাত ও চলতি অনুপাত দিয়ে।",
        "তত্ত্ব: তারল্য যাচাইয়ের অনুপাত — চলতি অনুপাত (চলতি সম্পদ ÷ চলতি দায়) ও ত্বরিত অনুপাত (ত্বরিত সম্পদ ÷ চলতি দায়)। দুটোই স্বল্পমেয়াদি দায় পরিশোধ ক্ষমতা নির্দেশ করে।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        0,
        "আদিয়ান ট্রেডার্স-এর নগদ তহবিল ১৫,০০০ টাকা, প্রাপ্য হিসাব ২৫,০০০ টাকা, প্রদেয় হিসাব ২০,০০০ টাকা, অগ্রিম প্রদত্ত খরচ ৬,০০০ টাকা, বকেয়া খরচ ৭,৫০০ টাকা, প্রাপ্য আয় ৮,০০০ টাকা, প্রদেয় নোট ১০,০০০ টাকা, প্রাপ্য নোট ৫,০০০ টাকা এবং মজুদ পণ্য ২৫,০০০ টাকা। আদিয়ান ট্রেডার্সের চলতি অনুপাত কত?",
        ["২.২০ : ১", "২.২৪ : ১", "২.৬০ : ১", "২.৮০ : ১"],
        1,
        "চলতি সম্পদ = ১৫,০০০ + ২৫,০০০ + ৬,০০০ + ৮,০০০ + ৫,০০০ + ২৫,০০০ = ৮৪,০০০ টাকা। চলতি দায় = ২০,০০০ + ৭,৫০০ + ১০,০০০ = ৩৭,৫০০ টাকা। চলতি অনুপাত = ৮৪,০০০ ÷ ৩৭,৫০০ = ২.২৪ : ১।",
        "তত্ত্ব: চলতি অনুপাত = চলতি সম্পদ ÷ চলতি দায়। অগ্রিম প্রদত্ত খরচ ও প্রাপ্য আয় চলতি সম্পদ; বকেয়া খরচ ও প্রদেয় নোট চলতি দায় — শ্রেণিবিভাগে ভুল হলেই অনুপাত ভুল হবে।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        1,
        "আদিয়ান ট্রেডার্স-এর চলতি সম্পদ ৮৪,০০০ টাকা ও চলতি দায় ৩৭,৫০০ টাকা হলে চলতি মূলধন কত টাকা?",
        ["৩৮,৫০০ টাকা", "৪০,০০০ টাকা", "৪৬,৫০০ টাকা", "৫৪,০০০ টাকা"],
        2,
        "চলতি মূলধন মানে চলতি সম্পদের সেই অংশ যা চলতি দায় মেটানোর পরও হাতে থাকে: ৮৪,০০০ − ৩৭,৫০০ = ৪৬,৫০০ টাকা। যোগ করলে বা শুধু সম্পদ নিলে ভুল হবে।",
        "তত্ত্ব: চলতি (কার্যকরী) মূলধন = চলতি সম্পদ − চলতি দায়। ধনাত্মক চলতি মূলধন প্রতিষ্ঠানের স্বল্পমেয়াদি স্বচ্ছলতার পরিচায়ক।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        6,
        0,
        "একটি প্রতিষ্ঠানের প্রত্যক্ষ কাঁচামাল ১,৫০,০০০ টাকা, প্রত্যক্ষ মজুরি ৯০,০০০ টাকা, কারখানা উপরিব্যয় ৫৪,০০০ টাকা এবং অফিস ও প্রশাসনিক উপরিব্যয় ৩০,০০০ টাকা। মজুরির উপর কারখানা উপরিব্যয়ের শতকরা হার কত?",
        ["৩০%", "৪০%", "৫০%", "৬০%"],
        3,
        "ভিত্তি হলো প্রত্যক্ষ মজুরি ৯০,০০০ টাকা। হার = (কারখানা উপরিব্যয় ÷ প্রত্যক্ষ মজুরি) × ১০০ = (৫৪,০০০ ÷ ৯০,০০০) × ১০০ = ৬০%। কাঁচামাল বা মোট ব্যয়কে ভিত্তি ধরলে ভুল উত্তর আসবে।",
        "তত্ত্ব: উপরিব্যয় শোষণ হার নির্ণয়ে ভিত্তি ঠিক করা জরুরি — মজুরিভিত্তিক হার = (কারখানা উপরিব্যয় ÷ প্রত্যক্ষ মজুরি) × ১০০।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        6,
        2,
        "প্রত্যক্ষ কাঁচামাল ১,৫০,০০০ টাকা, প্রত্যক্ষ মজুরি ৯০,০০০ টাকা, কারখানা উপরিব্যয় ৫৪,০০০ টাকা ও অফিস ও প্রশাসনিক উপরিব্যয় ৩০,০০০ টাকা হলে, উৎপাদন ব্যয়ের উপর অফিস ও প্রশাসনিক উপরিব্যয়ের শতকরা হার কত?",
        ["১০.২০%", "২০%", "১৫.৭৯%", "৫৫.৫৫%"],
        0,
        "আগে উৎপাদন ব্যয় বের করতে হবে: ১,৫০,০০০ + ৯০,০০০ + ৫৪,০০০ = ২,৯৪,০০০ টাকা। তারপর হার = (৩০,০০০ ÷ ২,৯৪,০০০) × ১০০ = ১০.২০%। মুখ্য ব্যয়কে ভিত্তি ধরলে ভুল হবে।",
        "তত্ত্ব: উৎপাদন ব্যয় = মুখ্য ব্যয় (কাঁচামাল + প্রত্যক্ষ মজুরি) + কারখানা উপরিব্যয়। প্রশাসনিক উপরিব্যয়ের হার সাধারণত উৎপাদন ব্যয়ের ওপর ধরা হয়।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        9,
        0,
        "সংস্থাভেদে কর্মকর্তা ও কর্মচারীদের যে বাড়তি সুবিধা দেওয়া হয় তা কোনটি?",
        ["যাতায়াত ভাতা", "আপ্যায়ন ভাতা", "পোশাক ভাতা", "মহার্ঘ ভাতা"],
        3,
        "যাতায়াত, আপ্যায়ন ও পোশাক ভাতা নির্দিষ্ট কাজের সাথে যুক্ত। দ্রব্যমূল্য বৃদ্ধির কারণে জীবনযাত্রার ব্যয় বেড়ে গেলে সব কর্মকর্তা-কর্মচারীকে যে অতিরিক্ত ভাতা দেওয়া হয়, তা-ই মহার্ঘ ভাতা।",
        "তত্ত্ব: মহার্ঘ ভাতা (Dearness Allowance) মূল বেতনের শতকরা হারে দেওয়া হয় এবং মূল্যবৃদ্ধির সাথে সামঞ্জস্য রেখে নির্ধারিত হয় — এটি বেতন কাঠামোর নিয়মিত অংশ।",
        "board:চট্টগ্রাম বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        4,
        2,
        "লভ্যাংশ সমতাকরণ তহবিল সৃষ্টির উদ্দেশ্য কী?",
        [
          "ভবিষ্যতে নতুন শেয়ার ইস্যু করা",
          "প্রতি বছর সমান হারে লভ্যাংশ প্রদান করা",
          "কর সাশ্রয় করা",
          "মূলধন বৃদ্ধি করা",
        ],
        1,
        "কোনো বছর মুনাফা কম হলেও যেন শেয়ারহোল্ডারদের আগের মতোই লভ্যাংশ দেওয়া যায়, সেজন্য ভালো বছরের মুনাফা থেকে এই তহবিলে টাকা জমা রাখা হয়। এর উদ্দেশ্য শেয়ার ইস্যু বা কর সাশ্রয় নয়।",
        "তত্ত্ব: লভ্যাংশ সমতাকরণ তহবিল একটি মুনাফা বণ্টনমূলক সঞ্চিতি — মুনাফার ওঠানামা সত্ত্বেও স্থিতিশীল লভ্যাংশ নীতি বজায় রাখতে এটি ব্যবহৃত হয়।",
        "board:চট্টগ্রাম বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        1,
        "কোনটি হাইব্রিড সিকিউরিটি নামে পরিচিত?",
        ["সাধারণ শেয়ার", "বোনাস শেয়ার", "রাইট শেয়ার", "অগ্রাধিকার শেয়ার"],
        3,
        "অগ্রাধিকার শেয়ারে সাধারণ শেয়ারের মতো মালিকানাও আছে, আবার ডিবেঞ্চারের মতো নির্দিষ্ট হারে লভ্যাংশের অগ্রাধিকারও আছে — দুই ধরনের সিকিউরিটির বৈশিষ্ট্য মিশে থাকায় একে হাইব্রিড (সংকর) সিকিউরিটি বলা হয়।",
        "তত্ত্ব: হাইব্রিড সিকিউরিটি = ইকুইটি ও ঋণের মিশ্র বৈশিষ্ট্যযুক্ত সিকিউরিটি। অগ্রাধিকার শেয়ার ও রূপান্তরযোগ্য ডিবেঞ্চার এর উদাহরণ।",
        "board:সম্মিলিত বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        0,
        1,
        "আয়-ব্যয় হিসাবে নিচের কোনটি দেখানো হয় না?",
        [
          "চলতি বছরের বকেয়া খরচ",
          "অগ্রিম প্রাপ্ত আয়",
          "মূলধন জাতীয় প্রাপ্তি",
          "চলতি বছরের প্রাপ্য আয়",
        ],
        2,
        "আয়-ব্যয় হিসাব শুধু চলতি বছরের রাজস্ব জাতীয় আয়-ব্যয়ের হিসাব। মূলধন জাতীয় প্রাপ্তি (যেমন আজীবন সদস্য ফি, দানকৃত তহবিল) সরাসরি মূলধন তহবিলে যায় — আয়-ব্যয় হিসাবে দেখানো হয় না।",
        "তত্ত্ব: অব্যবসায়ী প্রতিষ্ঠানের আয়-ব্যয় হিসাবে শুধু সংশ্লিষ্ট বছরের মুনাফা জাতীয় আয় ও ব্যয় আসে; মূলধন জাতীয় প্রাপ্তি-প্রদান আর্থিক অবস্থার বিবরণীতে মূলধন তহবিলের সাথে সমন্বয় হয়।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        0,
        "প্রাপ্তি-প্রদান হিসাবের উদ্বৃত্ত বলতে কী বোঝায়?",
        ["আয়", "ব্যয়", "সম্পদ", "দায়"],
        2,
        "উদ্বৃত্তকে আয় বা ব্যয় ভাবলে ভুল হবে — প্রাপ্তি-প্রদান হিসাব লাভ-ক্ষতি দেখায় না, এটি শুধু নগদ প্রাপ্তি ও প্রদানের হিসাব; আর দায়ও নয়, কারণ উদ্বৃত্ত মানে প্রতিষ্ঠানের হাতে থাকা নগদ অর্থ।",
        "তত্ত্ব: প্রাপ্তি-প্রদান হিসাবের ডেবিট উদ্বৃত্ত হাতে নগদ ও ব্যাংক জমা নির্দেশ করে, যা আর্থিক অবস্থার বিবরণীতে সম্পদ পাশে দেখানো হয়।",
        "board:সকল বোর্ড ২০১৮ — হুবহু",
      ),
      MQ(
        0,
        2,
        "অব্যবসায়ী প্রতিষ্ঠানের প্রারম্ভিক মোট দায় অপেক্ষা প্রারম্ভিক মোট সম্পত্তির বাড়তিকে কী বলা হয়?",
        ["মূলধন তহবিল", "মূলধন", "চলতি সম্পত্তি", "নিট সম্পত্তি"],
        0,
        "চলতি সম্পত্তি বা নিট সম্পত্তি বললে ভুল হবে — এখানে মোট সম্পত্তি থেকে মোট দায় বাদ দিয়ে যে বাড়তি থাকে, তার নির্দিষ্ট নামই মূলধন তহবিল; ব্যবসায়ী প্রতিষ্ঠানের মূলধনের সঙ্গে একে গুলিয়ে ফেলো না।",
        "তত্ত্ব: মূলধন তহবিল = মোট সম্পত্তি − মোট দায়; অব্যবসায়ী প্রতিষ্ঠানের আর্থিক অবস্থার বিবরণীতে এটি অন্তর্দায় হিসেবে দেখানো হয়।",
        "board:চট্টগ্রাম বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        2,
        0,
        "কোনটি অনগদ লেনদেন?",
        [
          "যন্ত্রপাতির অবচয়",
          "সম্পত্তি বিক্রয়",
          "শেয়ার ইস্যু",
          "ঋণপত্র বিলি",
        ],
        0,
        "সম্পত্তি বিক্রয়, শেয়ার ইস্যু বা ঋণপত্র বিলিতে সাধারণত নগদ অর্থ আসে, তাই সেগুলো নগদ লেনদেন; অবচয়ে কোনো নগদ অর্থের আদান-প্রদান হয় না বলে এটিই অনগদ লেনদেন।",
        "তত্ত্ব: অবচয় একটি অনগদ ব্যয় — এতে নগদ অর্থ খরচ হয় না, তাই নগদ প্রবাহ বিবরণীতে এটি নগদ প্রবাহ নয়।",
        "board:সিলেট বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        2,
        1,
        "নিচের তথ্যগুলোর আলোকে পরোক্ষ পদ্ধতিতে পরিচালনসংক্রান্ত কার্যক্রম থেকে নিট নগদ প্রবাহ নির্ণয় করো — নিট আয় ১,৩২,০০০ টাকা, প্রদেয় হিসাব বৃদ্ধি ১০,০০০ টাকা, মজুদ পণ্য হ্রাস ৭,০০০ টাকা এবং প্রাপ্য হিসাব বৃদ্ধি ১০,০০০ টাকা।",
        ["১,০৪,০০০ টাকা", "১,১২,০০০ টাকা", "১,২৫,০০০ টাকা", "১,৩৯,০০০ টাকা"],
        3,
        "প্রাপ্য হিসাব বৃদ্ধি যোগ করলে বা মজুদ পণ্য হ্রাস বাদ দিলে ভুল হবে — প্রাপ্য বাড়লে নগদ আটকে যায় বলে বাদ দিতে হয়, আর মজুদ কমলে নগদ মুক্ত হয় বলে যোগ করতে হয়।",
        "তত্ত্ব: পরোক্ষ পদ্ধতিতে নিট নগদ প্রবাহ = নিট আয় + প্রদেয় বৃদ্ধি + মজুদ হ্রাস − প্রাপ্য বৃদ্ধি = ১,৩২,০০০ + ১০,০০০ + ৭,০০০ − ১০,০০০ = ১,৩৯,০০০ টাকা।",
        "model:SATT Academy — নগদ প্রবাহ বিবরণী HSC প্রশ্নব্যাংক",
      ),
      MQ(
        2,
        2,
        "অর্থায়ন সংক্রান্ত কার্যক্রমের নগদ প্রবাহের উদাহরণ কোনটি?",
        [
          "খরিদ্দার থেকে প্রাপ্তি",
          "নগদে লভ্যাংশ প্রদান",
          "যন্ত্রপাতি খরচ",
          "অবচয় খরচ",
        ],
        1,
        "খরিদ্দার থেকে প্রাপ্তি পরিচালন কার্যক্রমের, যন্ত্রপাতি ক্রয় বিনিয়োগ কার্যক্রমের, আর অবচয় তো অনগদ ব্যয় — কোনোটিই অর্থায়ন নয়; লভ্যাংশ প্রদান মূলধন ফেরতের সঙ্গে জড়িত বলে এটিই অর্থায়ন কার্যক্রম।",
        "তত্ত্ব: শেয়ার ইস্যু, ঋণ গ্রহণ/পরিশোধ ও লভ্যাংশ প্রদান অর্থায়ন কার্যক্রমের নগদ প্রবাহ।",
        "model:SATT Academy — নগদ প্রবাহ বিবরণী HSC প্রশ্নব্যাংক",
      ),
      MQ(
        3,
        2,
        "বাজেয়াপ্ত শেয়ার পুনঃবিলির পর বাজেয়াপ্তকৃত অর্থ কোন হিসাবে স্থানান্তর করা হয়?",
        ["মুনাফা সঞ্চিতি", "বিশেষ সঞ্চিতি", "সাধারণ সঞ্চিতি", "মূলধন সঞ্চিতি"],
        3,
        "মুনাফা সঞ্চিতি বা সাধারণ সঞ্চিতি বললে ভুল হবে — বাজেয়াপ্ত অর্থ মুনাফাজাতীয় আয় নয়, এটি মূলধনজাতীয় লাভ, তাই তা লভ্যাংশ হিসেবে বণ্টন করা যায় না।",
        "তত্ত্ব: বাজেয়াপ্ত শেয়ার পুনঃইস্যুর পর বাজেয়াপ্তকরণ হিসাবের উদ্বৃত্ত মূলধন সঞ্চিতি (Capital Reserve) হিসাবে স্থানান্তর করা হয়।",
        "model:StudyClub — বাজেয়াপ্ত শেয়ার পুনঃইস্যু প্রশ্নব্যাংক",
      ),
      MQ(
        5,
        2,
        "কোনো কোম্পানির নিট বিক্রয় ৫,০০,০০০ টাকা, গড় মোট সম্পত্তি ২০,০০,০০০ টাকা এবং নিট মুনাফা ১,০০,০০০ টাকা। উক্ত কোম্পানির সম্পত্তির উপর মুনাফার হার কত?",
        ["২৫%", "৫%", "১০%", "১৫%"],
        1,
        "নিট মুনাফাকে নিট বিক্রয় দিয়ে ভাগ করলে নিট মুনাফার হার পাবে, সম্পত্তির উপর মুনাফার হার নয় — এখানে ভাগ করতে হবে গড় মোট সম্পত্তি দিয়ে।",
        "তত্ত্ব: সম্পত্তির উপর মুনাফার হার = নিট মুনাফা ÷ গড় মোট সম্পত্তি × ১০০ = ১,০০,০০০ ÷ ২০,০০,০০০ × ১০০ = ৫%।",
        "model:SATT Academy — মুনাফা অর্জন ক্ষমতা যাচাই অনুপাতসমূহ প্রশ্নব্যাংক",
      ),
      MQ(
        7,
        1,
        "বাজার মূল্য হ্রাস অবস্থায় কোন পদ্ধতি অধিক কার্যকরী?",
        ["FIFO", "LIFO", "HIFO", "গড় মূল্য"],
        0,
        "দাম কমার সময় LIFO বেছে নিলে ভুল হবে — LIFO-তে নতুন কম দামের পণ্য আগে ইস্যু হয় বলে বিক্রীত পণ্যের ব্যয় কম ও মুনাফা বেশি দেখায়, আর সমাপনী মজুদে পুরোনো বেশি দামের পণ্য থেকে যায়।",
        "তত্ত্ব: দাম কমলে FIFO পদ্ধতিতে পুরোনো বেশি দামের পণ্য আগে ইস্যু হয়, ফলে সমাপনী মজুদ বর্তমান কম বাজারমূল্যের কাছাকাছি থাকে; IAS-2 অনুযায়ী FIFO ও ভারিত গড় স্বীকৃত, LIFO নিষিদ্ধ।",
        "model:SATT Academy — মজুদপণ্যের হিসাবরক্ষণ পদ্ধতি প্রশ্নব্যাংক",
      ),
      MQ(
        7,
        2,
        "IAS-2 অনুসারে সমাপনী মজুদপণ্যের মূল্যায়ন কী নিয়ম অনুসারে করা উচিত?",
        [
          "ক্রয়মূল্যে",
          "নিট আদায়যোগ্য মূল্যে",
          "ক্রয়মূল্য ও বাজারমূল্যের মধ্যে যেটি কম",
          "ক্রয়মূল্য ও নিট আদায়যোগ্য মূল্যের মধ্যে যেটি কম",
        ],
        3,
        "শুধু ক্রয়মূল্য বা শুধু নিট আদায়যোগ্য মূল্য বললে ভুল হবে — IAS-2 দুটির মধ্যে যেটি কম, সেটিতে মূল্যায়নের কথা বলে; বাজারমূল্য আর নিট আদায়যোগ্য মূল্য এক জিনিস নয়।",
        "তত্ত্ব: IAS-2 অনুযায়ী সমাপনী মজুদ ক্রয়মূল্য ও নিট আদায়যোগ্য মূল্যের মধ্যে যেটি কম, সেই মূল্যে মূল্যায়ন করতে হয়।",
        "model:Borhan's Classroom — মজুদপণ্যের হিসাবরক্ষণ পদ্ধতি প্রশ্নব্যাংক",
      ),
      MQ(
        1,
        2,
        "উদ্দীপকটি পড়ো: করিম, রহিম ও সগির একটি অংশীদারি কারবারে যথাক্রমে ৪,০০,০০০ টাকা, ২,০০,০০০ টাকা এবং ৬,০০,০০০ টাকা মূলধন সরবরাহ করে ব্যবসায় আরম্ভ করে। রহিম কারবার পরিচালনার জন্য মাসিক ৫,০০০ টাকা বেতন পাবে। চুক্তি অনুযায়ী মূলধনের উপর ১০% সুদ ধার্য করতে হবে। বছর শেষে নিট মুনাফার পরিমাণ ছিল ৩,৬০,০০০ টাকা। বছর শেষে পরিবর্তনশীল মূলধন পদ্ধতিতে রহিমের মূলধনের পরিমাণ কত?",
        ["২,০০,০০০ টাকা", "২,৬০,০০০ টাকা", "২,৮০,০০০ টাকা", "৩,৪০,০০০ টাকা"],
        3,
        "শুধু মূলধন আর বেতন যোগ করলেই হবে না। রহিমের মূলধন = প্রারম্ভিক ২,০০,০০০ + মূলধনের সুদ ২০,০০০ (২,০০,০০০ × ১০%) + বেতন ৬০,০০০ (৫,০০০ × ১২) + মুনাফার অংশ ৬০,০০০ (বণ্টনযোগ্য ১,৮০,০০০ ÷ ৩, অনুপাত না থাকায় সমান) = ৩,৪০,০০০ টাকা। পরিবর্তনশীল পদ্ধতিতে সুদ, বেতন ও মুনাফা সবই মূলধন হিসাবে যোগ হয়।",
        "তত্ত্ব: পরিবর্তনশীল মূলধন পদ্ধতিতে মূলধনের সুদ, বেতন, কমিশন ও মুনাফার অংশ মূলধন হিসাবেই সমন্বয় হয়। চুক্তিতে মুনাফা বণ্টনের অনুপাত না থাকলে মুনাফা সমান ভাগে বণ্টিত হয়।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        1,
        2,
        "উদ্দীপকটি পড়ো: করিম, রহিম ও সগির একটি অংশীদারি কারবারে যথাক্রমে ৪,০০,০০০ টাকা, ২,০০,০০০ টাকা এবং ৬,০০,০০০ টাকা মূলধন সরবরাহ করে ব্যবসায় আরম্ভ করে। রহিম কারবার পরিচালনার জন্য মাসিক ৫,০০০ টাকা বেতন পাবে। চুক্তি অনুযায়ী মূলধনের উপর ১০% সুদ ধার্য করতে হবে। বছর শেষে নিট মুনাফার পরিমাণ ছিল ৩,৬০,০০০ টাকা। উক্ত ব্যবসায়ের বণ্টনযোগ্য মুনাফার পরিমাণ কত?",
        ["১,৮০,০০০ টাকা", "২,৬০,০০০ টাকা", "৩,০০,০০০ টাকা", "৩,৬০,০০০ টাকা"],
        0,
        "পুরো নিট মুনাফা ৩,৬০,০০০ টাকাই বণ্টনযোগ্য নয়। মোট মূলধন ১২,০০,০০০ টাকার ১০% সুদ = ১,২০,০০০ টাকা এবং রহিমের বার্ষিক বেতন = ৫,০০০ × ১২ = ৬০,০০০ টাকা আগে বাদ দিতে হবে। বণ্টনযোগ্য মুনাফা = ৩,৬০,০০০ − ১,২০,০০০ − ৬০,০০০ = ১,৮০,০০০ টাকা।",
        "তত্ত্ব: বণ্টনযোগ্য মুনাফা = নিট মুনাফা − মূলধনের সুদ − অংশীদারের বেতন/কমিশন + উত্তোলনের সুদ। এই আবণ্টনগুলো মুনাফা বণ্টন (Appropriation) হিসাবে দেখানো হয়।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        4,
        0,
        "বিক্রয়লব্ধ অর্থ থেকে বিক্রীত পণ্যের ব্যয় বাদ দিলে কী পাওয়া যায়?",
        ["কার্যকরী মুনাফা", "মোট মুনাফা", "নিট মুনাফা", "মূলধনী মুনাফা"],
        1,
        "পরিচালন ব্যয় বাদ না দিলে নিট মুনাফা পাওয়া যায় না। বিক্রয় থেকে শুধু বিক্রীত পণ্যের ব্যয় বাদ দিলে যা পাওয়া যায় তা মোট মুনাফা (Gross Profit) — এরপর পরিচালন ব্যয় বাদ দিলে কার্যকরী/নিট মুনাফা আসে।",
        "তত্ত্ব: মোট মুনাফা = নিট বিক্রয় − বিক্রীত পণ্যের ব্যয়। নিট মুনাফা = মোট মুনাফা − পরিচালন ব্যয় + অন্যান্য আয় − অন্যান্য ব্যয়।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        5,
        0,
        "আর্থিক বিবরণী বিশ্লেষণের উদ্দেশ্য হলো— i. ব্যবস্থাপনার দক্ষতা যাচাই ii. ব্যবসায়ের তারল্য যাচাই iii. ব্যবসায়ের আর্থিক স্বচ্ছলতা যাচাই; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "যেকোনো দুটি বেছে নিলে একটি উদ্দেশ্য বাদ পড়ে যায়। অনুপাত বিশ্লেষণের মাধ্যমে দক্ষতা, তারল্য ও স্বচ্ছলতা — তিনটিই যাচাই করা হয়, তাই তিনটি উদ্দেশ্যই সঠিক।",
        "তত্ত্ব: আর্থিক বিবরণী বিশ্লেষণের প্রধান ক্ষেত্র — তারল্য (স্বল্পমেয়াদি পরিশোধ ক্ষমতা), স্বচ্ছলতা (দীর্ঘমেয়াদি পরিশোধ ক্ষমতা), দক্ষতা ও মুনাফা অর্জন ক্ষমতা।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        5,
        1,
        "উদ্দীপকটি পড়ো: জনাব কামালের ব্যবসায়ের মোট সম্পদ ১০,০০,০০০ টাকা। মোট সম্পদের ৪০% চলতি সম্পদ এবং চলতি দায় ১,০০,০০০ টাকা। কার্যকরী মূলধনের পরিমাণ কত?",
        ["৫,০০,০০০ টাকা", "৪,০০,০০০ টাকা", "৩,০০,০০০ টাকা", "১,০০,০০০ টাকা"],
        2,
        "শুধু চলতি সম্পদ ৪,০০,০০০ টাকাই কার্যকরী মূলধন নয়। চলতি সম্পদ = ১০,০০,০০০ × ৪০% = ৪,০০,০০০ টাকা; সেখান থেকে চলতি দায় ১,০০,০০০ বাদ দিলে কার্যকরী মূলধন = ৩,০০,০০০ টাকা।",
        "তত্ত্ব: কার্যকরী মূলধন = চলতি সম্পদ − চলতি দায়। এটি প্রতিষ্ঠানের দৈনন্দিন পরিচালনার জন্য উপলব্ধ তহবিল নির্দেশ করে।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        6,
        2,
        "উদ্দীপকটি পড়ো: রহমান ট্রেডার্সের মুখ্য ব্যয় ২,০০,০০০ টাকা, কারখানা উপরিব্যয় ২৫,০০০ টাকা, প্রশাসনিক উপরিব্যয় ১০,০০০ টাকা, বিক্রয় উপরিব্যয় ৫,০০০ টাকা এবং মুনাফা বিক্রয়ের ২৫%। রহমান ট্রেডার্সের বিক্রয়ের পরিমাণ কত?",
        ["২,৪০,০০০ টাকা", "২,৫০,০০০ টাকা", "৩,০০,০০০ টাকা", "৩,২০,০০০ টাকা"],
        3,
        "শুধু সব ব্যয় যোগ করে ২,৪০,০০০ টাকা ধরলে তা মোট ব্যয়, বিক্রয় নয়। মোট ব্যয় = ২,০০,০০০ + ২৫,০০০ + ১০,০০০ + ৫,০০০ = ২,৪০,০০০ টাকা, যা বিক্রয়ের (১০০% − ২৫%) = ৭৫%। সুতরাং বিক্রয় = ২,৪০,০০০ ÷ ৭৫% = ৩,২০,০০০ টাকা।",
        "তত্ত্ব: বিক্রয় = মোট ব্যয় + মুনাফা। মুনাফা বিক্রয়ের ওপর শতকরা হারে দেওয়া থাকলে মোট ব্যয়কে (১০০ − মুনাফার হার) দিয়ে ভাগ করে বিক্রয় বের করতে হয়।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        5,
        1,
        "দায়-মালিকানা অনুপাত কোন ধরনের অনুপাত?",
        [
          "স্বচ্ছলতা অনুপাত",
          "তারল্য অনুপাত",
          "দক্ষতা অনুপাত",
          "মুনাফা অর্জন ক্ষমতার অনুপাত",
        ],
        0,
        "দায়-মালিকানা অনুপাত স্বল্পমেয়াদি তারল্য মাপে না। এটি মোট সম্পদে বাইরের পাওনাদার ও মালিকের অর্থের তুলনা করে — প্রতিষ্ঠান দীর্ঘমেয়াদে দায় পরিশোধে কতটা স্বচ্ছল, তা-ই এই অনুপাতের বিষয়।",
        "তত্ত্ব: দায়-মালিকানা অনুপাত = মোট দায় ÷ মালিকানা স্বত্ব। এটি স্বচ্ছলতা (Solvency) অনুপাতের অন্তর্ভুক্ত; অনুপাত বেশি হলে আর্থিক ঝুঁকি বেশি।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        3,
        0,
        "অধিহারে শেয়ার ইস্যুর ফলে— i. মোট সম্পদ বৃদ্ধি পায় ii. শেয়ার অধিহার বৃদ্ধি পায় iii. শেয়ার মূলধন বৃদ্ধি পায়; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "যেকোনো দুটি বেছে নিলে একটি বাদ পড়ে। অধিহারে ইস্যুতে নগদ অর্থ আসায় মোট সম্পদ বাড়ে, অভিহিত মূল্য অংশে শেয়ার মূলধন বাড়ে এবং অতিরিক্ত অংশ শেয়ার অধিহার হিসাবে জমা হয় — তিনটিই ঘটে।",
        "তত্ত্ব: অধিহারে শেয়ার ইস্যু — ব্যাংক হিসাব ডেবিট (মোট প্রাপ্ত অর্থ), শেয়ার মূলধন ক্রেডিট (অভিহিত মূল্য), শেয়ার অধিহার ক্রেডিট (অতিরিক্ত অর্থ)।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        8,
        0,
        "কখন এককপ্রতি স্থির ব্যয় বৃদ্ধি পায়?",
        [
          "যদি উৎপাদনের পরিমাণ হ্রাস পায়",
          "যদি বিক্রয়ের পরিমাণ বৃদ্ধি পায়",
          "যদি কাঁচামালের মূল্য বৃদ্ধি পায়",
          "যদি শ্রমের মূল্য বৃদ্ধি পায়",
        ],
        0,
        "মোট স্থির ব্যয় অপরিবর্তিত থাকে, তাই উৎপাদন কমলে এককপ্রতি ভাগ বাড়ে—কাঁচামাল বা শ্রমের মূল্য এতে প্রভাব ফেলে না।",
        "তত্ত্ব: স্থির ব্যয় মোট পরিমাণে অপরিবর্তিত থাকে, তাই উৎপাদন কমলে এককপ্রতি স্থির ব্যয় বাড়ে এবং উৎপাদন বাড়লে কমে।",
        "board:কুমিল্লা বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        8,
        2,
        "শাহীন লিমিটেডের স্থায়ী খরচ ১,৮০,০০০ টাকা, পরিবর্তনশীল ব্যয় এককপ্রতি ২০ টাকা এবং বিক্রয়মূল্য এককপ্রতি ৫০ টাকা। বছরে বিক্রয়ের পরিমাণ ১০,০০০ একক হলে কোম্পানির নিরাপত্তা প্রান্ত কত একক?",
        ["৪,০০০ একক", "৬,০০০ একক", "৯,০০০ একক", "১০,০০০ একক"],
        0,
        "সমচ্ছেদ বিন্দুকে বিক্রয় ধরে নিলে ভুল হবে, নিরাপত্তা প্রান্ত হলো বিক্রয় থেকে সমচ্ছেদ বিন্দু বাদ দিলে যা থাকে।",
        "তত্ত্ব: এককপ্রতি অবদান ৩০ টাকা, সমচ্ছেদ বিন্দু ৬,০০০ একক, তাই নিরাপত্তা প্রান্ত ১০,০০০ থেকে ৬,০০০ বাদ দিয়ে ৪,০০০ একক।",
        "board:কুমিল্লা বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        9,
        1,
        "নির্ধারিত কর্মঘণ্টার অতিরিক্ত কাজের জন্য প্রদত্ত পারিশ্রমিককে কী বলে?",
        ["মূল মজুরি", "ওভারটাইম", "বোনাস", "মহার্ঘ ভাতা"],
        1,
        "মূল মজুরি স্বাভাবিক সময়ের পারিশ্রমিক, আর বোনাস ও ভাতা অতিরিক্ত সময়ের পারিশ্রমিক নয়।",
        "তত্ত্ব: ওভারটাইম হলো নির্ধারিত সময়ের বাইরে কাজের জন্য সাধারণত বেশি হারে প্রদত্ত অতিরিক্ত মজুরি।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        2,
        "মজুরি বিবরণীতে কী কী দেখানো হয়?",
        [
          "শুধু মূল মজুরি",
          "মোট উপার্জন, কর্তন ও নিট মজুরি",
          "শুধু ওভারটাইম",
          "শুধু বোনাস",
        ],
        1,
        "মজুরি বিবরণী শুধু মূল মজুরির তালিকা নয়, এতে উপার্জন, কর্তন ও হাতে পাওয়া নিট মজুরি সবই থাকে।",
        "তত্ত্ব: মজুরি বিবরণীতে প্রত্যেক শ্রমিকের মোট উপার্জন থেকে কর্তন বাদ দিয়ে নিট প্রদেয় মজুরি নির্ণয় করা হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
    ],
  },
  {
    id: "fin1",
    title: "ফিন্যান্স, ব্যাংকিং ও বীমা ১ম পত্র",
    color: "#8a5a10",
    total: 54,
    chapters: [
      MCH(
        "অধ্যায় ১: অর্থায়নের সূচনা",
        "অর্থায়ন কী, আর্থিক ব্যবস্থাপকের কাজ কী এবং সম্পদ সর্বোচ্চকরণ কেন প্রধান লক্ষ্য।",
        [
          "সম্পদ সর্বোচ্চকরণ — ব্যবস্থাপকের লক্ষ্য",
          "অর্থায়নের কার্যাবলি",
          "আর্থিক ব্যবস্থাপকের ভূমিকা",
        ],
      ),
      MCH(
        "অধ্যায় ২: আর্থিক বাজার",
        "টাকা কোথা থেকে আসে-যায় — মুদ্রাবাজার, মূলধন বাজার ও আর্থিক প্রতিষ্ঠানের পুরো চিত্র।",
        [
          "মুদ্রাবাজার",
          "আর্থিক প্রতিষ্ঠান বনাম আর্থিক বাজার",
          "মূলধন বাজার ও স্টক এক্সচেঞ্জ",
        ],
      ),
      MCH(
        "অধ্যায় ৩: অর্থের সময়মূল্য",
        "ফিন্যান্সের সবচেয়ে গুরুত্বপূর্ণ অধ্যায় — আজকের টাকা আর ভবিষ্যতের টাকার মূল্য কেন আলাদা, ভবিষ্যৎ মূল্য ও বর্তমান মূল্যের সব অঙ্ক।",
        [
          "সময়মূল্যের ধারণা",
          "ভবিষ্যৎ মূল্য নির্ণয়",
          "বার্ষিক বৃত্তি (Annuity)",
        ],
      ),
      MCH(
        "অধ্যায় ৪: আর্থিক বিশ্লেষণ",
        "অনুপাত বিশ্লেষণ দিয়ে প্রতিষ্ঠানের তারল্য, দক্ষতা ও লাভজনকতা যাচাই।",
        [
          "অনুপাত বিশ্লেষণ",
          "তারল্য ও দক্ষতা অনুপাত",
          "আর্থিক বিবরণীর সীমাবদ্ধতা",
        ],
      ),
      MCH(
        "অধ্যায় ৫: স্বল্পমেয়াদি অর্থায়ন",
        "কার্যকরী মূলধন ও স্বল্পমেয়াদি তহবিলের উৎস — ব্যাংক ঋণ, বাণিজ্যিক পত্র ইত্যাদি।",
        [
          "কার্যকরী মূলধন",
          "স্বল্পমেয়াদি ঋণের উৎস",
          "বাণিজ্যিক পত্র ও ব্যাংক ঋণ",
        ],
      ),
      MCH(
        "অধ্যায় ৬: দীর্ঘমেয়াদি অর্থায়ন",
        "বন্ড, শেয়ার ও ডিবেঞ্চারের মাধ্যমে দীর্ঘমেয়াদি তহবিল সংগ্রহ।",
        ["বন্ড ও কুপন হার", "শেয়ার ও ডিবেঞ্চার", "দীর্ঘমেয়াদি ঋণ"],
      ),
      MCH(
        "অধ্যায় ৭: মূলধন ব্যয়",
        "ঋণ ও ইকুইটির ব্যয় এবং ভারিত গড় মূলধন ব্যয় (WACC) নির্ণয়।",
        ["ঋণের ব্যয়", "ইকুইটির ব্যয় ও CAPM", "ভারিত গড় মূলধন ব্যয় (WACC)"],
      ),
      MCH(
        "অধ্যায় ৮: মূলধন বাজেটিং ও বিনিয়োগ সিদ্ধান্ত",
        "বড় প্রকল্পে বিনিয়োগের সিদ্ধান্ত NPV, IRR ও পে-ব্যাক পদ্ধতিতে।",
        ["NPV দিয়ে সিদ্ধান্ত", "IRR দিয়ে সিদ্ধান্ত", "পে-ব্যাক পিরিয়ড"],
      ),
      MCH(
        "অধ্যায় ৯: ঝুঁকি ও মুনাফার হার",
        "বিনিয়োগে ঝুঁকি কীভাবে মাপা হয় — পরিমিত ব্যবধান, পোর্টফোলিও আর CAPM মডেলের অঙ্ক ও ধারণা।",
        [
          "পরিমিত ব্যবধান — ঝুঁকির মাপ",
          "পোর্টফোলিও ও বৈচিত্র্যায়ন",
          "CAPM ও বিটা",
        ],
      ),
    ],
    questions: [
      MQ(
        0,
        0,
        "আর্থিক ব্যবস্থাপকের প্রধান লক্ষ্য কোনটি?",
        [
          "শুধু মুনাফা সর্বোচ্চ করা",
          "শেয়ারহোল্ডারদের সম্পদ সর্বোচ্চ করা",
          "বিক্রয় সর্বোচ্চ করা",
          "ব্যয় সর্বনিম্ন রাখা",
        ],
        1,
        "শুধু মুনাফা সর্বোচ্চকরণে সময়মূল্য ও ঝুঁকি ধরা হয় না, আর হিসাবগত কৌশলে মুনাফা বাড়ানোও যায়। তাই আধুনিক অর্থায়নে লক্ষ্য হলো শেয়ারের বাজারমূল্য বাড়িয়ে সম্পদ সর্বোচ্চ করা।",
        "তত্ত্ব: সম্পদ সর্বোচ্চকরণ = প্রত্যাশিত আয় + সময়মূল্য + ঝুঁকি — তিনটিই বিবেচনা করে। এটিই মুনাফা সর্বোচ্চকরণের চেয়ে উন্নত লক্ষ্য।",
      ),
      MQ(
        1,
        0,
        "মুদ্রাবাজারে লেনদেন হয় কোন মেয়াদের সম্পদে?",
        [
          "দীর্ঘমেয়াদি",
          "স্বল্পমেয়াদি (১ বছর বা কম)",
          "মাঝারি মেয়াদি",
          "মেয়াদহীন",
        ],
        1,
        "মূলধন বাজারের সাথে গুলিয়ে ফেললে ভুল হবে — মুদ্রাবাজার শুধু স্বল্পমেয়াদি (সাধারণত ১ বছরের কম) আর্থিক সম্পদের বাজার, যেমন ট্রেজারি বিল।",
        "তত্ত্ব: মুদ্রাবাজার = স্বল্পমেয়াদি (ট্রেজারি বিল, বাণিজ্যিক পত্র)। মূলধন বাজার = দীর্ঘমেয়াদি (শেয়ার, বন্ড, ডিবেঞ্চার)।",
      ),
      MQ(
        1,
        1,
        "নিচের কোনটি আর্থিক প্রতিষ্ঠান নয়?",
        [
          "বাণিজ্যিক ব্যাংক",
          "বীমা কোম্পানি",
          "স্টক এক্সচেঞ্জ",
          "বিনিয়োগ ব্যাংক",
        ],
        2,
        "স্টক এক্সচেঞ্জ নিজে টাকা ধার দেয় বা জমা রাখে না — এটি একটি বাজার/মাধ্যম, যেখানে সিকিউরিটিজ কেনাবেচা হয়। বাকি তিনটিই সরাসরি আর্থিক সেবা দেয়।",
        "তত্ত্ব: আর্থিক প্রতিষ্ঠান তহবিল সংগ্রহ ও বিনিয়োগ করে; আর্থিক বাজার (স্টক এক্সচেঞ্জ) শুধু লেনদেনের প্ল্যাটফর্ম দেয়।",
      ),
      MQ(
        2,
        0,
        "অর্থের সময়মূল্যের মূল কারণ কোনটি?",
        [
          "মুদ্রাস্ফীতি একমাত্র কারণ",
          "আজকের টাকা বিনিয়োগ করে আয় করা যায়",
          "ভবিষ্যতে টাকার দরকার নেই",
          "ব্যাংক সুদ দেয় না",
        ],
        1,
        "মুদ্রাস্ফীতি একটি কারণ হলেও মূল কারণ সুযোগ-ব্যয় — আজ হাতে পাওয়া টাকা বিনিয়োগ করে সুদ/মুনাফা অর্জন করা যায়, তাই আজকের ১০০ টাকা ভবিষ্যতের ১০০ টাকার চেয়ে বেশি মূল্যবান।",
        "তত্ত্ব: ভবিষ্যৎ মূল্য FV = PV × (1+i)ⁿ। সময় ও সুদের হার যত বেশি, বর্তমান ও ভবিষ্যৎ মূল্যের পার্থক্য তত বেশি।",
      ),
      MQ(
        2,
        1,
        "১০% সুদে ১০,০০০ টাকার ২ বছরের ভবিষ্যৎ মূল্য কত?",
        ["১২,০০০ টাকা", "১২,১০০ টাকা", "১১,০০০ টাকা", "১২,২০০ টাকা"],
        1,
        "সরল সুদে হিসাব করলে ১২,০০০ পাওয়া যায়, কিন্তু সময়মূল্যে চক্রবৃদ্ধি সুদ ধরা হয় — দ্বিতীয় বছরে প্রথম বছরের সুদের ওপরও সুদ আসে।",
        "তত্ত্ব: FV = ১০,০০০ × (১.১০)² = ১০,০০০ × ১.২১ = ১২,১০০ টাকা। চক্রবৃদ্ধি সুদই অর্থের সময়মূল্যের ভিত্তি।",
      ),
      MQ(
        2,
        2,
        "বার্ষিক বৃত্তি (Annuity) বলতে বোঝায় —",
        [
          "একবারে প্রাপ্ত বড় অঙ্ক",
          "নির্দিষ্ট সময় ধরে সমান পরিমাণ অর্থের ধারা",
          "অনিয়মিত অর্থপ্রবাহ",
          "শুধু সুদের অর্থ",
        ],
        1,
        "একবারে পাওয়া বড় অঙ্ক হলো Lump Sum। প্রতি বছর সমান কিস্তি — যেমন ঋণের কিস্তি বা পেনশন — সেটিই Annuity।",
        "তত্ত্ব: মেয়াদের শুরুতে কিস্তি হলে Annuity Due, শেষে হলে Ordinary Annuity। কিস্তির হিসাব দুই ক্ষেত্রে আলাদা হয়।",
      ),
      MQ(
        5,
        0,
        "বন্ডের কুপন হার বলতে বোঝায় —",
        [
          "বন্ডের বাজারমূল্যের হার",
          "অভিহিত মূল্যের ওপর বার্ষিক সুদের হার",
          "পরিপক্বতার আয়ের হার",
          "ছাড়ের হার",
        ],
        1,
        "কুপন হার বাজারমূল্যের সাথে বদলায় না — বন্ড ইস্যুর সময়ই অভিহিত মূল্যের ওপর নির্ধারিত সুদের হারই কুপন হার।",
        "তত্ত্ব: বার্ষিক কুপন সুদ = অভিহিত মূল্য × কুপন হার। বাজার সুদের হার বাড়লে বন্ডের বাজারমূল্য কমে — এই বিপরীত সম্পর্কটি খুব গুরুত্বপূর্ণ।",
      ),
      MQ(
        7,
        0,
        "NPV ধনাত্মক হলে প্রকল্পটি —",
        [
          "বাতিল করা উচিত",
          "গ্রহণ করা উচিত",
          "আবার হিসাব করতে হবে",
          "ঝুঁকিমুক্ত ধরা হবে",
        ],
        1,
        "NPV ধনাত্মক মানে প্রকল্পের নগদ প্রবাহের বর্তমান মূল্য প্রাথমিক বিনিয়োগের চেয়ে বেশি — অর্থাৎ প্রকল্পটি প্রত্যাশিত হারের বেশি আয় দেবে ও সম্পদ বাড়াবে।",
        "তত্ত্ব: NPV = নগদ অন্তঃপ্রবাহের বর্তমান মূল্য − প্রাথমিক বিনিয়োগ। NPV > ০ গ্রহণ, NPV < ০ বাতিল, NPV = ০ উদাসীন।",
      ),
      MQ(
        7,
        1,
        "IRR হলো সেই বাট্টার হার, যেখানে —",
        [
          "NPV সর্বোচ্চ হয়",
          "NPV শূন্য হয়",
          "বিনিয়োগ শূন্য হয়",
          "নগদ প্রবাহ দ্বিগুণ হয়",
        ],
        1,
        "IRR প্রকল্পের নিজস্ব আয়ের হার — এই হারে বাট্টা করলে অন্তঃপ্রবাহের বর্তমান মূল্য ঠিক বিনিয়োগের সমান হয়, ফলে NPV শূন্য হয়।",
        "তত্ত্ব: সিদ্ধান্তের নিয়ম — IRR > মূলধন ব্যয় (প্রত্যাশিত হার) হলে প্রকল্প গ্রহণযোগ্য।",
      ),
      MQ(
        8,
        0,
        "ঝুঁকি পরিমাপের সবচেয়ে প্রচলিত মাপকাঠি কোনটি?",
        [
          "গড় আয়",
          "পরিমিত ব্যবধান (Standard Deviation)",
          "সর্বোচ্চ আয়",
          "মোট আয়",
        ],
        1,
        "গড় আয় শুধু কেন্দ্রীয় মান দেয়, ছড়িয়ে পড়ার মাত্রা বলে না। পরিমিত ব্যবধান প্রত্যাশিত আয় থেকে প্রকৃত আয় কতটা বিচ্যুত হতে পারে, তাই মাপে — এটাই ঝুঁকি।",
        "তত্ত্ব: পরিমিত ব্যবধান যত বেশি, ঝুঁকি তত বেশি। ভেদাংক (Coefficient of Variation) দিয়ে ভিন্ন আকারের বিনিয়োগের ঝুঁকির তুলনা করা যায়।",
      ),
      MQ(
        8,
        1,
        "পোর্টফোলিও গঠনের মূল সুবিধা কোনটি?",
        [
          "আয় দ্বিগুণ হয়",
          "বৈচিত্র্যায়নের মাধ্যমে ঝুঁকি কমানো যায়",
          "কোনো ঝুঁকিই থাকে না",
          "সব শেয়ারের দাম বাড়ে",
        ],
        1,
        "পোর্টফোলিও ঝুঁকি পুরোপুরি দূর করে না — একাধিক সম্পদে বিনিয়োগ ছড়িয়ে দিলে একটির খারাপ ফল অন্যটি দিয়ে পুষিয়ে যায়, ফলে অনিয়মতান্ত্রিক ঝুঁকি কমে।",
        "তত্ত্ব: বৈচিত্র্যায়নে অনিয়মতান্ত্রিক (কোম্পানি-নির্দিষ্ট) ঝুঁকি কমে, কিন্তু বাজার ঝুঁকি (নিয়মতান্ত্রিক) কমানো যায় না।",
      ),
      MQ(
        8,
        2,
        "CAPM মডেলে বিটা (β) কী নির্দেশ করে?",
        [
          "ঝুঁকিমুক্ত আয়ের হার",
          "বাজারের সাপেক্ষে সম্পদের ঝুঁকির সংবেদনশীলতা",
          "মোট বিনিয়োগের পরিমাণ",
          "লভ্যাংশের হার",
        ],
        1,
        "বিটা মোট ঝুঁকি নয় — বাজার সামগ্রিকভাবে নড়লে নির্দিষ্ট শেয়ার কতটা নড়ে, তার মাপই বিটা। β = ১ মানে বাজারের সমান ঝুঁকি।",
        "তত্ত্ব: CAPM সূত্র — প্রত্যাশিত আয় = ঝুঁকিমুক্ত হার + β × (বাজারের আয় − ঝুঁকিমুক্ত হার)। β > ১ হলে শেয়ারটি বাজারের চেয়ে ঝুঁকিপূর্ণ।",
      ),
      MQ(
        4,
        1,
        "মধ্যমেয়াদি অর্থায়নের মেয়াদকাল কত বছর?",
        ["৬–১০ বছর", "০–২ বছর", "১–৫ বছর", "৮–১০ বছর"],
        2,
        "১ বছরের কম হলে তা স্বল্পমেয়াদি, ৫ বছরের বেশি হলে দীর্ঘমেয়াদি। মাঝের ১–৫ বছর মেয়াদের তহবিলই মধ্যমেয়াদি অর্থায়ন (যেমন মেয়াদি ব্যাংক ঋণ, লিজ অর্থায়ন)।",
        "তত্ত্ব: মেয়াদভিত্তিক শ্রেণিবিভাগ — স্বল্পমেয়াদি ১ বছরের কম, মধ্যমেয়াদি ১–৫ বছর, দীর্ঘমেয়াদি ৫ বছরের বেশি।",
        "board:চট্টগ্রাম বোর্ড ২০১৬",
      ),
      MQ(
        5,
        2,
        "নিচের কোন ক্ষেত্রে দীর্ঘমেয়াদি অর্থায়ন ব্যবহার করা হয়?",
        [
          "যন্ত্রপাতি মেরামত",
          "কাঁচামাল ক্রয়",
          "মজুরি প্রদান",
          "সম্পত্তি প্রতিস্থাপন",
        ],
        3,
        "কাঁচামাল, মজুরি ও মেরামত চলতি ধরনের খরচ — এগুলো স্বল্পমেয়াদি উৎস থেকে মেটানো হয়। স্থায়ী সম্পত্তি কেনা বা প্রতিস্থাপনের মতো দীর্ঘদিন সুবিধা পাওয়া যায় এমন কাজেই দীর্ঘমেয়াদি অর্থায়ন প্রয়োজন।",
        "তত্ত্ব: মিলকরণ নীতি — স্থায়ী সম্পদের অর্থায়ন দীর্ঘমেয়াদি উৎস থেকে এবং চলতি সম্পদের অর্থায়ন স্বল্পমেয়াদি উৎস থেকে করা উচিত।",
        "board:চট্টগ্রাম বোর্ড ২০১৬",
      ),
      MQ(
        7,
        0,
        "উদ্দীপকটি পড়ো: মুন কোং ১,২০,০০০ টাকা ব্যয়ে একটি মেশিন ক্রয় করে এবং এর সংস্থাপন ব্যয় ৩০,০০০ টাকা। মেশিনটির আয়ুষ্কাল ৫ বছর এবং ভগ্নাবশেষ মূল্য ১০,০০০ টাকা। মেশিনটির বাৎসরিক অবচয় কত হবে?",
        ["২৪,০০০ টাকা", "২৮,০০০ টাকা", "৩০,০০০ টাকা", "৩২,০০০ টাকা"],
        1,
        "সংস্থাপন ব্যয় মেশিনের মোট মূল্যের অংশ। মোট মূল্য = ১,২০,০০০ + ৩০,০০০ = ১,৫০,০০০ টাকা। অবচয়যোগ্য মূল্য = ১,৫০,০০০ − ১০,০০০ = ১,৪০,০০০ টাকা। সরলরৈখিক পদ্ধতিতে বার্ষিক অবচয় = ১,৪০,০০০ ÷ ৫ = ২৮,০০০ টাকা।",
        "তত্ত্ব: সরলরৈখিক অবচয় = (ক্রয়মূল্য + সংস্থাপন ব্যয় − ভগ্নাবশেষ মূল্য) ÷ আয়ুষ্কাল। মূলধন বাজেটিংয়ের হিসাবে অবচয় একটি গুরুত্বপূর্ণ অ-নগদ ব্যয়।",
        "board:চট্টগ্রাম বোর্ড ২০১৬",
      ),
      MQ(
        1,
        0,
        "বাংলাদেশ ব্যাংক কার পক্ষে ট্রেজারি বন্ড ইস্যু করে?",
        ["বাণিজ্যিক ব্যাংক", "সরকার", "কোম্পানি", "সিটি কর্পোরেশন"],
        1,
        "ট্রেজারি বন্ড সরকারের ঋণের দলিল — সরকারের পক্ষে কেন্দ্রীয় ব্যাংক (বাংলাদেশ ব্যাংক) এটি ইস্যু ও পরিচালনা করে। বাণিজ্যিক ব্যাংক বা কোম্পানি এতে বিনিয়োগকারী মাত্র।",
        "তত্ত্ব: ট্রেজারি বিল ও বন্ড মুদ্রাবাজারের হাতিয়ার। সরকারের ঋণ ব্যবস্থাপনায় কেন্দ্রীয় ব্যাংক সরকারের ব্যাংকার হিসেবে কাজ করে।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ১ম পত্র)",
      ),
      MQ(
        7,
        1,
        "কোনো প্রকল্পের IRR = ১৪% হলে, ওই ১৪% হারেই বাট্টা করে হিসাব করলে প্রকল্পটির NPV কত হবে?",
        ["২০,০০০ টাকা", "৪০,০০০ টাকা", "০ (শূন্য)", "১৪,০০০ টাকা"],
        2,
        "IRR-এর সংজ্ঞাই হলো সেই বাট্টার হার, যেখানে NPV শূন্য হয়। তাই বাট্টার হার IRR-এর সমান (১৪%) নিলে নগদ প্রবাহের বর্তমান মূল্য ঠিক প্রাথমিক বিনিয়োগের সমান হবে এবং NPV = ০ হবে।",
        "তত্ত্ব: IRR > মূলধন ব্যয় হলে NPV ধনাত্মক (প্রকল্প গ্রহণযোগ্য); IRR = মূলধন ব্যয় হলে NPV = ০।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ১ম পত্র)",
      ),
      MQ(
        7,
        0,
        "মূলধন বাজেটিং কোন ধরনের বিনিয়োগ সিদ্ধান্তের সঙ্গে জড়িত?",
        [
          "স্বল্পমেয়াদি",
          "দীর্ঘমেয়াদি",
          "মধ্যমেয়াদি",
          "স্বল্প ও দীর্ঘমেয়াদি",
        ],
        1,
        "মূলধন বাজেটিং দিয়ে যন্ত্রপাতি ও কারখানার মতো স্থায়ী সম্পদে বড় বিনিয়োগের সিদ্ধান্ত নেওয়া হয়, যার সুবিধা অনেক বছর ধরে পাওয়া যায় — অর্থাৎ এটি দীর্ঘমেয়াদি বিনিয়োগ সিদ্ধান্ত। চলতি মূলধন সংক্রান্ত সিদ্ধান্ত স্বল্পমেয়াদি।",
        "তত্ত্ব: মূলধন বাজেটিংয়ের কৌশল — NPV, IRR, পে-ব্যাক পিরিয়ড ও গড় মুনাফার হার (ARR)।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ১ম পত্র)",
      ),
      MQ(
        2,
        2,
        "মি. রকিব অগ্রণী ব্যাংক থেকে ঋণ নিয়ে আগামী ৫ বছরে প্রতি বছরের শুরুতে ১০,০০০ টাকা করে পরিশোধ করবেন। সুদের হার ১০% হলে তিনি কত টাকা ঋণ নিয়েছিলেন?",
        ["৪১,৭০০ টাকা", "৫০,০০০ টাকা", "৩২,২২২ টাকা", "৭৬,৯৯০ টাকা"],
        0,
        "৫ কিস্তির যোগফল ৫০,০০০ টাকা ঋণের পরিমাণ নয় — টাকার সময়মূল্য অনুযায়ী ভবিষ্যতের কিস্তিগুলোর বর্তমান মূল্য যোগ করতে হবে। বছরের শুরুতে কিস্তি বলে এটি অগ্রিম বার্ষিক বৃত্তি: ১০,০০০ × ৩.৭৯০৮ × ১.১ ≈ ৪১,৭০০ টাকা।",
        "তত্ত্ব: অগ্রিম বার্ষিক বৃত্তির (Annuity Due) বর্তমান মূল্য = কিস্তি × সাধারণ বৃত্তির বর্তমান মূল্য গুণক × (১ + সুদের হার)। ঋণের পরিমাণই কিস্তিগুলোর বর্তমান মূল্যের সমষ্টি।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        2,
        "মি. রকিব কর্তৃক প্রদত্ত কিস্তি কী ধরনের?",
        [
          "সাধারণ বার্ষিক কিস্তি",
          "নগদ বার্ষিক কিস্তি",
          "অগ্রিম বার্ষিক কিস্তি",
          "অনগ্রিম বার্ষিক কিস্তি",
        ],
        2,
        "কিস্তি বছরের শেষে দিলে তা সাধারণ বৃত্তি হতো। রকিব প্রতি বছরের শুরুতে পরিশোধ করেন — মেয়াদের শুরুতে কিস্তি দেওয়াই অগ্রিম বার্ষিক বৃত্তির (Annuity Due) লক্ষণ।",
        "তত্ত্ব: কিস্তির সময়ই বৃত্তির ধরন নির্ধারণ করে — প্রতি মেয়াদের শুরুতে কিস্তি হলে অগ্রিম বার্ষিক বৃত্তি, শেষে হলে সাধারণ বার্ষিক বৃত্তি।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        1,
        "চক্রবৃদ্ধিকরণের ক্ষেত্রে প্রথম বছরের সুদাসল দ্বিতীয় বছরের কী হিসেবে গণ্য হবে?",
        ["সুদ", "আসল", "মুনাফা", "ক্ষতি"],
        1,
        "চক্রবৃদ্ধিতে সুদ আলাদা থাকে না — প্রথম বছরের সুদ আসলের সাথে যোগ হয়ে যায়। তাই দ্বিতীয় বছরে পুরো সুদাসলের ওপরই সুদ হিসাব হয়।",
        "তত্ত্ব: চক্রবৃদ্ধি সুদে প্রতি মেয়াদ শেষে সুদ আসলে রূপান্তরিত হয় এবং পরের মেয়াদে আসল ও জমা সুদের ওপর সুদ ধার্য হয় — এজন্যই চক্রবৃদ্ধিতে অর্থ সরল সুদের চেয়ে দ্রুত বাড়ে।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        1,
        "মার্চ ১ তারিখে মি. সোহেল ২/১০ নিট শর্তে ৪০,০০০ টাকার পণ্য ক্রয় করেন; মার্চ ৬ তারিখে মূল্য পরিশোধ করেন। তিনি কত টাকা পরিশোধ করবেন?",
        ["৩৯,২০০ টাকা", "৪০,২০০ টাকা", "৪০,০০০ টাকা", "৫০,০০০ টাকা"],
        0,
        "পুরো ৪০,০০০ টাকা দিতে হবে না — মার্চ ৬ অর্থাৎ ১০ দিনের মধ্যেই পরিশোধ করায় তিনি ২% বাণিজ্যিক বাট্টা পাবেন: ৪০,০০০ × ৯৮% = ৩৯,২০০ টাকা।",
        "তত্ত্ব: ২/১০ নিট শর্ত মানে ১০ দিনের মধ্যে পরিশোধে ২% নগদ বাট্টা, অন্যথায় পুরো টাকা নির্ধারিত মেয়াদে পরিশোধযোগ্য। বাট্টার সময়সীমা পার হলে পুরো মূল্যই দিতে হতো।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        1,
        "মি. সোহেল ২/১০ নিট শর্তে ৪০,০০০ টাকার পণ্য কিনে ১০ দিনের মধ্যে মূল্য পরিশোধ করলে কত টাকা বাট্টা পাবেন?",
        ["৬০০ টাকা", "৭০০ টাকা", "৮০০ টাকা", "৯০০ টাকা"],
        2,
        "বাট্টা হিসাব হয় মোট ক্রয়মূল্যের ওপর শর্তের হার দিয়ে: ৪০,০০০ × ২% = ৮০০ টাকা। পরিশোধযোগ্য টাকা থেকে বাট্টা আলাদা করে চাইলে এই অঙ্কটিই বের করতে হয়।",
        "তত্ত্ব: নগদ বাট্টা = ক্রয়মূল্য × বাট্টার হার। ২/১০ শর্তে বাট্টা ২%; দেরিতে পরিশোধ করলে এই বাট্টা পাওয়া যায় না।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        1,
        "আজমল সোনালী ব্যাংক থেকে ৬ মাসের জন্য ঋণ গ্রহণ করলেন। এটি কোন ধরনের অর্থায়ন?",
        ["স্বল্পমেয়াদি", "দীর্ঘমেয়াদি", "মধ্যমেয়াদি", "স্থায়ী"],
        0,
        "৬ মাস এক বছরের কম — মেয়াদ দিয়েই অর্থায়নের ধরন ঠিক হয়। ব্যাংক ঋণ হলেও মেয়াদ ১ বছরের কম হলে তা স্বল্পমেয়াদি অর্থায়ন।",
        "তত্ত্ব: মেয়াদভিত্তিক শ্রেণিবিভাগ — ১ বছরের কম মেয়াদ স্বল্পমেয়াদি, ১–৫ বছর মধ্যমেয়াদি, ৫ বছরের বেশি দীর্ঘমেয়াদি অর্থায়ন।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        5,
        2,
        "দীর্ঘমেয়াদি অর্থায়নের মেয়াদ সর্বনিম্ন কত বছর?",
        ["৪ বছর", "৫ বছর", "৮ বছর", "১০ বছর"],
        1,
        "দীর্ঘমেয়াদি অর্থায়ন ৫ বছরের বেশি মেয়াদের তহবিলকে বোঝায় — তাই এর শুরু ৫ বছর থেকেই ধরা হয়। এর কম মেয়াদ হলে তা মধ্যমেয়াদি হয়ে যায়।",
        "তত্ত্ব: অর্থায়নের মেয়াদভিত্তিক সীমা — স্বল্পমেয়াদি ১ বছরের কম, মধ্যমেয়াদি ১–৫ বছর, দীর্ঘমেয়াদি ৫ বছরের বেশি। স্থায়ী সম্পত্তির অর্থায়ন সাধারণত দীর্ঘমেয়াদি উৎস থেকেই করা হয়।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        5,
        2,
        "নতুন পণ্য উৎপাদনের জন্য দীর্ঘমেয়াদি অর্থসংস্থান করবেন কেন?",
        [
          "অফিসের আসবাবপত্র ক্রয়ের জন্য",
          "ভূমি ও যন্ত্রপাতি ক্রয়ের জন্য",
          "বিজ্ঞাপন প্রচারের জন্য",
          "বেতন প্রদানের জন্য",
        ],
        1,
        "বিজ্ঞাপন ও বেতন চলতি খরচ — সেগুলোর জন্য দীর্ঘমেয়াদি তহবিল লাগে না। নতুন পণ্য উৎপাদনে ভূমি ও যন্ত্রপাতির মতো স্থায়ী সম্পত্তি কিনতে হয়, যার সুবিধা অনেক বছর পাওয়া যায় — তাই দীর্ঘমেয়াদি অর্থসংস্থান প্রয়োজন।",
        "তত্ত্ব: মিলকরণ নীতি অনুযায়ী স্থায়ী সম্পত্তির অর্থায়ন দীর্ঘমেয়াদি উৎস থেকে এবং চলতি ব্যয়ের অর্থায়ন স্বল্পমেয়াদি উৎস থেকে করা উচিত।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        1,
        "ফার্মের স্থায়ী সম্পত্তি অর্জন ও বিনিয়োগের উদ্দেশ্যে সংগৃহীত অর্থায়ন হয়ে থাকে —",
        [
          "স্বল্পমেয়াদি উৎস হতে",
          "মধ্যমেয়াদি উৎস হতে",
          "দীর্ঘমেয়াদি উৎস হতে",
          "চলতি মূলধন হতে",
        ],
        2,
        "চলতি মূলধন দৈনন্দিন কারবারের জন্য, স্থায়ী সম্পত্তির জন্য নয়। স্থায়ী সম্পত্তি থেকে সুবিধা অনেক বছর ধরে পাওয়া যায়, তাই তার অর্থায়নও দীর্ঘমেয়াদি উৎস (শেয়ার, বন্ড, দীর্ঘমেয়াদি ঋণ) থেকে সংগ্রহ করা হয়।",
        "তত্ত্ব: অর্থায়নের উৎস সম্পদের আয়ুষ্কালের সাথে মেলাতে হয় — দীর্ঘজীবী সম্পদে দীর্ঘমেয়াদি তহবিল বিনিয়োগ করলেই পরিশোধের চাপ ও ঝুঁকি ভারসাম্যে থাকে।",
        "model:মডেল টেস্ট — কুমিল্লা সরকারি মহিলা কলেজ টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        1,
        "বাট্টাকরণের বিপরীত পদ্ধতি কোনটি?",
        ["অবমূল্যায়ন", "বার্ষিকীকরণ", "চক্রবৃদ্ধিকরণ", "মূল্যায়ন"],
        2,
        "বাট্টাকরণে ভবিষ্যৎ মূল্য থেকে বর্তমান মূল্য বের করা হয়। এর ঠিক উল্টো কাজ — বর্তমান মূল্য থেকে ভবিষ্যৎ মূল্য বের করা — হলো চক্রবৃদ্ধিকরণ। বার্ষিকীকরণ হলো বার্ষিক বৃত্তি সংক্রান্ত হিসাব, বিপরীত পদ্ধতি নয়।",
        "তত্ত্ব: চক্রবৃদ্ধিকরণ: FV = PV(1+i)ⁿ; বাট্টাকরণ: PV = FV ÷ (1+i)ⁿ। দুটি প্রক্রিয়া একে অপরের বিপরীত।",
        "board:বরিশাল বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        2,
        0,
        "ব্যাংকে ৯,০০০ টাকা ৯ বছরে দ্বিগুণ হলে ‘বিধি-৭২’ অনুসারে সুদের হার কত?",
        ["৫%", "৮%", "৯%", "১০%"],
        1,
        "বিধি-৭২ অনুযায়ী সুদের হার = ৭২ ÷ দ্বিগুণ হওয়ার বছর = ৭২ ÷ ৯ = ৮%। টাকার পরিমাণ (৯,০০০) এখানে অপ্রাসঙ্গিক — হার বের করতে শুধু সময়ই লাগে।",
        "তত্ত্ব: বিধি-৭২: টাকা দ্বিগুণ হওয়ার সময় (বছর) ≈ ৭২ ÷ সুদের হার; সুদের হার ≈ ৭২ ÷ বছর। এটি চক্রবৃদ্ধি সুদের দ্রুত হিসাবের কৌশল।",
        "board:যশোর বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        1,
        "জনাব বসির আহমেদ ৫ লক্ষ টাকা দিয়ে করতোয়া লি.-এর একটি সিকিউরিটি ক্রয় করলেন। তাঁর প্রতি বছরের আয় প্রাপ্তির হার নির্দিষ্ট, কোম্পানির সিদ্ধান্ত গ্রহণে তাঁর অংশগ্রহণের অধিকার নেই এবং ৫ বছর পর তিনি বিনিয়োগকৃত অর্থ ফেরত পাবেন। তিনি কোন সিকিউরিটি ক্রয় করেছেন?",
        ["সাধারণ শেয়ার", "অগ্রাধিকার শেয়ার", "ডিবেঞ্চার", "বোনাস শেয়ার"],
        2,
        "নির্দিষ্ট হারে আয়, ভোটাধিকার নেই, আর মেয়াদ শেষে অর্থ ফেরত — এগুলো ঋণপত্রের বৈশিষ্ট্য। শেয়ারে আয়ের হার নির্দিষ্ট থাকে না এবং অর্থও ফেরত পাওয়া যায় না। তাই এটি ডিবেঞ্চার।",
        "তত্ত্ব: ডিবেঞ্চার = কোম্পানির ঋণের স্বীকৃতিপত্র; ধারক পাওনাদার, নির্দিষ্ট সুদ পায়, ভোটাধিকার থাকে না, মেয়াদ শেষে মূল অর্থ ফেরত পায়।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        2,
        "মূলধন বাজেটিং-এর কোন পদ্ধতিতে অর্থের সময়মূল্য বিবেচনা করা হয় না?",
        [
          "নিট বর্তমান মূল্য (NPV)",
          "অভ্যন্তরীণ আয়ের হার (IRR)",
          "পে-ব্যাক পিরিয়ড",
          "লাভজনকতা সূচক (PI)",
        ],
        2,
        "NPV, IRR ও PI — তিনটিতেই ভবিষ্যৎ নগদ প্রবাহকে বাট্টা করে বর্তমান মূল্যে আনা হয়। কিন্তু পে-ব্যাক পিরিয়ডে শুধু দেখা হয় কত বছরে বিনিয়োগ ফেরত আসে — টাকার সময়মূল্য ধরা হয় না, এটাই এর প্রধান সীমাবদ্ধতা।",
        "তত্ত্ব: পে-ব্যাক পিরিয়ড = প্রাথমিক বিনিয়োগ ÷ বার্ষিক নগদ আন্তঃপ্রবাহ। সময়মূল্য উপেক্ষা করায় এটি সনাতন পদ্ধতি; NPV/IRR আধুনিক (বাট্টাকৃত) পদ্ধতি।",
        "board:বরিশাল বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        0,
        "অধিক তারল্য (অতিরিক্ত নগদ ও চলতি সম্পদ) হাতে রাখলে ব্যবসায়ে কী ঘটে?",
        [
          "মুনাফা বেড়ে যায়",
          "মুনাফা কমে যায়",
          "ঝুঁকি বেড়ে যায়",
          "বিক্রয় বেড়ে যায়",
        ],
        1,
        "অতিরিক্ত নগদ অলস পড়ে থাকে — তা বিনিয়োগ করে আয় করা যায় না, ফলে মুনাফা কমে। তারল্য বেশি হলে ঝুঁকি বরং কমে, কিন্তু লাভজনকতা ক্ষতিগ্রস্ত হয়।",
        "তত্ত্ব: তারল্য ও লাভজনকতার মধ্যে বিপরীত সম্পর্ক থাকে — কার্যকরী মূলধন ব্যবস্থাপনায় দুটোর ভারসাম্য রাখতে হয়। অতিরিক্ত তারল্য = নিরাপত্তা বেশি, মুনাফা কম।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        6,
        0,
        "কর-পরবর্তী ঋণের ব্যয় নির্ণয়ের সূত্র কোনটি?",
        ["Kd(1 − T)", "Kd × T", "Kd + T", "Kd ÷ (1 − T)"],
        0,
        "ঋণের সুদ কর ছাড় পায় — সুদ খরচ দেখালে করযোগ্য আয় কমে, তাই প্রকৃত ব্যয় হয় সুদের হার থেকে কর সাশ্রয়ের অংশ বাদ দিয়ে: Kd(1 − T)। T দিয়ে গুণ করলে শুধু কর সাশ্রয়টাই পাওয়া যাবে, ব্যয় নয়।",
        "তত্ত্ব: কর-পরবর্তী ঋণের ব্যয় = সুদের হার × (1 − করের হার)। সুদের কর-ছাড় (tax shield) থাকায় ঋণ তুলনামূলক সস্তা অর্থায়ন।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        6,
        1,
        "CAPM অনুযায়ী ইকুইটির ব্যয় (Ke) নির্ণয়ের সূত্র কোনটি?",
        [
          "Ke = ঝুঁকিমুক্ত হার + বিটা × (বাজার আয়ের হার − ঝুঁকিমুক্ত হার)",
          "Ke = লভ্যাংশ ÷ শেয়ারের বাজারমূল্য",
          "Ke = ঝুঁকিমুক্ত হার × বিটা",
          "Ke = বাজার আয়ের হার − বিটা",
        ],
        0,
        "CAPM-এ বিনিয়োগকারী ঝুঁকিমুক্ত আয়ের ওপর বাজার ঝুঁকির প্রিমিয়াম দাবি করে, আর সেই প্রিমিয়াম বিটা দিয়ে সমন্বয় করা হয়। লভ্যাংশ ÷ মূল্য হলো লভ্যাংশ মূল্যায়ন মডেলের সূত্র, CAPM নয়।",
        "তত্ত্ব: CAPM: Ke = Rf + β(Rm − Rf)। বিটা যত বেশি, পদ্ধতিগত ঝুঁকি তত বেশি, ফলে প্রত্যাশিত আয়/ইকুইটির ব্যয়ও তত বেশি।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        2,
        "ব্যবসায়ের সামাজিক দায়বদ্ধতা হলো— i. মানসম্মত পণ্য সরবরাহ ii. পরিকল্পনা প্রণয়ন iii. নিয়মিত লভ্যাংশ প্রদান; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        1,
        "পরিকল্পনা প্রণয়ন ব্যবস্থাপনার অভ্যন্তরীণ কাজ — সমাজের প্রতি দায়বদ্ধতা নয়। ভোক্তাদের মানসম্মত পণ্য দেওয়া সমাজের প্রতি, আর শেয়ারহোল্ডারদের নিয়মিত লভ্যাংশ দেওয়া মালিকপক্ষের প্রতি দায়বদ্ধতা।",
        "তত্ত্ব: ব্যবসায়ের সামাজিক দায়বদ্ধতার পক্ষসমূহ — ভোক্তা (মানসম্মত পণ্য ও ন্যায্য দাম), মালিক (ন্যায্য লভ্যাংশ), সরকার (কর প্রদান), সমাজ (পরিবেশ রক্ষা)।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        2,
        "দীর্ঘমেয়াদি অর্থায়নের হাতিয়ার কোনটি?",
        ["বাণিজ্যিক পত্র", "স্টক (শেয়ার)", "প্রত্যয়পত্র", "ব্যবসায় ঋণ"],
        1,
        "বাণিজ্যিক পত্র, প্রত্যয়পত্র ও ব্যবসায় ঋণ — তিনটিই স্বল্পমেয়াদি উৎস। শেয়ার (স্টক) ইস্যু করে সংগৃহীত মূলধন ফেরত দিতে হয় না, তাই এটি দীর্ঘমেয়াদি (স্থায়ী) অর্থায়নের প্রধান হাতিয়ার এবং মূলধন বাজারে লেনদেন হয়।",
        "তত্ত্ব: মূলধন বাজারের হাতিয়ার — শেয়ার ও বন্ড; মুদ্রাবাজারের হাতিয়ার — বাণিজ্যিক পত্র, ট্রেজারি বিল, প্রত্যয়পত্র। মেয়াদ দিয়েই বাজার দুটি আলাদা করা হয়।",
        "board:বরিশাল বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        3,
        0,
        "অনুপাত বিশ্লেষণের মাধ্যমে যাচাই করা হয় কারবারের— i. দক্ষতা ii. সচ্ছলতা iii. মুনাফা অর্জন ক্ষমতা। নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "তুমি যদি শুধু একটি বা দুটি দিক বেছে নাও, তাহলে ভুল করবে — অনুপাত বিশ্লেষণ দিয়ে কারবারের দক্ষতা, সচ্ছলতা ও মুনাফা অর্জন ক্ষমতা — তিনটিই যাচাই করা যায়, তাই কোনো একটিকে বাদ দেওয়া যায় না।",
        "তত্ত্ব: অনুপাত বিশ্লেষণ হলো আর্থিক বিবরণীর দুটি উপাদানের মধ্যে সম্পর্ক নির্ণয় করে কারবারের দক্ষতা, সচ্ছলতা ও মুনাফা অর্জন ক্ষমতা মূল্যায়নের পদ্ধতি।",
        "model:StudyClub — অনুপাত বিশ্লেষণ প্রশ্নব্যাংক",
      ),
      MQ(
        3,
        1,
        "ত্বরিত অনুপাত নিম্নের কোন শ্রেণির অন্তর্ভুক্ত?",
        [
          "মুনাফার্জন অনুপাত",
          "কর্মকাণ্ড অনুপাত",
          "তারল্য অনুপাত",
          "সচ্ছলতা অনুপাত",
        ],
        2,
        "তুমি যদি মুনাফার্জন বা সচ্ছলতা অনুপাত বেছে নাও, তাহলে ভুল করবে — ত্বরিত অনুপাত মুনাফা মাপে না, আবার দীর্ঘমেয়াদি দায় পরিশোধের ক্ষমতাও মাপে না; এটি স্বল্পমেয়াদি দায় পরিশোধের ক্ষমতা মাপে।",
        "তত্ত্ব: ত্বরিত অনুপাত = (চলতি সম্পদ − মজুদ পণ্য − অগ্রিম খরচ) ÷ চলতি দায়; এটি একটি তারল্য অনুপাত, যা প্রতিষ্ঠানের তাৎক্ষণিক দায় পরিশোধের ক্ষমতা পরিমাপ করে।",
        "model:SATT Academy — ত্বরিত অনুপাত প্রশ্ন",
      ),
      MQ(
        3,
        2,
        "অনুপাত বিশ্লেষণের একটি সীমাবদ্ধতা কোনটি?",
        [
          "মূল্যস্তরের পরিবর্তন উপেক্ষা করা হয়",
          "তুলনামূলক বিশ্লেষণ করা সম্ভব হয়",
          "সমস্যাযুক্ত ক্ষেত্র চিহ্নিত করা যায়",
          "সিদ্ধান্ত গ্রহণে সহায়তা করে",
        ],
        0,
        "তুমি যদি তুলনামূলক বিশ্লেষণ বা সমস্যা চিহ্নিত করাকে বেছে নাও, তাহলে ভুল করবে — এগুলো অনুপাত বিশ্লেষণের সুবিধা, সীমাবদ্ধতা নয়; সীমাবদ্ধতা হলো এটি মূল্যস্তরের পরিবর্তন বা মুদ্রাস্ফীতিকে হিসাবে নেয় না।",
        "তত্ত্ব: আর্থিক বিবরণী ঐতিহাসিক ব্যয়ে তৈরি হয়, তাই মূল্যস্তরের পরিবর্তন উপেক্ষিত হয়; এছাড়া ভিন্ন হিসাবরক্ষণ পদ্ধতি ও অ-আর্থিক বিষয় অনুপাত বিশ্লেষণের সীমাবদ্ধতা।",
        "model:Prepp — অনুপাত বিশ্লেষণের সীমাবদ্ধতা প্রশ্ন (পাঠ্যবইয়ের ভাষায় সাজানো)",
      ),
      MQ(
        4,
        2,
        "স্বল্পমেয়াদি জামানতবিহীন অঙ্গীকারপত্র কী?",
        ["বাণিজ্যিক পত্র", "বাণিজ্যিক বিল", "বিনিময় বিল", "ট্রেজারি বিল"],
        0,
        "তুমি যদি ট্রেজারি বিল বেছে নাও, তাহলে ভুল করবে — ট্রেজারি বিল সরকার ইস্যু করে, কোনো কোম্পানি নয়; আর বাণিজ্যিক বিল ও বিনিময় বিল পণ্য ক্রয়-বিক্রয়ের সঙ্গে জড়িত আদেশপত্র, জামানতবিহীন অঙ্গীকারপত্র নয়।",
        "তত্ত্ব: বাণিজ্যিক পত্র (Commercial Paper) হলো উচ্চ ঋণযোগ্যতাসম্পন্ন কোম্পানির ইস্যুকৃত স্বল্পমেয়াদি (সাধারণত এক বছরের কম), জামানতবিহীন ও হস্তান্তরযোগ্য অঙ্গীকারপত্র।",
        "model:SATT Academy — বাণিজ্যিক পত্র প্রশ্ন",
      ),
      MQ(
        4,
        2,
        "একটি প্রতিষ্ঠান ১০% সুদে ব্যাংক থেকে ১,০০,০০০ টাকা ঋণ নিল। ব্যাংক শর্ত দিল ঋণের ২০% ক্ষতিপূরণ জের হিসেবে ব্যাংকে জমা রাখতে হবে। ঋণের কার্যকর ব্যয় কত?",
        ["১০%", "১১%", "১২.৫%", "১৫%"],
        2,
        "তুমি যদি ১০% বেছে নাও, তাহলে ভুল করবে — পুরো ১,০০,০০০ টাকার ওপর সুদ দিতে হলেও তুমি ব্যবহার করতে পারছ মাত্র ৮০,০০০ টাকা, তাই কার্যকর ব্যয় ঘোষিত সুদের হারের চেয়ে বেশি হয়।",
        "তত্ত্ব: ক্ষতিপূরণ জের থাকলে কার্যকর সুদের হার = ঘোষিত হার ÷ (১ − ক্ষতিপূরণ জেরের হার) = ১০% ÷ (১ − ০.২০) = ১০% ÷ ০.৮০ = ১২.৫%।",
        "model:Pearson — ক্ষতিপূরণ জের ও ব্যাংক ঋণের কার্যকর ব্যয় (পাঠ্যবইয়ের ভাষায় সাজানো)",
      ),
      MQ(
        6,
        2,
        "উদ্দীপকটি পড়ো: ভেনাস লি.-এর মূলধনের উৎসসমূহ — বন্ড ৬,০০,০০০ টাকা, ব্যয় ১৪%; অগ্রাধিকার শেয়ার ২,০০,০০০ টাকা, ব্যয় ১০%; সাধারণ শেয়ার ১০,০০,০০০ টাকা, ব্যয় ১২%; সংরক্ষিত আয় ২,০০,০০০ টাকা, ব্যয় ১২%। কর্পোরেট করের হার ৩০% এবং ব্যক্তিগত করের হার ১৫%। ভেনাস লি.-এর ভারিত গড় মূলধন ব্যয় (WACC) কত?",
        ["১০.৯৬%", "১১.১৪%", "১২.০০%", "১৩.২০%"],
        0,
        "তুমি যদি কর সমন্বয় না করে সরাসরি ১৪% দিয়ে হিসাব করো, তাহলে ভুল করবে — বন্ডের সুদ কর-ছাড়যোগ্য বলে কর-পরবর্তী ব্যয় ৯.৮% নিতে হয়, আর সংরক্ষিত আয়ের ব্যয়ে ব্যক্তিগত কর বাদ দিয়ে ১০.২০% নিতে হয়; সব উৎসের ভারিত গড় নিলেই সঠিক WACC পাওয়া যায়।",
        "তত্ত্ব: WACC = Σ(উৎসের ভার × উৎসের ব্যয়); কর-পরবর্তী বন্ড ব্যয় = ১৪% × (১ − ০.৩০) = ৯.৮০%, সংরক্ষিত আয়ের ব্যয় = ১২% × (১ − ০.১৫) = ১০.২০%; মোট মূলধন ২০,০০,০০০ টাকা, তাই WACC = (০.৩০ × ৯.৮০%) + (০.১০ × ১০%) + (০.৫০ × ১২%) + (০.১০ × ১০.২০%) = ২.৯৪% + ১% + ৬% + ১.০২% = ১০.৯৬%।",
        "board:সিলেট বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        6,
        2,
        "উদ্দীপকটি পড়ো: ভেনাস লি.-এর মূলধনের উৎসসমূহ — বন্ড ৬,০০,০০০ টাকা, ব্যয় ১৪%; অগ্রাধিকার শেয়ার ২,০০,০০০ টাকা, ব্যয় ১০%; সাধারণ শেয়ার ১০,০০,০০০ টাকা, ব্যয় ১২%; সংরক্ষিত আয় ২,০০,০০০ টাকা, ব্যয় ১২%। কর্পোরেট করের হার ৩০% এবং ব্যক্তিগত করের হার ১৫%। উদ্দীপকে উল্লিখিত ভেনাস লি.-এর সংরক্ষিত আয়ের ব্যয় কত?",
        ["৯.৮০%", "১০.২০%", "১২.০০%", "১৪.০০%"],
        1,
        "তুমি যদি ১২% বেছে নাও, তাহলে ভুল করবে — সংরক্ষিত আয় সাধারণ শেয়ারের মতোই হলেও লভ্যাংশ হিসেবে বিতরণ করলে শেয়ারহোল্ডারকে ব্যক্তিগত কর দিতে হতো, তাই সংরক্ষিত আয়ের ব্যয়ে ব্যক্তিগত করের সমন্বয় করতে হয়; আর ৯.৮০% হলো বন্ডের কর-পরবর্তী ব্যয়, সংরক্ষিত আয়ের নয়।",
        "তত্ত্ব: সংরক্ষিত আয়ের ব্যয় = সাধারণ শেয়ারের ব্যয় × (১ − ব্যক্তিগত করের হার) = ১২% × (১ − ০.১৫) = ১২% × ০.৮৫ = ১০.২০%।",
        "board:সিলেট বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        7,
        2,
        "একটি প্রকল্পের প্রারম্ভিক বিনিয়োগ ৫০,০০০ টাকা। ভগ্নাবশেষ মূল্য ৫,০০০ টাকা। আনুমানিক আয়ুষ্কাল ৫ বছর। প্রতি বছর নগদ আন্তঃপ্রবাহ ২০,০০০ টাকা। প্রকল্পটির পে-ব্যাক সময় কত?",
        ["২ বছর", "২.২৫ বছর", "২.৫০ বছর", "৩ বছর"],
        2,
        "তুমি যদি ভগ্নাবশেষ মূল্য ৫,০০০ টাকা বিনিয়োগ থেকে বাদ দিয়ে হিসাব করো, তাহলে ভুল করবে — পে-ব্যাক সময়ে প্রারম্ভিক বিনিয়োগের পুরো অঙ্কই ধরা হয়; আর ২ বছর বেছে নিলে মাত্র ৪০,০০০ টাকা ফেরত আসে, পুরো ৫০,০০০ টাকা নয়।",
        "তত্ত্ব: বার্ষিক নগদ আন্তঃপ্রবাহ সমান হলে পে-ব্যাক সময় = প্রারম্ভিক বিনিয়োগ ÷ বার্ষিক নগদ আন্তঃপ্রবাহ = ৫০,০০০ ÷ ২০,০০০ = ২.৫০ বছর।",
        "board:সিলেট বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        8,
        2,
        "একটি শেয়ারের ঝুঁকিমুক্ত আয়ের হার ৮%, বাজারের প্রত্যাশিত আয়ের হার ১৪% এবং শেয়ারটির বিটা (β) ১.২। CAPM অনুযায়ী শেয়ারটির প্রত্যাশিত আয়ের হার কত?",
        ["১৫.২%", "১৬.৮%", "৭.২%", "১৪.০%"],
        0,
        "তুমি যদি ৭.২% বেছে নাও, তাহলে ভুল করবে — ৭.২% শুধু ঝুঁকি প্রিমিয়ামের অংশ (β × বাজার ঝুঁকি প্রিমিয়াম), পুরো প্রত্যাশিত আয় নয়; এর সঙ্গে ঝুঁকিমুক্ত হার ৮% যোগ করতে হয়। আর ১৪% হলো বাজারের আয়, নির্দিষ্ট শেয়ারটির আয় নয়।",
        "তত্ত্ব: CAPM সূত্র: Ke = Rf + β(Rm − Rf); বাজার ঝুঁকি প্রিমিয়াম = ১৪% − ৮% = ৬%, তাই Ke = ৮% + ১.২ × ৬% = ৮% + ৭.২% = ১৫.২%।",
        "model:Testbook — CAPM প্রত্যাশিত আয় প্রশ্ন (পাঠ্যবইয়ের ভাষায় সাজানো)",
      ),
      MQ(
        5,
        1,
        "স্থায়ী ব্যয়যুক্ত সিকিউরিটিসমূহ হলো— i. সাধারণ শেয়ার ii. অগ্রাধিকার শেয়ার iii. ঋণপত্র; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        2,
        "সাধারণ শেয়ারে লভ্যাংশ নির্দিষ্ট নয় — মুনাফা হলেই কেবল লভ্যাংশ মেলে, তাই এটি স্থায়ী ব্যয়যুক্ত নয়। অগ্রাধিকার শেয়ারে নির্দিষ্ট হারে লভ্যাংশ ও ঋণপত্রে নির্দিষ্ট হারে সুদ দিতেই হয়, মুনাফা হোক বা না হোক — এই দুটিই স্থায়ী ব্যয়যুক্ত সিকিউরিটি।",
        "তত্ত্ব: স্থায়ী ব্যয়যুক্ত সিকিউরিটি — যেসব উৎসে প্রতিষ্ঠানকে নির্দিষ্ট হারে অর্থ পরিশোধ করতেই হয়: ঋণপত্র (সুদ) ও অগ্রাধিকার শেয়ার (লভ্যাংশ)।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        8,
        0,
        "আয় ও ঝুঁকির মধ্যে কোন ধরনের সম্পর্ক বিদ্যমান?",
        ["ধনাত্মক", "ঋণাত্মক", "উর্ধ্বমুখী", "নিম্নমুখী"],
        0,
        "আয় ও ঝুঁকির সম্পর্ক ঋণাত্মক নয় — বেশি আয় প্রত্যাশা করলে বেশি ঝুঁকি নিতেই হয়, আর ঝুঁকি কমাতে চাইলে আয়ও কম মেনে নিতে হয়। দুটো একই দিকে চলে বলেই সম্পর্কটি ধনাত্মক (সমমুখী)।",
        "তত্ত্ব: ঝুঁকি-আয় বিনিময় (Risk-Return Trade-off) — প্রত্যাশিত আয় বাড়াতে হলে অতিরিক্ত ঝুঁকি বহন করতে হয়; ঝুঁকিমুক্ত বিনিয়োগে আয় সবচেয়ে কম।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        8,
        2,
        "নিচের কোনটি ঝুঁকিমুক্ত আয়?",
        [
          "সরকারি বন্ড হতে প্রাপ্ত আয়",
          "সাধারণ শেয়ারে বিনিয়োগ হতে আয়",
          "অগ্রাধিকার শেয়ারে বিনিয়োগ হতে আয়",
          "কর্পোরেট বন্ড হতে প্রাপ্ত আয়",
        ],
        0,
        "কর্পোরেট বন্ড বা শেয়ারে কোম্পানির খেলাপি হওয়ার ঝুঁকি থাকে। সরকারি বন্ডে সরকারের গ্যারান্টি থাকে বলে পরিশোধে খেলাপের ঝুঁকি প্রায় শূন্য — তাই সরকারি বন্ডের আয়ই ঝুঁকিমুক্ত আয় হিসেবে ধরা হয়।",
        "তত্ত্ব: ঝুঁকিমুক্ত আয়ের হার (Rf) হিসেবে সাধারণত সরকারি ট্রেজারি বিল/বন্ডের সুদের হার ব্যবহৃত হয় — CAPMসহ সব আয়-ঝুঁকি মডেলের ভিত্তি এটি।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        8,
        2,
        "নিচের কোনটি CAPM-এর অনুমিত শর্ত নয়?",
        [
          "মূলধন বাজার সর্বদা দক্ষ হবে",
          "সকল বিনিয়োগকারী যুক্তিসঙ্গত আচরণ করবে",
          "আয়কর বিদ্যমান থাকবে",
          "কোনো মুদ্রাস্ফীতি থাকবে না",
        ],
        2,
        "CAPM ধরে নেয় বাজারে কোনো কর ও লেনদেন ব্যয় নেই — তাই ‘আয়কর বিদ্যমান থাকবে’ এই মডেলের শর্ত হতে পারে না। দক্ষ বাজার, যুক্তিসঙ্গত বিনিয়োগকারী ও মুদ্রাস্ফীতিহীনতা CAPM-এর স্বীকৃত অনুমিত শর্ত।",
        "তত্ত্ব: CAPM-এর প্রধান অনুমিত শর্ত — দক্ষ মূলধন বাজার, কর ও লেনদেন ব্যয় নেই, সব বিনিয়োগকারী যুক্তিসঙ্গত ও ঝুঁকিবিমুখ, এবং সবাই ঝুঁকিমুক্ত হারে ঋণ নিতে ও দিতে পারে।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        0,
        1,
        "সরকারি অর্থায়নে প্রথমে নিচের কোন কাজটি নির্ধারণ করা হয়?",
        ["আয়", "ব্যয়", "বৈদেশিক ঋণ", "উন্নয়ন ব্যয়"],
        1,
        "সরকারি অর্থায়নে আগে আয় নির্ধারণ করা হয় না। সরকার প্রথমে জনকল্যাণমূলক ব্যয়ের পরিমাণ নির্ধারণ করে, তারপর সেই ব্যয় মেটাতে কর ও অন্যান্য উৎস থেকে আয়ের ব্যবস্থা করে — ব্যক্তিগত অর্থায়নের ঠিক উল্টো ক্রম।",
        "তত্ত্ব: সরকারি অর্থায়নের নীতি — ব্যয় নির্ধারণ আগে, আয় সংগ্রহ পরে। বাজেটে ঘাটতি হলে তা ঋণ বা নতুন অর্থ সৃষ্টি দিয়ে মেটানো হয়।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        6,
        1,
        "প্রয়োজনীয় আয়ের হার নিচের কোনটির সমন্বয়ে গঠিত?",
        [
          "ঝুঁকিমুক্ত আয় + ঝুঁকি প্রিমিয়াম",
          "ঝুঁকিমুক্ত আয় − ঝুঁকি প্রিমিয়াম",
          "ঝুঁকি প্রিমিয়াম ÷ ঝুঁকিমুক্ত আয়",
          "ঝুঁকি প্রিমিয়াম × ঝুঁকিমুক্ত আয়",
        ],
        0,
        "ঝুঁকি প্রিমিয়াম বিয়োগ, ভাগ বা গুণ করে প্রয়োজনীয় আয় পাওয়া যায় না। বিনিয়োগকারী সময়মূল্যের ক্ষতিপূরণ হিসেবে ঝুঁকিমুক্ত আয় এবং ঝুঁকি নেওয়ার অতিরিক্ত ক্ষতিপূরণ হিসেবে ঝুঁকি প্রিমিয়াম — দুটো যোগ করেই তার প্রয়োজনীয় আয়ের হার গঠিত হয়।",
        "তত্ত্ব: প্রয়োজনীয় আয়ের হার = ঝুঁকিমুক্ত আয়ের হার + ঝুঁকি প্রিমিয়াম। ঝুঁকি যত বেশি, প্রিমিয়াম তত বেশি, ফলে প্রয়োজনীয় আয়ও তত বেশি।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        1,
        2,
        "IPO-এর পূর্ণরূপ কী?",
        [
          "Initial Popular Offering",
          "Internal Public Offering",
          "Initial Public Offering",
          "International Public Offering",
        ],
        2,
        "Popular, Internal বা International দিয়ে IPO হয় না। কোম্পানি প্রথমবারের মতো জনসাধারণের কাছে শেয়ার বিক্রির প্রস্তাব দিলে তাকে Initial Public Offering (প্রাথমিক গণপ্রস্তাব) বলে।",
        "তত্ত্ব: IPO-এর মাধ্যমে প্রাইভেট কোম্পানি পাবলিক কোম্পানিতে রূপ নেয় এবং শেয়ার স্টক এক্সচেঞ্জে তালিকাভুক্ত হয় — এটি প্রাথমিক বাজারের কার্যক্রম।",
        "board:কুমিল্লা বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        3,
        0,
        "নিচের কোনটি চলতি সম্পদ?",
        ["জমাতিরিক্ত ঋণ", "বকেয়া খরচ", "প্রাপ্য হিসাব", "প্রদেয় হিসাব"],
        2,
        "জমাতিরিক্ত ঋণ, বকেয়া খরচ ও প্রদেয় হিসাব — তিনটিই চলতি দায়। প্রাপ্য হিসাব হলো ধারে বিক্রয়ের পাওনা, যা এক বছরের মধ্যে নগদে আদায় হবে — তাই এটিই চলতি সম্পদ।",
        "তত্ত্ব: চলতি সম্পদ — এক বছরের মধ্যে নগদে রূপান্তরযোগ্য সম্পদ: নগদ, প্রাপ্য হিসাব, মজুদ পণ্য, অগ্রিম খরচ। প্রদেয় হিসাব ও বকেয়া খরচ চলতি দায়।",
        "board:কুমিল্লা বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        2,
        0,
        "উদ্দীপকটি পড়ো: জনাব মাইশা একজন বিনিয়োগকারী। একটি প্রকল্পে বিনিয়োগের জন্য ৮ বছর পর ৮,০০,০০০ টাকা প্রয়োজন। সুদের হার ৯% হলে জনাব মাইশাকে বর্তমানে কত টাকা ব্যাংকে জমা রাখতে হবে?",
        ["৩,০১,৪৯৩ টাকা", "৩,৫১,৫০০ টাকা", "৩,৭২,৬০০ টাকা", "৪,০১,৪৯৩ টাকা"],
        3,
        "ভবিষ্যৎ মূল্য ৮,০০,০০০ টাকাই জমা রাখতে হবে না — টাকাটি ৮ বছর সুদে বাড়বে। বর্তমান মূল্য = ৮,০০,০০০ ÷ (১.০৯)⁸ = ৮,০০,০০০ ÷ ১.৯৯২৬ ≈ ৪,০১,৪৯৩ টাকা। ৭% হারে হিসাব করলে ভুল উত্তর আসবে — প্রশ্নে ৯% হার ধরতে বলা হয়েছে।",
        "তত্ত্ব: বর্তমান মূল্য PV = FV ÷ (1 + i)ⁿ। ভবিষ্যতের নির্দিষ্ট অর্থ পেতে আজ কত জমা রাখতে হবে, তা বাট্টাকরণ (Discounting) প্রক্রিয়ায় বের করা হয়।",
        "board:কুমিল্লা বোর্ড ২০১৯ — হুবহু",
      ),
    ],
  },
  {
    id: "fin2",
    title: "ফিন্যান্স, ব্যাংকিং ও বীমা ২য় পত্র",
    color: "#8a5a10",
    total: 50,
    chapters: [
      MCH(
        "অধ্যায় ১: ব্যাংক ব্যবস্থার প্রাথমিক ধারণা",
        "ব্যাংকের ধারণা, ইতিহাস, প্রকারভেদ ও প্রধান কার্যাবলি।",
        ["ব্যাংকের ধারণা ও ইতিহাস", "ব্যাংকের প্রকারভেদ", "ব্যাংকের কার্যাবলি"],
      ),
      MCH(
        "অধ্যায় ২: কেন্দ্রীয় ব্যাংক",
        "কেন্দ্রীয় ব্যাংক কীভাবে মুদ্রানীতি ও ঋণ নিয়ন্ত্রণের মাধ্যমে অর্থনীতি নিয়ন্ত্রণ করে।",
        [
          "কেন্দ্রীয় ব্যাংক",
          "খোলাবাজার কার্যক্রম ও ঋণ নিয়ন্ত্রণ",
          "মুদ্রানীতি",
        ],
      ),
      MCH(
        "অধ্যায় ৩: বাণিজ্যিক ব্যাংক",
        "বাণিজ্যিক ব্যাংক কীভাবে আমানতের ভিত্তিতে ঋণ সৃষ্টি করে এবং আয় করে।",
        ["ঋণ সৃষ্টি", "বাণিজ্যিক ব্যাংকের কার্যাবলি", "ব্যাংকের আয়ের উৎস"],
      ),
      MCH(
        "অধ্যায় ৪: ব্যাংক হিসাব",
        "চলতি, সঞ্চয়ী ও স্থায়ী হিসাব খোলা, পরিচালনা ও নমিনি সংক্রান্ত নিয়ম।",
        [
          "চলতি, সঞ্চয়ী ও স্থায়ী হিসাব",
          "ব্যাংক হিসাব খোলা ও পরিচালনা",
          "যৌথ হিসাব ও নমিনি",
        ],
      ),
      MCH(
        "অধ্যায় ৫: ব্যাংক তহবিলের উৎস ও ব্যবহার",
        "আমানতসহ ব্যাংকের তহবিলের উৎস এবং ঋণ-বিনিয়োগে তার ব্যবহার।",
        ["আমানত ও অন্যান্য উৎস", "ঋণ ও অগ্রিম", "ব্যাংকের বিনিয়োগ"],
      ),
      MCH(
        "অধ্যায় ৬: চেক, বিনিময় বিল ও অঙ্গীকারপত্র",
        "চেক, বিনিময় বিল ও অঙ্গীকারপত্রের ধারণা, প্রকারভেদ ও হস্তান্তর।",
        ["চেকের ধারণা ও প্রকারভেদ", "বিনিময় বিল", "অঙ্গীকারপত্র ও হস্তান্তর"],
      ),
      MCH(
        "অধ্যায় ৭: ইলেকট্রনিক ব্যাংকিং ও আধুনিক ব্যাংকিং",
        "অনলাইন ও মোবাইল ব্যাংকিং, কার্ড ও ATM-সহ আধুনিক ব্যাংকিং পদ্ধতি।",
        [
          "অনলাইন ও মোবাইল ব্যাংকিং",
          "ডেবিট ও ক্রেডিট কার্ড",
          "ATM ও ইলেকট্রনিক ফান্ড ট্রান্সফার",
        ],
      ),
      MCH(
        "অধ্যায় ৮: বীমার প্রাথমিক ধারণা",
        "বীমার মূলনীতি — সর্বোচ্চ সদ্বিশ্বাস, বীমাযোগ্য স্বার্থ ও ক্ষতিপূরণ। সংজ্ঞা নির্ভুল জানা জরুরি।",
        [
          "সর্বোচ্চ সদ্বিশ্বাসের নীতি",
          "বীমাযোগ্য স্বার্থ",
          "বীমার অন্যান্য মূলনীতি",
        ],
      ),
      MCH(
        "অধ্যায় ৯: জীবন বীমা",
        "জীবন বীমার প্রকারভেদ, সাধারণ বীমার সাথে পার্থক্য এবং দাবি ও মেয়াদপূর্তি।",
        [
          "জীবন বীমা বনাম সাধারণ বীমা",
          "জীবন বীমার প্রকারভেদ",
          "বীমা দাবি ও মেয়াদপূর্তি",
        ],
      ),
      MCH(
        "অধ্যায় ১০: সম্পত্তি বীমা",
        "অগ্নি, নৌ ও অন্যান্য সাধারণ বীমার ধারণা ও বৈশিষ্ট্য।",
        ["অগ্নি বীমা", "নৌ বীমা", "অন্যান্য সাধারণ বীমা"],
      ),
    ],
    questions: [
      MQ(
        1,
        0,
        "বাংলাদেশের কেন্দ্রীয় ব্যাংক কোনটি?",
        ["সোনালী ব্যাংক", "বাংলাদেশ ব্যাংক", "গ্রামীণ ব্যাংক", "ঢাকা ব্যাংক"],
        1,
        "সোনালী ব্যাংক রাষ্ট্রায়ত্ত বাণিজ্যিক ব্যাংক — কেন্দ্রীয় ব্যাংক নয়। নোট ইস্যু ও মুদ্রানীতির একমাত্র কর্তৃপক্ষ বাংলাদেশ ব্যাংক।",
        "তত্ত্ব: কেন্দ্রীয় ব্যাংক = ব্যাংকসমূহের ব্যাংক, সরকারের ব্যাংক ও নোট ইস্যুর একচ্ছত্র অধিকারী। বাংলাদেশ ব্যাংক প্রতিষ্ঠিত ১৯৭১ সালে।",
      ),
      MQ(
        2,
        0,
        "বাণিজ্যিক ব্যাংক ঋণ সৃষ্টি করতে পারে —",
        [
          "নোট ছাপিয়ে",
          "আমানতের ভিত্তিতে ঋণ দিয়ে নতুন আমানত সৃষ্টি করে",
          "সরকারের অনুমতি ছাড়া পারে না",
          "শুধু নগদ ধার দিয়ে",
        ],
        1,
        "ব্যাংক নোট ছাপাতে পারে না — ঋণগ্রহীতার হিসাবে টাকা জমা (ক্রেডিট) করে ঋণ দেয়, আর সেই জমাই নতুন আমানত হিসেবে আবার ঋণের ভিত্তি হয়। এভাবেই ঋণ সৃষ্টি হয়।",
        "তত্ত্ব: ঋণ সৃষ্টির সীমা নির্ধারণ করে নগদ সংরক্ষণ অনুপাত (CRR)। সংরক্ষণ অনুপাত যত কম, ঋণ সৃষ্টির ক্ষমতা তত বেশি।",
      ),
      MQ(
        1,
        1,
        "খোলা বাজারে সিকিউরিটিজ বিক্রি করলে কেন্দ্রীয় ব্যাংকের উদ্দেশ্য —",
        [
          "বাজারে অর্থের যোগান কমানো",
          "ব্যাংকের লাভ বাড়ানো",
          "সরকারকে ঋণ দেওয়া",
          "আমদানি বাড়ানো",
        ],
        0,
        "সিকিউরিটিজ বিক্রি করলে ক্রেতাদের টাকা কেন্দ্রীয় ব্যাংকে চলে যায় — বাজারে অর্থের যোগান কমে, যা মুদ্রাস্ফীতি নিয়ন্ত্রণে ব্যবহৃত হয়।",
        "তত্ত্ব: ঋণ নিয়ন্ত্রণের পরিমাণগত পদ্ধতি — ব্যাংক হার, খোলাবাজার কার্যক্রম ও CRR পরিবর্তন। বাছাইমূলক পদ্ধতি নির্দিষ্ট খাতের জন্য।",
      ),
      MQ(
        7,
        0,
        "বীমার ‘সর্বোচ্চ সদ্বিশ্বাস’ নীতি বলতে বোঝায় —",
        [
          "বীমা কোম্পানি সব দাবি মেনে নেবে",
          "উভয় পক্ষ সব গুরুত্বপূর্ণ তথ্য সততার সাথে প্রকাশ করবে",
          "প্রিমিয়াম সবচেয়ে কম হবে",
          "দাবি সাথে সাথে পাওয়া যাবে",
        ],
        1,
        "এই নীতি মানে তথ্য গোপন না করা — বীমাগ্রহীতা ঝুঁকি সংক্রান্ত সব তথ্য জানাবেন, কোম্পানিও শর্ত পরিষ্কার জানাবে। তথ্য গোপন করলে চুক্তি বাতিল হতে পারে।",
        "তত্ত্ব: বীমার প্রধান নীতিসমূহ — বীমাযোগ্য স্বার্থ, সর্বোচ্চ সদ্বিশ্বাস, ক্ষতিপূরণ, নৈকট্য কারণ ও প্রতিস্থাপন।",
      ),
      MQ(
        8,
        0,
        "জীবন বীমা ও সাধারণ বীমার মূল পার্থক্য কোনটি?",
        [
          "জীবন বীমায় ক্ষতিপূরণের নীতি প্রযোজ্য নয়",
          "সাধারণ বীমা দীর্ঘমেয়াদি হয়",
          "জীবন বীমায় প্রিমিয়াম কম",
          "সাধারণ বীমায় মেয়াদ থাকে না",
        ],
        0,
        "মানুষের জীবনের আর্থিক মূল্য মাপা যায় না, তাই জীবন বীমায় ক্ষতিপূরণ নীতি খাটে না — নির্দিষ্ট অঙ্কই পরিশোধ হয়। সাধারণ বীমায় (অগ্নি, নৌ) প্রকৃত ক্ষতির বেশি পাওয়া যায় না।",
        "তত্ত্ব: জীবন বীমা = নিশ্চয়তার চুক্তি (ঘটনা ঘটবেই)। সাধারণ বীমা = ক্ষতিপূরণের চুক্তি (ঘটনা ঘটতেও পারে, নাও পারে)।",
      ),
      MQ(
        7,
        1,
        "বীমাযোগ্য স্বার্থ জীবন বীমায় কখন থাকতে হয়?",
        [
          "শুধু দাবির সময়",
          "চুক্তির সময়",
          "মেয়াদ শেষে",
          "প্রিমিয়াম দেওয়ার সময়",
        ],
        1,
        "জীবন বীমায় চুক্তি করার মুহূর্তে বীমাযোগ্য স্বার্থ থাকলেই চলে। বিপরীতে সামুদ্রিক বীমায় দাবির সময় স্বার্থ থাকতে হয় — এই পার্থক্যটি পরীক্ষায় আসে।",
        "তত্ত্ব: অগ্নি বীমায় চুক্তির সময় ও দাবির সময় — দুই সময়েই বীমাযোগ্য স্বার্থ থাকা আবশ্যক।",
      ),
      MQ(
        5,
        0,
        "একটি বৈধ চেকের মেয়াদকাল কত মাস?",
        ["৫ মাস", "৬ মাস", "৯ মাস", "১২ মাস"],
        1,
        "চেক ইস্যুর তারিখ থেকে ৬ মাস পর্যন্ত বৈধ থাকে। মেয়াদ পেরিয়ে গেলে তা বাসি চেক (Stale cheque) হয়ে যায় এবং ব্যাংক তা পরিশোধ করে না — নতুন চেক ইস্যু করতে হয়।",
        "তত্ত্ব: হস্তান্তরযোগ্য দলিলের নিয়ম অনুযায়ী চেকের বৈধতা ৬ মাস। পূর্বতারিখের (Ante-dated) ও উত্তরতারিখের (Post-dated) চেকের নিয়ম আলাদা।",
        "board:ঢাকা বোর্ড ২০২১",
      ),
      MQ(
        1,
        0,
        "নোট ও মুদ্রা প্রচলনকারী ব্যাংকের নাম কী?",
        [
          "কেন্দ্রীয় ব্যাংক",
          "বাণিজ্যিক ব্যাংক",
          "শিল্প ব্যাংক",
          "কর্মসংস্থান ব্যাংক",
        ],
        0,
        "বাণিজ্যিক ব্যাংক শুধু আমানত গ্রহণ ও ঋণদান নিয়ে কাজ করে — নোট ছাপানোর ক্ষমতা তার নেই। নোট ও মুদ্রা প্রচলনের একচ্ছত্র অধিকার কেন্দ্রীয় ব্যাংকের (বাংলাদেশে বাংলাদেশ ব্যাংক)।",
        "তত্ত্ব: কেন্দ্রীয় ব্যাংকের একচেটিয়া কাজ — নোট ইস্যু, ঋণ নিয়ন্ত্রণ, সরকারের ব্যাংকার ও ব্যাংকসমূহের ব্যাংক হিসেবে কাজ করা।",
        "board:রাজশাহী বোর্ড ২০২১",
      ),
      MQ(
        1,
        2,
        "মুদ্রাস্ফীতির ফলে কী ঘটে?",
        [
          "কর্মসংস্থান বাড়ে",
          "বিনিয়োগ বাড়ে",
          "সুদের হার বাড়ে",
          "পণ্যের দাম বাড়ে",
        ],
        3,
        "মুদ্রাস্ফীতির সংজ্ঞাই হলো সাধারণ দামস্তরের ধারাবাহিক বৃদ্ধি — অর্থাৎ পণ্যের দাম বাড়ে ও টাকার ক্রয়ক্ষমতা কমে। সুদের হার বাড়া মুদ্রাস্ফীতি নিয়ন্ত্রণের প্রতিক্রিয়া হতে পারে, সংজ্ঞাগত ফল নয়।",
        "তত্ত্ব: মুদ্রাস্ফীতি = দামস্তর বৃদ্ধি = অর্থের মূল্য হ্রাস। অনাকাঙ্ক্ষিত মুদ্রাস্ফীতিতে ঋণদাতা ক্ষতিগ্রস্ত ও ঋণগ্রহীতা লাভবান হন।",
        "board:রাজশাহী বোর্ড ২০২১",
      ),
      MQ(
        9,
        1,
        "কোন বীমাকে আদি বা প্রথম বীমা বলা হয়?",
        ["অগ্নি বীমা", "নৌ বীমা", "জীবন বীমা", "স্বাস্থ্য বীমা"],
        1,
        "বীমার ইতিহাস শুরু সমুদ্রপথে পণ্য পরিবহনের ঝুঁকি থেকে — প্রাচীনকালেই নৌ-বাণিজ্যে এই প্রথা চালু হয়। অগ্নি বীমা ও জীবন বীমা এসেছে অনেক পরে।",
        "তত্ত্ব: বীমার ক্রমবিকাশ — নৌ বীমা (প্রাচীনতম) → অগ্নি বীমা → জীবন বীমা → অন্যান্য সাধারণ বীমা।",
        "board:রাজশাহী বোর্ড ২০২১",
      ),
      MQ(
        3,
        0,
        "অলস অর্থ (অব্যবহৃত টাকা) জমা রয়েছে এমন একজন ব্যক্তির জন্য কোন ধরনের ব্যাংক হিসাব উত্তম?",
        ["স্থায়ী হিসাব", "চলতি হিসাব", "সঞ্চয়ী হিসাব", "পেনশন সঞ্চয়ী হিসাব"],
        0,
        "চলতি হিসাবে সাধারণত সুদ মেলে না, সঞ্চয়ীতে সুদ কম। যে টাকা দীর্ঘদিন দরকার নেই, তা স্থায়ী হিসাবে (FDR) রাখলেই সবচেয়ে বেশি সুদ পাওয়া যায় — অলস অর্থের জন্য এটিই উত্তম।",
        "তত্ত্ব: স্থায়ী হিসাবে নির্দিষ্ট মেয়াদের আগে টাকা তোলা যায় না; তুললে সুদ কমে যায়। মেয়াদ যত বেশি, সুদের হার তত বেশি।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ২য় পত্র)",
      ),
      MQ(
        0,
        0,
        "বিশ্বের প্রথম সংগঠিত ব্যাংক ‘ব্যাংক অব ভেনিস’ কত সালে প্রতিষ্ঠিত হয়?",
        ["১১৫৭ সালে", "১১৭৮ সালে", "১৪০১ সালে", "১৪৯৪ সালে"],
        0,
        "ইতালির ভেনিসে ১১৫৭ সালে প্রতিষ্ঠিত ব্যাংক অব ভেনিসকেই বিশ্বের প্রথম সংগঠিত ব্যাংক ধরা হয়। ব্যাংক অব বার্সেলোনা (১৪০১)সহ পরের প্রতিষ্ঠানগুলো এসেছে এর পরে।",
        "তত্ত্ব: ‘ব্যাংক’ শব্দের উৎপত্তি ইতালীয় ‘Banco’ (বেঞ্চ) থেকে। আধুনিক ব্যাংকিংয়ের বিকাশ ঘটে ইংল্যান্ডে স্বর্ণকারদের মাধ্যমে।",
        "model:মডেল প্রশ্ন — দৈনিক ইত্তেফাক (ব্যাংকিং ও বীমা)",
      ),
      MQ(
        0,
        2,
        "ব্যাংকের সাফল্য অর্জনে সহায়তা করা কাদের কর্তব্য?",
        ["শুধু গ্রাহকদের", "শুধু ব্যাংকারের", "শুধু কোম্পানির", "সকলের"],
        3,
        "ব্যাংক টিকে থাকে পারস্পরিক আস্থার ওপর — ব্যাংকারের সততা ও দক্ষতা যেমন দরকার, গ্রাহকের নিয়ম মেনে লেনদেন ও সময়মতো ঋণ পরিশোধও তেমনই জরুরি। তাই ব্যাংকের সাফল্যে সহায়তা করা সকলেরই কর্তব্য।",
        "তত্ত্ব: ব্যাংক ও গ্রাহকের সম্পর্ক আস্থানির্ভর — ঋণদাতা-ঋণগ্রহীতা ও প্রতিনিধিত্বের সম্পর্ক একসাথে কাজ করে।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ২য় পত্র)",
      ),
      MQ(
        8,
        2,
        "জীবন বীমার ন্যূনতম কত বছর পলিসি চালু থাকলে সমর্পণ মূল্য (Surrender Value) প্রদান করা হয়?",
        ["২ বছর", "৩ বছর", "৫ বছর", "৭ বছর"],
        1,
        "সমর্পণ মূল্য পেতে পলিসি কমপক্ষে ৩ বছর চালু রেখে নিয়মিত প্রিমিয়াম দিতে হয়। এর আগে পলিসি বন্ধ করলে (Lapse) সাধারণত কোনো মূল্য ফেরত পাওয়া যায় না।",
        "তত্ত্ব: সমর্পণ মূল্য = জমাকৃত প্রিমিয়ামের একটি অংশ, যা পলিসিধারী মেয়াদ শেষের আগেই পলিসি সমর্পণ করলে পান। পেইড-আপ মূল্যের হিসাবও এর সাথে সম্পর্কিত।",
        "model:মডেল টেস্ট — Courstika (ফিন্যান্স ২য় পত্র)",
      ),
      MQ(
        8,
        1,
        "কোন ধরনের বিমাপত্রে বোনাস প্রদান করা হয়?",
        ["নৌ বিমা", "অগ্নি বিমা", "শস্য বিমা", "জীবন বিমা"],
        3,
        "নৌ, অগ্নি বা শস্য বিমা ক্ষতিপূরণের চুক্তি — সেখানে বোনাসের প্রশ্নই আসে না। মুনাফাসহ জীবন বিমাপত্রে কোম্পানির অর্জিত মুনাফা থেকে বিমাগ্রহীতাকে বোনাস দেওয়া হয়।",
        "তত্ত্ব: বোনাস শুধু মুনাফাযুক্ত (With-profit) জীবন বিমা পলিসিতে দেওয়া হয়। সাধারণ বীমায় শুধু প্রকৃত ক্ষতির ক্ষতিপূরণ মেলে, মুনাফার ভাগ নয়।",
        "board:ঢাকা বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        1,
        "কম্পিউটার ব্যবসায়ী জনাব দিপু দৈনন্দিন লেনদেনের জন্য ১,০০,০০০ টাকা ব্যাংকে জমা করেন এবং প্রয়োজনে উত্তোলন করেন। পরে ব্যাংক তাকে ১,৫০,০০০ টাকা উত্তোলনের সুযোগ দেয়। তিনি কোন ধরনের ব্যাংকে লেনদেন করেন?",
        [
          "কেন্দ্রীয় ব্যাংক",
          "বাণিজ্যিক ব্যাংক",
          "আঞ্চলিক ব্যাংক",
          "বিনিয়োগ ব্যাংক",
        ],
        1,
        "কেন্দ্রীয় ব্যাংক সাধারণ মানুষের হিসাব খোলে না। জমা গ্রহণ, চাহিবামাত্র উত্তোলন ও জমাতিরিক্ত উত্তোলনের (ওভারড্রাফট) সুবিধা — এগুলো বাণিজ্যিক ব্যাংকেরই কাজ।",
        "তত্ত্ব: বাণিজ্যিক ব্যাংক জনগণের আমানত গ্রহণ করে, ঋণ দেয় এবং চলতি হিসাবে জমাতিরিক্ত উত্তোলনের সুবিধা দেয়। কেন্দ্রীয় ব্যাংক শুধু ব্যাংক ও সরকারের সাথে লেনদেন করে।",
        "board:ঢাকা বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        1,
        "জনাব জাবেদ শান্তিরক্ষী মিশনে সুদান যাওয়ার পূর্বে একটি বিমা পলিসি ক্রয় করেন; প্রিমিয়াম অনেক কম। দেশে ফিরে পলিসিটি নবায়ন করেন। তিনি কোন ধরনের জীবন বিমাপত্র সংগ্রহ করেছেন?",
        ["মেয়াদি বিমা", "সাময়িক বিমা", "এককালীন বিমা", "বার্ষিক বৃত্তি"],
        1,
        "নির্দিষ্ট স্বল্প সময়ের ঝুঁকির জন্য খুব কম প্রিমিয়ামে নেওয়া ও পরে নবায়নযোগ্য পলিসিই সাময়িক (Term) বিমা। মেয়াদি বা আজীবন পলিসিতে প্রিমিয়াম তুলনামূলক বেশি হয় ও সঞ্চয়মূল্য থাকে।",
        "তত্ত্ব: সাময়িক বিমা নির্দিষ্ট মেয়াদের জন্য শুধু ঝুঁকি আচ্ছাদন দেয় — মেয়াদের মধ্যে মৃত্যু হলেই টাকা পাওয়া যায়, মেয়াদ শেষে কিছু ফেরত মেলে না বলেই প্রিমিয়াম সবচেয়ে কম।",
        "board:ঢাকা বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        5,
        0,
        "ব্যাংকের প্রতি গ্রাহকের অর্থ পরিশোধের লিখিত আদেশকে কী বলে?",
        ["চেক", "বন্ড", "প্রমিসরি নোট", "ব্যাংক ড্রাফট"],
        0,
        "প্রমিসরি নোটে ঋণগ্রহীতা নিজে পরিশোধের অঙ্গীকার করেন, বন্ড দীর্ঘমেয়াদি ঋণপত্র। আমানতকারী তার ব্যাংককে তৃতীয় পক্ষকে অর্থ পরিশোধের যে লিখিত আদেশ দেন, তাই চেক।",
        "তত্ত্ব: চেক হলো একটি হস্তান্তরযোগ্য দলিল — আমানতকারীর স্বাক্ষরযুক্ত লিখিত আদেশে ব্যাংক চাহিবামাত্র নির্দিষ্ট পরিমাণ অর্থ পরিশোধ করে।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        2,
        "বিমা কোম্পানি কর্তৃক অন্যের ঝুঁকি বহনের বিনিময় মূল্যকে কী বলে?",
        ["মুনাফা", "প্রিমিয়াম", "বৃত্তি", "বোনাস"],
        1,
        "বোনাস মুনাফার ভাগ, বৃত্তি নির্দিষ্ট সময় অন্তর প্রাপ্ত অর্থ। ঝুঁকি বহনের বিনিময়ে বিমাগ্রহীতা বিমাকারীকে যে অর্থ প্রদান করেন, তার নাম প্রিমিয়াম।",
        "তত্ত্ব: প্রিমিয়ামই বিমা চুক্তির প্রতিদান (Consideration)। ঝুঁকির মাত্রা, বিমার পরিমাণ ও মেয়াদের ওপর প্রিমিয়ামের হার নির্ধারিত হয়।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        0,
        "জনাব মমিন চালের গুদাম বিমা করেছিলেন; কিন্তু বিমাচুক্তিতে চালের পরিমাণ সঠিকভাবে উল্লেখ না করায় বিমা কোম্পানি চুক্তি বাতিল করেছে। কোন নীতির কারণে চুক্তি বাতিল হলো?",
        [
          "প্রত্যক্ষ কারণের নীতি",
          "সদ্বিশ্বাসের সম্পর্কের নীতি",
          "স্থলাভিষিক্তকরণের নীতি",
          "আনুপাতিক অংশগ্রহণের নীতি",
        ],
        1,
        "বিষয়বস্তু সম্পর্কে ভুল বা অসম্পূর্ণ তথ্য দেওয়া মানে ঝুঁকির আসল চিত্র গোপন করা। বিমা চুক্তি চরম সদ্বিশ্বাসের ওপর দাঁড়িয়ে থাকে — এই নীতি ভঙ্গ হলে কোম্পানি চুক্তি বাতিল করতে পারে।",
        "তত্ত্ব: সর্বোচ্চ সদ্বিশ্বাসের নীতি (Utmost Good Faith) — উভয় পক্ষকে বিমা সংক্রান্ত সব গুরুত্বপূর্ণ তথ্য সততার সাথে প্রকাশ করতে হয়। তথ্য গোপন বা ভুল তথ্য দিলে চুক্তি বাতিলযোগ্য হয়।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        1,
        "নিচের কোনটি কেন্দ্রীয় ব্যাংকের ঋণ নিয়ন্ত্রণের গুণগত পদ্ধতি?",
        [
          "জমার হার পরিবর্তন নীতি",
          "ব্যাংক হার নীতি",
          "খোলাবাজার নীতি",
          "জামানতী ঋণের প্রান্তিক হার পরিবর্তন নীতি",
        ],
        3,
        "ব্যাংক হার, খোলাবাজার কার্যক্রম ও জমার হার — এই তিনটি পুরো অর্থনীতির ঋণের পরিমাণ নিয়ন্ত্রণ করে, তাই পরিমাণগত পদ্ধতি। নির্দিষ্ট খাতের ঋণের শর্ত (জামানতের প্রান্তিক হার) বদলানো গুণগত বা বাছাইমূলক পদ্ধতি।",
        "তত্ত্ব: ঋণ নিয়ন্ত্রণের পদ্ধতি দুই ধরনের — পরিমাণগত (ব্যাংক হার, খোলাবাজার, CRR) ও গুণগত/বাছাইমূলক (জামানতের প্রান্তিক হার, ঋণের সিলিং, নৈতিক প্ররোচনা)।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        0,
        "কোন ধরনের হিসাবগ্রহীতাকে ব্যাংক চেকবই সরবরাহ করে না?",
        ["চলতি হিসাব", "সঞ্চয়ী হিসাব", "বিশেষ চলতি হিসাব", "স্থায়ী হিসাব"],
        3,
        "চলতি ও বিশেষ চলতি হিসাবে চেকবই দেওয়া হয়, সঞ্চয়ীতেও সীমিতভাবে দেওয়া হয়। স্থায়ী (মেয়াদি) হিসাবে টাকা নির্দিষ্ট মেয়াদ পর্যন্ত আটকে থাকে — চাহিবামাত্র উত্তোলনের সুযোগ নেই বলে চেকবইও দেওয়া হয় না।",
        "তত্ত্ব: স্থায়ী হিসাবে মেয়াদ শেষে বা মেয়াদ ভেঙে টাকা ফেরত পাওয়া যায়; দৈনন্দিন লেনদেনের হিসাব নয় বলে এতে চেকবই সরবরাহ করা হয় না।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        1,
        "KYC-এর পূর্ণরূপ কী?",
        [
          "Know Your Customer",
          "Knowledge Your Customer",
          "Known Your Customer",
          "Knew Your Customer",
        ],
        0,
        "KYC একটি নির্দিষ্ট পরিভাষা — Know Your Customer। ব্যাংক হিসাব খোলার আগে গ্রাহকের পরিচয় ও তথ্য যাচাই করার প্রক্রিয়াকেই KYC বলে।",
        "তত্ত্ব: KYC (Know Your Customer) — অর্থ পাচার ও জালিয়াতি রোধে হিসাব খোলার সময় গ্রাহকের পরিচয়পত্র, ঠিকানা ও পেশা যাচাই করা বাধ্যতামূলক।",
        "board:চট্টগ্রাম বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        0,
        "ব্যাংক ব্যবস্থার উৎপত্তিস্থল কোথায়?",
        ["চীন", "ইতালি", "যুক্তরাষ্ট্র", "যুক্তরাজ্য"],
        1,
        "‘ব্যাংক’ শব্দটি ইতালীয় ‘Banco’ (বেঞ্চ/টেবিল) থেকে এসেছে — ইতালির স্বর্ণকার ও মহাজনদের টেবিলে বসে অর্থ লেনদেন থেকেই আধুনিক ব্যাংক ব্যবস্থার সূত্রপাত। যুক্তরাজ্যে ব্যাংক ব্যবস্থা পরে বিকশিত হয়েছে।",
        "তত্ত্ব: ইতালির ভেনিসে ১১৫৭ সালে প্রতিষ্ঠিত ‘Bank of Venice’-কে প্রথম ব্যাংক ধরা হয়। আধুনিক ব্যাংকিংয়ের বিকাশ ঘটে ইংল্যান্ডে স্বর্ণকারদের মাধ্যমে।",
        "board:যশোর বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        3,
        0,
        "কোন ধরনের ব্যাংক হিসাবের অর্থ একবারে জমা দিতে হয় ও একবারে উত্তোলন করা হয়?",
        ["স্থায়ী হিসাব", "সঞ্চয়ী হিসাব", "চলতি হিসাব", "বিশেষ চলতি হিসাব"],
        0,
        "সঞ্চয়ী ও চলতি হিসাবে যখন খুশি জমা-উত্তোলন চলে। স্থায়ী (মেয়াদি) হিসাবে একটি নির্দিষ্ট মেয়াদের জন্য এককালীন অর্থ জমা রাখা হয় এবং মেয়াদ শেষে একবারে সুদসহ উত্তোলন করা হয়।",
        "তত্ত্ব: স্থায়ী/মেয়াদি হিসাব — নির্দিষ্ট মেয়াদ (৩ মাস থেকে কয়েক বছর), সুদের হার সবচেয়ে বেশি; মেয়াদের আগে ভাঙলে সুদ কম পাওয়া যায়।",
        "board:রাজশাহী বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        9,
        1,
        "মামুন শিপিং তাদের সবগুলো নৌযানকে একত্রে একটি নির্দিষ্ট সময়ের জন্য একটি বিমাপত্রের অধীনে বিমা করেছে। মামুন শিপিং কোন ধরনের নৌ বিমাপত্র গ্রহণ করেছে?",
        [
          "ভাসমান বিমাপত্র",
          "যাত্রার বিমাপত্র",
          "বৃহৎ ঝুঁকির বিমাপত্র",
          "সময় বিমাপত্র",
        ],
        0,
        "একটিমাত্র বিমাপত্রে পুরো নৌবহর (fleet) একটি সময়ের জন্য বিমা করা হলে তা ভাসমান (Floating/Fleet) বিমাপত্র। যাত্রার বিমাপত্র হয় একটি নির্দিষ্ট যাত্রার জন্য, সময় বিমাপত্র হয় একটি জাহাজের নির্দিষ্ট মেয়াদের জন্য।",
        "তত্ত্ব: নৌ বিমাপত্রের প্রকার — যাত্রা বিমাপত্র (এক যাত্রা), সময় বিমাপত্র (নির্দিষ্ট মেয়াদ), ভাসমান বিমাপত্র (একাধিক জাহাজ/যাত্রা এক পত্রে), মিশ্র বিমাপত্র।",
        "board:যশোর বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        1,
        "জীবন বিমার ক্ষেত্রে বিমাযোগ্য স্বার্থ নেই কোনটিতে?",
        [
          "স্ত্রীর জীবনে স্বামীর",
          "স্বামীর জীবনে স্ত্রীর",
          "দেনাদারের জীবনে পাওনাদারের",
          "পাওনাদারের জীবনে দেনাদার",
        ],
        3,
        "পাওনাদারের মৃত্যু হলে দেনাদারের আর্থিক ক্ষতি হয় না — বরং তার দায় শোধের চাপ কমতে পারে। তাই পাওনাদারের জীবনে দেনাদারের বিমাযোগ্য স্বার্থ নেই। উল্টোটায় — দেনাদারের জীবনে পাওনাদারের স্বার্থ আছে, কারণ দেনাদার মারা গেলে পাওনা আদায় ঝুঁকিতে পড়ে।",
        "তত্ত্ব: বিমাযোগ্য স্বার্থ = যার জীবন/সম্পত্তি ধ্বংসে বিমাকারীর আর্থিক ক্ষতি হয়। স্বামী-স্ত্রীর পরস্পরের জীবনে এবং পাওনাদারের দেনাদারের জীবনে এই স্বার্থ বিদ্যমান।",
        "board:যশোর বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        6,
        0,
        "সদ্য প্রতিষ্ঠিত সুরমা ব্যাংক লি. সবকটি শাখায় কম্পিউটার প্রযুক্তিনির্ভর নেটওয়ার্ক ব্যবস্থা গড়ে তুলেছে, যাতে ইন্টারনেট সংযুক্তির মাধ্যমে প্রতিটি শাখায় দ্রুততম সময়ে গ্রাহক সেবা দেওয়া যায়। এই ব্যবস্থার সুবিধা হলো— i. সহজে অর্থ স্থানান্তর ii. প্রশাসনিক খরচ কমে যায় iii. প্রতিযোগিতার সক্ষমতা বৃদ্ধি পায়; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "অনলাইন ব্যাংকিংয়ে যেকোনো শাখা থেকে অর্থ স্থানান্তর সহজ হয়, কাগজপত্র ও জনবল কম লাগায় প্রশাসনিক খরচ কমে, আর দ্রুত সেবা দিতে পারায় বাজারে প্রতিযোগিতার সক্ষমতাও বাড়ে — তিনটিই সঠিক।",
        "তত্ত্ব: অনলাইন/ইলেকট্রনিক ব্যাংকিংয়ের সুবিধা — দ্রুত লেনদেন, যেকোনো শাখায় সেবা, কম খরচ, ২৪ ঘণ্টা সেবার সুযোগ। এটিই আধুনিক ব্যাংকিংয়ের ভিত্তি।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        3,
        0,
        "বিশিষ্ট শিল্পপতি মি. X তাঁর স্ত্রীকে এমন একটি হিসাব খোলার পরামর্শ দেন যাতে জমাতিরিক্ত ঋণ (ওভারড্রাফট) সুবিধা গ্রহণ করা যায়। জমাতিরিক্ত ঋণ সুবিধা পাওয়া যায় কোন হিসাবে?",
        ["সঞ্চয়ী হিসাবে", "চলতি হিসাবে", "স্থায়ী হিসাবে", "মেয়াদি হিসাবে"],
        1,
        "সঞ্চয়ী বা স্থায়ী হিসাবে জমার বেশি তোলা যায় না। শুধু চলতি হিসাবের গ্রাহককেই ব্যাংক ওভারড্রাফট সুবিধা দেয় — হিসাবে টাকা না থাকলেও নির্দিষ্ট সীমা পর্যন্ত অতিরিক্ত উত্তোলন করা যায়, যা পরে সুদসহ পরিশোধ করতে হয়।",
        "তত্ত্ব: ওভারড্রাফট = চলতি হিসাবের স্বল্পমেয়াদি ঋণসুবিধা। ব্যবসায়ীদের চলতি হিসাবে এই সুবিধা দেওয়া হয়; সঞ্চয়ী হিসাবধারীরা এই সুবিধা পান না।",
        "board:যশোর বোর্ড ২০১৯ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        0,
        "চট্টগ্রামের পাহাড়তলী বাজারের ব্যবসায়ী জনাব মমিন তার চালের গুদাম বিমা করেছিলেন। কিন্তু বিমাচুক্তিতে চালের পরিমাণ সঠিকভাবে উল্লেখ না করায় বিমা কোম্পানি তার বিমাচুক্তি বাতিল করেছে। বিমা কোম্পানি কোন নীতির কারণে চুক্তি বাতিল করেছে?",
        [
          "প্রত্যক্ষ কারণের নীতি",
          "সর্বোচ্চ সদ্বিশ্বাসের নীতি",
          "স্থলাভিষিক্তকরণের নীতি",
          "আনুপাতিক অংশগ্রহণের নীতি",
        ],
        1,
        "বিমাচুক্তিতে সব গুরুত্বপূর্ণ তথ্য সত্য ও পূর্ণভাবে প্রকাশ করা বাধ্যতামূলক। চালের পরিমাণ গোপন/ভুল দেওয়ায় সদ্বিশ্বাস লঙ্ঘিত হয়েছে, তাই কোম্পানি চুক্তি বাতিল করতে পেরেছে। বাকি নীতিগুলো ক্ষতিপূরণ দাবির সময় প্রযোজ্য।",
        "তত্ত্ব: সর্বোচ্চ সদ্বিশ্বাস (Utmost Good Faith) — বিমার প্রথম ও প্রধান নীতি; তথ্য গোপন করলে চুক্তি বাতিলযোগ্য হয়, দাবিও পাওয়া যায় না।",
        "board:রাজশাহী বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        1,
        "এশিয়ান উন্নয়ন ব্যাংক (ADB) কোন ধরনের ব্যাংক?",
        [
          "গোষ্ঠী উন্নয়ন ব্যাংক",
          "আঞ্চলিক ব্যাংক",
          "দেশীয় ব্যাংক",
          "আন্তর্জাতিক ব্যাংক",
        ],
        1,
        "ADB এশিয়া-প্রশান্ত মহাসাগরীয় অঞ্চলের দেশগুলোর উন্নয়নে ঋণ দেয় — একটি নির্দিষ্ট অঞ্চলভিত্তিক বলে এটি আঞ্চলিক উন্নয়ন ব্যাংক। বিশ্বব্যাংক বা IMF-এর মতো বিশ্বজুড়ে কাজ করলে তাকে আন্তর্জাতিক বলা হতো।",
        "তত্ত্ব: কার্য এলাকার ভিত্তিতে ব্যাংক — স্থানীয়, আঞ্চলিক (ADB, আফ্রিকান উন্নয়ন ব্যাংক), আন্তর্জাতিক (বিশ্বব্যাংক, IMF)। ADB-র সদর দপ্তর ফিলিপাইনের ম্যানিলায়।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        6,
        1,
        "জনাব রুমি সুরমা ব্যাংক থেকে এমন একটি কার্ড পেয়েছেন, যা দিয়ে তিনি হিসাবে টাকা না থাকলেও বাকিতে (ধারে) পণ্য ক্রয় করতে পারেন। কার্ডটি কোন ধরনের?",
        ["ডেবিট কার্ড", "ক্রেডিট কার্ড", "ATM কার্ড", "স্মার্ট কার্ড"],
        1,
        "ডেবিট কার্ডে শুধু হিসাবে থাকা টাকাই খরচ করা যায়। ক্রেডিট কার্ডে ব্যাংক একটি ঋণসীমা দেয় — সেই সীমার মধ্যে ধারে কেনাকাটা করে পরে বিল পরিশোধ করতে হয়। বাকিতে কেনার সুবিধাই ক্রেডিট কার্ডের পরিচয়।",
        "তত্ত্ব: ডেবিট কার্ড = নিজের জমা টাকা থেকে খরচ; ক্রেডিট কার্ড = ব্যাংকের দেওয়া স্বল্পমেয়াদি ঋণসুবিধা, নির্দিষ্ট সময়ে পরিশোধে সুদমুক্ত, দেরিতে সুদ ধার্য হয়।",
        "board:রাজশাহী বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        2,
        "বাণিজ্যিক ব্যাংকের আয়ের প্রধান উৎস কোনটি?",
        ["মূলধন", "আমানত", "ঋণ থেকে সুদ", "ফি ও কমিশন"],
        2,
        "মূলধন বা আমানত বেছে নিলে ভুল হবে — মূলধন ব্যাংকের নিজস্ব তহবিল, আর আমানত ব্যাংকের জন্য দায়; এগুলো থেকে সরাসরি আয় হয় না। ফি ও কমিশন আয়ের একটি অংশ হলেও প্রধান উৎস নয়।",
        "তত্ত্ব: বাণিজ্যিক ব্যাংক কম সুদে আমানত সংগ্রহ করে বেশি সুদে ঋণ দেয়; ঋণ থেকে প্রাপ্ত সুদই ব্যাংকের আয়ের প্রধান উৎস।",
        "model:মডেল টেস্ট — SATT Academy প্রশ্নব্যাংক (বাণিজ্যিক ব্যাংক)",
      ),
      MQ(
        3,
        2,
        "হিসাবধারীর মৃত্যুর পর ব্যাংক আমানতের টাকা কাকে পরিশোধ করে?",
        ["উত্তরাধিকারীদের সরাসরি", "নমিনিকে", "ব্যাংক ম্যানেজারকে", "সরকারকে"],
        1,
        "উত্তরাধিকারীদের সরাসরি বেছে নিলে ভুল হবে — ব্যাংক প্রথমে নমিনিকেই টাকা দেয়; নমিনি টাকা তুলে উত্তরাধিকারীদের মধ্যে বণ্টনের দায়িত্ব পালন করেন। ব্যাংক ম্যানেজার বা সরকার টাকা পান না।",
        "তত্ত্ব: ব্যাংক কোম্পানি আইন ১৯৯১-এর ১০৩ ধারা অনুযায়ী আমানতকারীর মৃত্যুর পর ব্যাংক নমিনিকে অর্থ পরিশোধ করে দায়মুক্ত হয়; নমিনি উত্তরাধিকারীদের পক্ষে রক্ষক হিসেবে টাকা গ্রহণ করেন।",
        "model:মডেল টেস্ট — SATT Academy প্রশ্নব্যাংক (ব্যাংক হিসাব খোলার পদ্ধতি)",
      ),
      MQ(
        4,
        0,
        "বাণিজ্যিক ব্যাংকের তহবিলের প্রধান উৎস কোনটি?",
        [
          "পরিশোধিত মূলধন",
          "জনগণের আমানত",
          "সংরক্ষিত তহবিল",
          "কেন্দ্রীয় ব্যাংক থেকে ধার",
        ],
        1,
        "পরিশোধিত মূলধন বা সংরক্ষিত তহবিল বেছে নিলে ভুল হবে — এগুলো নিজস্ব তহবিলের অংশ হলেও মোট তহবিলের ক্ষুদ্র অংশ মাত্র। কেন্দ্রীয় ব্যাংক থেকে ধার শুধু সংকটকালে নেওয়া হয়, প্রধান উৎস নয়।",
        "তত্ত্ব: ব্যাংকের মোট তহবিলের প্রায় ৮৫–৯০ শতাংশ আসে বাইরের উৎস থেকে, যার বেশিরভাগই জনগণের আমানত; তাই আমানতই ব্যাংক তহবিলের মুখ্য খাত।",
        "model:মডেল টেস্ট — রিভিশন নোট, One Education × Hulkenstein (ফিন্যান্স ২য় পত্র, অধ্যায় ৭)",
      ),
      MQ(
        4,
        1,
        "ব্যাংক তহবিলের সবচেয়ে বড় ব্যবহার খাত কোনটি?",
        ["হাতে নগদ", "স্থায়ী সম্পদ", "ঋণ ও অগ্রিম", "অন্য ব্যাংকে জমা"],
        2,
        "হাতে নগদ বেছে নিলে ভুল হবে — নগদ সবচেয়ে তরল হলেও তা আয় দেয় না, তাই ব্যাংক প্রয়োজনের বেশি নগদ রাখে না। স্থায়ী সম্পদে ও অন্য ব্যাংকে জমায় তহবিলের খুব ছোট অংশ ব্যয় হয়।",
        "তত্ত্ব: ব্যাংক তার সংগৃহীত তহবিলের সবচেয়ে বড় অংশ ঋণ ও অগ্রিম খাতে ব্যবহার করে; এটিই ব্যাংকের আয়ের প্রধান উৎস, যদিও এর তারল্য সবচেয়ে কম।",
        "model:মডেল টেস্ট — রিভিশন নোট, One Education × Hulkenstein (ফিন্যান্স ২য় পত্র, অধ্যায় ৭)",
      ),
      MQ(
        4,
        2,
        "সরকারি সিকিউরিটিজে বিনিয়োগের সুবিধা হলো— i. ঝুঁকি প্রায় নেই ii. দ্রুত নগদে রূপান্তর করা যায় iii. এর আয় ঋণের চেয়ে বেশি; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        0,
        "iii বেছে নিলে ভুল হবে — সরকারি সিকিউরিটিজ নিরাপদ হলেও এর আয় ঋণের সুদের চেয়ে কম হয়; বেশি আয়ের আশায় এতে বিনিয়োগ করা হয় না।",
        "তত্ত্ব: সরকারি সিকিউরিটিজে বিনিয়োগ প্রায় ঝুঁকিমুক্ত এবং বাজারে বিক্রি করে দ্রুত নগদ করা যায়, তাই এটি ব্যাংকের মাধ্যমিক সঞ্চিতি হিসেবে কাজ করে।",
        "model:মডেল টেস্ট — রিভিশন নোট, One Education × Hulkenstein (ফিন্যান্স ২য় পত্র, অধ্যায় ৭)",
      ),
      MQ(
        5,
        1,
        "মেয়াদি বিলে কত দিন অনুগ্রহ দিবস যোগ হয়?",
        ["২ দিন", "৭ দিন", "৩ দিন", "৫ দিন"],
        2,
        "২, ৫ বা ৭ দিন বেছে নিলে ভুল হবে — অনুগ্রহ দিবসের পরিমাণ আইনে নির্দিষ্ট; বেশি বা কম দিন ধরলে মেয়াদপূর্তির তারিখ ভুল হবে।",
        "তত্ত্ব: হস্তান্তরযোগ্য দলিল আইনের ২২ ধারা অনুযায়ী মেয়াদি বিনিময় বিল ও অঙ্গীকারপত্রের মেয়াদের সঙ্গে ৩ দিন অনুগ্রহ দিবস যোগ করে মেয়াদপূর্তির তারিখ নির্ণয় করা হয়।",
        "model:মডেল টেস্ট — রিভিশন নোট, One Education × Hulkenstein (ফিন্যান্স ২য় পত্র, অধ্যায় ৬)",
      ),
      MQ(
        5,
        2,
        "আমাদের দেশে বহাল হস্তান্তরযোগ্য দলিল আইন অনুসারে কোনটি হস্তান্তরযোগ্য দলিল হিসেবে গণ্য নয়?",
        ["অঙ্গীকারপত্র", "শেয়ার ওয়ারেন্ট", "বিনিময় বিল", "চেক"],
        1,
        "অঙ্গীকারপত্র, বিনিময় বিল বা চেক বেছে নিলে ভুল হবে — এই তিনটিই ১৮৮১ সালের হস্তান্তরযোগ্য দলিল আইনে স্বীকৃত হস্তান্তরযোগ্য দলিল।",
        "তত্ত্ব: হস্তান্তরযোগ্য দলিল আইন অনুযায়ী চেক, বিনিময় বিল ও অঙ্গীকারপত্র হস্তান্তরযোগ্য দলিল; শেয়ার ওয়ারেন্ট এই আইনের আওতায় হস্তান্তরযোগ্য দলিল হিসেবে গণ্য নয়।",
        "board:সিলেট বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        6,
        2,
        "ইলেকট্রনিক ব্যাংকিং ব্যবস্থায় ব্যবহার হতে পারে— i. মোবাইল ii. কম্পিউটার iii. ইন্টারনেট; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "শুধু দুটি মাধ্যম বেছে নিলে ভুল হবে — মোবাইল, কম্পিউটার ও ইন্টারনেট তিনটিই ইলেকট্রনিক ব্যাংকিংয়ের মাধ্যম হিসেবে ব্যবহৃত হয়; কোনোটিই বাদ যায় না।",
        "তত্ত্ব: ইলেকট্রনিক ব্যাংকিং হলো মোবাইল, কম্পিউটার ও ইন্টারনেটের মাধ্যমে ব্যাংকিং সেবা গ্রহণ; ATM, EFT, মোবাইল ব্যাংকিং সবই এর অন্তর্ভুক্ত।",
        "board:ঢাকা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        9,
        0,
        "জনাব আলী তার ব্যবসায়িক প্রতিষ্ঠানের ঝুঁকি হ্রাসের জন্য একটি বিমা করলেন। বিমাপত্রে উভয়পক্ষের সম্মতিতে বিমাকৃত বিষয়বস্তুর মূল্য ৩০ লক্ষ টাকা উল্লেখ করা হয়। পরবর্তীতে প্রতিষ্ঠানটি ক্ষতিগ্রস্ত হলে পরিদর্শন দল দেখলেন বিষয়বস্তুর প্রকৃত মূল্য ২০ লক্ষ টাকার বেশি ছিল না। জনাব আলী কোন ধরনের অগ্নিবিমা করেছিলেন?",
        ["মূল্যায়িত", "সুনির্দিষ্ট", "গড়পড়তা", "ঘোষণাযুক্ত"],
        0,
        "সুনির্দিষ্ট বা গড়পড়তা বেছে নিলে ভুল হবে — সুনির্দিষ্ট বিমায় নির্দিষ্ট অঙ্কের সীমা থাকে কিন্তু মূল্য আগে থেকে নির্ধারিত থাকে না, আর গড়পড়তা বিমায় গড়পড়তা শর্ত প্রযোজ্য হয়। এখানে মূল্য আগেই উভয়পক্ষের সম্মতিতে নির্ধারিত ছিল।",
        "তত্ত্ব: মূল্যায়িত অগ্নিবিমাপত্রে চুক্তির সময়ই বিমাকৃত বিষয়বস্তুর মূল্য উভয়পক্ষের সম্মতিতে নির্ধারণ করে বিমাপত্রে উল্লেখ করা হয়; ক্ষতিপূরণ সেই নির্ধারিত মূল্যের ভিত্তিতেই দেওয়া হয়।",
        "board:রাজশাহী বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        5,
        2,
        "আদেষ্টা চেকের উল্টা পিঠে কোনো কিছু না লিখে শুধু তার স্বাক্ষর প্রদান করলে সেটি হবে—",
        [
          "ফাঁকা অনুমোদন",
          "বিশেষ অনুমোদন",
          "সীমিত অনুমোদন",
          "শর্তসাপেক্ষ অনুমোদন",
        ],
        0,
        "কারো নাম লিখলে তা বিশেষ অনুমোদন হতো, শর্ত জুড়ে দিলে শর্তসাপেক্ষ হতো। উল্টা পিঠে শুধু স্বাক্ষর করলে প্রাপকের নাম নির্দিষ্ট থাকে না — যেকোনো ধারকই টাকা তুলতে পারে, তাই এটি ফাঁকা (Blank) অনুমোদন।",
        "তত্ত্ব: ফাঁকা অনুমোদনে চেক বাহক চেকে পরিণত হয়। বিশেষ অনুমোদনে নির্দিষ্ট ব্যক্তির নাম লিখে স্বাক্ষর করতে হয়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        0,
        2,
        "কোন চুক্তি অনুযায়ী বাংলাদেশে বিদ্যমান ব্যাংকসমূহের পরিশোধিত মূলধন কমপক্ষে চারশত কোটি টাকা?",
        ["ব্যাসেল-১", "ব্যাসেল-২", "ব্যাসেল-৩", "ব্যাসেল-১ ও ব্যাসেল-৩"],
        1,
        "ব্যাসেল-১ শুধু মূলধন পর্যাপ্ততার প্রাথমিক কাঠামো দিয়েছিল। ব্যাসেল-২ কাঠামো বাস্তবায়নের ধারাবাহিকতায় বাংলাদেশ ব্যাংক ব্যাংকগুলোর ন্যূনতম পরিশোধিত মূলধন ৪০০ কোটি টাকায় উন্নীত করার নির্দেশনা দেয়।",
        "তত্ত্ব: ব্যাসেল চুক্তি হলো আন্তর্জাতিক ব্যাংকিং তত্ত্বাবধান কমিটির মূলধন পর্যাপ্ততা সংক্রান্ত কাঠামো — ব্যাসেল-২-তে ঝুঁকিভিত্তিক মূলধন সংরক্ষণের ওপর জোর দেওয়া হয়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        8,
        1,
        "জীবন বিমা চুক্তির অপরিহার্য উপাদান কোনটি?",
        ["ক্ষতিপূরণ", "বিমাযোগ্য স্বার্থ", "স্থলাভিষিক্তকরণ", "বোনাস"],
        1,
        "জীবন বিমা ক্ষতিপূরণের চুক্তি নয় — মানুষের জীবনের আর্থিক মূল্য মাপা যায় না বলে এখানে নির্দিষ্ট অঙ্ক পরিশোধের নিশ্চয়তার চুক্তি হয়। তবে বিমা করার সময় বিমাগ্রহীতার বিমাযোগ্য স্বার্থ থাকতেই হবে, নইলে চুক্তি বৈধ হয় না।",
        "তত্ত্ব: বিমাযোগ্য স্বার্থ — যার জীবন বা সম্পত্তির ক্ষতি হলে বিমাগ্রহীতা আর্থিকভাবে ক্ষতিগ্রস্ত হন। জীবন বিমায় এই স্বার্থ চুক্তির সময় থাকতে হয়, দাবির সময় নয়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        0,
        1,
        "নিচের কোন ব্যাংকটি অনলাইন ব্যাংকিং সেবা থেকে বঞ্চিত?",
        ["শাখা ব্যাংকিং", "গ্রুপ ব্যাংকিং", "একক ব্যাংকিং", "চেইন ব্যাংকিং"],
        2,
        "শাখা, গ্রুপ ও চেইন ব্যাংকিংয়ে একাধিক শাখা বা ব্যাংক নেটওয়ার্কে যুক্ত থাকে বলে অনলাইন সেবা দেওয়া যায়। একক ব্যাংকিংয়ে একটিমাত্র অফিস থেকে কার্যক্রম চলে — শাখা-নেটওয়ার্ক না থাকায় অনলাইন ব্যাংকিংয়ের সুবিধা সেখানে পৌঁছায় না।",
        "তত্ত্ব: একক ব্যাংকিং (Unit Banking) — একটি মাত্র কার্যালয়ের মাধ্যমে পরিচালিত ব্যাংক। সীমিত সম্পদ ও সেবার পরিধি এর প্রধান দুর্বলতা।",
        "board:কুমিল্লা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        0,
        2,
        "ব্যাংকের সাধারণ কার্যাবলি হলো— i. বিনিময় মাধ্যম সৃষ্টি ii. আমানত সংগ্রহ iii. ঋণ আমানত সৃষ্টি; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "যেকোনো দুটি বেছে নিলে একটি সাধারণ কাজ বাদ পড়ে যায়। চেকের মাধ্যমে বিনিময় মাধ্যম সৃষ্টি, জনগণের আমানত সংগ্রহ এবং ঋণ দিয়ে ঋণ আমানত সৃষ্টি — তিনটিই বাণিজ্যিক ব্যাংকের সাধারণ কার্যাবলির অন্তর্ভুক্ত।",
        "তত্ত্ব: বাণিজ্যিক ব্যাংকের সাধারণ কার্যাবলি — আমানত গ্রহণ, ঋণ প্রদান, ঋণ আমানত সৃষ্টি, বিনিময় মাধ্যম সৃষ্টি ও অর্থ স্থানান্তর।",
        "board:কুমিল্লা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        0,
        1,
        "শাখা ব্যাংকিং-এর বৈশিষ্ট্য হলো— i. কেন্দ্রীয় ব্যাংকের সাথে সম্পর্ক ii. প্রধান অফিস কর্তৃক নিয়ন্ত্রণ iii. অধিক মূলধন গঠন; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "তিনটি বৈশিষ্ট্যই শাখা ব্যাংকিংয়ের ক্ষেত্রে প্রযোজ্য — সব শাখা প্রধান অফিসের নিয়ন্ত্রণে চলে, বৃহৎ মূলধন গঠন সম্ভব হয় এবং কেন্দ্রীয় ব্যাংকের সাথে সরাসরি সম্পর্ক থাকে। যেকোনো একটি বাদ দিলে উত্তর অসম্পূর্ণ হবে।",
        "তত্ত্ব: শাখা ব্যাংকিং — একটি ব্যাংকের অধীনে দেশজুড়ে অনেক শাখা, কেন্দ্রীয় নিয়ন্ত্রণ ও সমন্বিত নীতি। বাংলাদেশের প্রায় সব ব্যাংকই শাখা ব্যাংকিং পদ্ধতির।",
        "board:কুমিল্লা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        5,
        0,
        "হুকুম চেকের উপর কোন শব্দ লেখা থাকে?",
        ["অথবা বাহককে", "হস্তান্তরযোগ্য নয়", "অথবা আদেশ অনুসারে", "এন্ড কোং"],
        2,
        "‘অথবা বাহককে’ লেখা থাকলে তা বাহক চেক হয় — যেকোনো ধারকই টাকা তুলতে পারে। হুকুম চেকে প্রাপকের নামের পরে ‘অথবা আদেশ অনুসারে’ লেখা থাকে, ফলে প্রাপক অনুমোদন (Endorsement) করে অন্যকে হস্তান্তর করতে পারেন।",
        "তত্ত্ব: হুকুম চেক (Order Cheque) হস্তান্তরযোগ্য, কিন্তু বাহক চেকের মতো নিরাপত্তাহীন নয় — অনুমোদন ছাড়া অন্য কেউ এর অর্থ পায় না।",
        "board:কুমিল্লা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        5,
        1,
        "বিনিময় বিলের পক্ষসমূহ হলো— i. আদেষ্টা ii. আদিষ্ট iii. প্রাপক; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "যেকোনো একটি পক্ষ বাদ দিলে বিনিময় বিল সম্পূর্ণ হয় না। বিলটি লেখেন আদেষ্টা, যার ওপর লেখা হয় তিনি আদিষ্ট (স্বীকৃতি দিলে স্বীকর্তা), আর যিনি অর্থ পাবেন তিনি প্রাপক — তিনজনই বিলের পক্ষ।",
        "তত্ত্ব: বিনিময় বিলের তিন পক্ষ — আদেষ্টা (Drawer), আদিষ্ট (Drawee) ও প্রাপক (Payee)। অঙ্গীকারপত্রে পক্ষ থাকে মাত্র দুটি — এই পার্থক্যটি পরীক্ষায় প্রায়ই আসে।",
        "board:কুমিল্লা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        9,
        2,
        "দুর্ঘটনা বীমা কোন শ্রেণির বীমা?",
        ["জীবন বীমা", "সাধারণ বীমা", "মেয়াদি বীমা", "আজীবন বীমা"],
        1,
        "মেয়াদি ও আজীবন বীমা জীবন বীমার প্রকার, দুর্ঘটনা বীমা জীবন বীমা নয়।",
        "তত্ত্ব: সাধারণ বীমায় অগ্নি, সামুদ্রিক, মোটরযান ও দুর্ঘটনা বীমা পড়ে, যা সম্পদ বা দায়ের ক্ষতিপূরণ দেয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
    ],
  },
  {
    id: "bus",
    title: "ব্যবসায় সংগঠন ও ব্যবস্থাপনা",
    color: "#7c2d3e",
    total: 75,
    chapters: [
      MCH(
        "অধ্যায় ১ • ১ম পত্র: ব্যবসায়ের প্রাথমিক ধারণা",
        "ব্যবসায়ের ধারণা, আওতা ও প্রকারভেদ — শিল্প, বাণিজ্য ও প্রত্যক্ষ সেবা।",
        [
          "ব্যবসায়ের ধারণা ও আওতা",
          "ব্যবসায়ের প্রকারভেদ",
          "শিল্প, বাণিজ্য ও প্রত্যক্ষ সেবা",
        ],
      ),
      MCH(
        "অধ্যায় ২ • ১ম পত্র: ব্যবসায় পরিবেশ",
        "ব্যবসায় পরিবেশের অভ্যন্তরীণ ও বাহ্যিক উপাদান এবং বাংলাদেশের ব্যবসায় পরিবেশ।",
        [
          "ব্যবসায় পরিবেশের উপাদান",
          "অভ্যন্তরীণ ও বাহ্যিক পরিবেশ",
          "বাংলাদেশের ব্যবসায় পরিবেশ",
        ],
      ),
      MCH(
        "অধ্যায় ৩ • ১ম পত্র: একমালিকানা ব্যবসায়",
        "সবচেয়ে সহজ সংগঠন — গঠন, সুবিধা-অসুবিধা ও অসীম দায়।",
        [
          "একমালিকানা ও অসীম দায়",
          "একমালিকানার সুবিধা-অসুবিধা",
          "একমালিকানার উপযুক্ত ক্ষেত্র",
        ],
      ),
      MCH(
        "অধ্যায় ৪ • ১ম পত্র: অংশীদারি ব্যবসায়",
        "অংশীদারি চুক্তিপত্র, নিবন্ধন ও বিলোপের নিয়ম।",
        ["অংশীদারি চুক্তিপত্র", "অংশীদারির নিবন্ধন", "অংশীদারি বিলোপ"],
      ),
      MCH(
        "অধ্যায় ৫ • ১ম পত্র: যৌথ মূলধনি ব্যবসায়",
        "কোম্পানি সংগঠনের গঠন, স্মারকলিপি ও পরিমেল নিয়মাবলি — সৃজনশীল প্রশ্নের উদ্দীপক সাধারণত এখান থেকেই আসে।",
        [
          "পাবলিক লিমিটেড কোম্পানি",
          "পরিমেল নিয়মাবলি",
          "স্মারকলিপি ও কোম্পানি গঠন",
        ],
      ),
      MCH(
        "অধ্যায় ৬ • ১ম পত্র: সমবায় সমিতি",
        "সমবায়ের নীতি, প্রকারভেদ ও সুবিধা-অসুবিধা।",
        [
          "সমবায়ের ধারণা ও নীতি",
          "সমবায় সমিতির প্রকারভেদ",
          "সমবায়ের সুবিধা-অসুবিধা",
        ],
      ),
      MCH(
        "অধ্যায় ৭ • ১ম পত্র: রাষ্ট্রীয় ব্যবসায়",
        "রাষ্ট্রীয় ব্যবসায়ের ধারণা, প্রকারভেদ ও বাংলাদেশের রাষ্ট্রীয় প্রতিষ্ঠান।",
        [
          "রাষ্ট্রীয় ব্যবসায়ের ধারণা",
          "রাষ্ট্রীয় প্রতিষ্ঠানের প্রকারভেদ",
          "বাংলাদেশের রাষ্ট্রীয় ব্যবসায়",
        ],
      ),
      MCH(
        "অধ্যায় ৮ • ১ম পত্র: ব্যবসায়ের আইনগত দিক",
        "ট্রেড লাইসেন্স, পেটেন্ট-ট্রেডমার্ক-কপিরাইট ও ভোক্তা অধিকার আইন।",
        [
          "ট্রেড লাইসেন্স ও নিবন্ধন",
          "পেটেন্ট, ট্রেডমার্ক ও কপিরাইট",
          "ভোক্তা অধিকার ও আইন",
        ],
      ),
      MCH(
        "অধ্যায় ৯ • ১ম পত্র: ব্যবসায়ে তথ্য ও যোগাযোগ প্রযুক্তি",
        "ই-কমার্সসহ ব্যবসায়ে ICT-র ব্যবহার ও অনলাইন পেমেন্ট।",
        ["ই-কমার্স", "ব্যবসায়ে ICT-র ব্যবহার", "অনলাইন ব্যাংকিং ও পেমেন্ট"],
      ),
      MCH(
        "অধ্যায় ১০ • ১ম পত্র: ব্যবসায় উদ্যোগ",
        "উদ্যোক্তার গুণাবলি, ব্যবসায় পরিকল্পনা ও নতুন ব্যবসায়ের ঝুঁকি।",
        ["উদ্যোক্তার গুণাবলি", "ব্যবসায় পরিকল্পনা", "নতুন ব্যবসায়ের ঝুঁকি"],
      ),
      MCH(
        "অধ্যায় ১ • ২য় পত্র: ব্যবস্থাপনার ধারণা",
        "ব্যবস্থাপনার ধারণা, স্তর ও ব্যবস্থাপকীয় দক্ষতা।",
        ["ব্যবস্থাপনার ধারণা", "ব্যবস্থাপনার স্তর", "ব্যবস্থাপকীয় দক্ষতা"],
      ),
      MCH(
        "অধ্যায় ২ • ২য় পত্র: ব্যবস্থাপনার নীতি",
        "ফেয়লের ১৪ নীতি ও টেলরের বৈজ্ঞানিক ব্যবস্থাপনা।",
        ["ফেয়লের ১৪ নীতি", "টেলরের বৈজ্ঞানিক ব্যবস্থাপনা", "নীতির গুরুত্ব"],
      ),
      MCH(
        "অধ্যায় ৩ • ২য় পত্র: পরিকল্পনা ও সিদ্ধান্ত গ্রহণ",
        "পরিকল্পনার প্রকারভেদ ও ধাপ এবং সিদ্ধান্ত গ্রহণ প্রক্রিয়া।",
        [
          "পরিকল্পনা — ব্যবস্থাপনার প্রথম কাজ",
          "পরিকল্পনার প্রকারভেদ ও ধাপ",
          "সিদ্ধান্ত গ্রহণ প্রক্রিয়া",
        ],
      ),
      MCH(
        "অধ্যায় ৪ • ২য় পত্র: সংগঠিতকরণ",
        "সংগঠন কাঠামো, কর্তৃত্ব অর্পণ ও কেন্দ্রীকরণ-বিকেন্দ্রীকরণ।",
        [
          "সংগঠনের ধারণা ও কাঠামো",
          "কর্তৃত্ব অর্পণ",
          "কেন্দ্রীকরণ ও বিকেন্দ্রীকরণ",
        ],
      ),
      MCH(
        "অধ্যায় ৫ • ২য় পত্র: কর্মীসংস্থান",
        "মানবসম্পদ পরিকল্পনা, কর্মী সংগ্রহ-নির্বাচন ও প্রশিক্ষণ।",
        [
          "মানবসম্পদ পরিকল্পনা",
          "কর্মী সংগ্রহ ও নির্বাচন",
          "প্রশিক্ষণ ও উন্নয়ন",
        ],
      ),
      MCH(
        "অধ্যায় ৬ • ২য় পত্র: নেতৃত্বদান",
        "নেতৃত্বের প্রকারভেদ ও নেতার গুণাবলি।",
        [
          "নেতৃত্বের ধারণা ও প্রকারভেদ",
          "গণতান্ত্রিক ও স্বৈরতান্ত্রিক নেতৃত্ব",
          "নেতার গুণাবলি",
        ],
      ),
      MCH(
        "অধ্যায় ৭ • ২য় পত্র: প্রেষণা",
        "মাসলো ও হার্জবার্গের প্রেষণা তত্ত্ব এবং আর্থিক-অনার্থিক প্রেষণা।",
        [
          "মাসলোর চাহিদা তত্ত্ব",
          "হার্জবার্গের দ্বি-উপাদান তত্ত্ব",
          "আর্থিক ও অনার্থিক প্রেষণা",
        ],
      ),
      MCH(
        "অধ্যায় ৮ • ২য় পত্র: যোগাযোগ",
        "যোগাযোগ প্রক্রিয়া, মাধ্যম ও প্রতিবন্ধকতা।",
        [
          "যোগাযোগের ধারণা ও প্রক্রিয়া",
          "যোগাযোগের মাধ্যম",
          "যোগাযোগের প্রতিবন্ধকতা",
        ],
      ),
      MCH(
        "অধ্যায় ৯ • ২য় পত্র: সমন্বয়সাধন",
        "সব বিভাগের কাজকে একই লক্ষ্যের দিকে একত্রিত করা — সমন্বয়ের নীতি ও কৌশল।",
        ["সমন্বয়", "সমন্বয়ের নীতি ও গুরুত্ব", "সমন্বয়ের কৌশল"],
      ),
      MCH(
        "অধ্যায় ১০ • ২য় পত্র: নিয়ন্ত্রণ",
        "পরিকল্পনা অনুযায়ী কাজ হচ্ছে কিনা যাচাই, বিচ্যুতি নির্ণয় ও সংশোধন।",
        [
          "নিয়ন্ত্রণ প্রক্রিয়ার ধাপ",
          "সৃজনশীল প্রশ্ন — প্রয়োগ স্তর",
          "নিয়ন্ত্রণের কৌশল",
        ],
      ),
    ],
    questions: [
      MQ(
        2,
        0,
        "একমালিকানা কারবারের প্রধান অসুবিধা কোনটি?",
        [
          "সীমিত দায়",
          "অসীম দায়",
          "নিবন্ধন বাধ্যতামূলক",
          "শেয়ার ইস্যু করা যায় না বলে লাভ কম",
        ],
        1,
        "একমালিকানা কারবারে মালিকের দায় অসীম — কারবারের দেনা মেটাতে প্রয়োজনে ব্যক্তিগত সম্পত্তিও বিক্রি করতে হয়। সীমিত দায় কোম্পানির বৈশিষ্ট্য।",
        "তত্ত্ব: একমালিকানা = সহজ গঠন, পূর্ণ নিয়ন্ত্রণ, গোপনীয়তা; কিন্তু অসীম দায় ও সীমিত মূলধন এর বড় দুর্বলতা।",
      ),
      MQ(
        4,
        0,
        "পাবলিক লিমিটেড কোম্পানির ন্যূনতম সদস্য সংখ্যা কত?",
        ["২ জন", "৭ জন", "২০ জন", "৫০ জন"],
        1,
        "প্রাইভেট লিমিটেডে ন্যূনতম ২ জন, পাবলিক লিমিটেডে ন্যূনতম ৭ জন সদস্য লাগে। সর্বোচ্চ সংখ্যায় প্রাইভেটে ৫০ জনের সীমা থাকলেও পাবলিকে সীমা নেই।",
        "তত্ত্ব: প্রাইভেট লিমিটেড — সদস্য ২–৫০, শেয়ার হস্তান্তরে সীমাবদ্ধতা আছে। পাবলিক লিমিটেড — সদস্য কমপক্ষে ৭, জনগণের কাছে শেয়ার বিক্রি করা যায়।",
      ),
      MQ(
        4,
        1,
        "কোম্পানির ‘পরিমেল নিয়মাবলি’ (Articles of Association) হলো —",
        [
          "কোম্পানির উদ্দেশ্য সম্বলিত দলিল",
          "কোম্পানির অভ্যন্তরীণ পরিচালনার নিয়মাবলি",
          "শেয়ারের মূল্য তালিকা",
          "পরিচালকদের নামের তালিকা",
        ],
        1,
        "উদ্দেশ্য ও ক্ষমতার সীমা থাকে স্মারকলিপিতে (Memorandum)। পরিমেল নিয়মাবলিতে থাকে অভ্যন্তরীণ ব্যবস্থাপনার নিয়ম — সভা, ভোট, পরিচালক নির্বাচন ইত্যাদি।",
        "তত্ত্ব: স্মারকলিপি = কোম্পানির সংবিধান (বাইরের সম্পর্ক)। পরিমেল নিয়মাবলি = অভ্যন্তরীণ নিয়মকানুন। দুটোই নিবন্ধনের সময় জমা দিতে হয়।",
      ),
      MQ(
        12,
        0,
        "ব্যবস্থাপনার প্রথম কাজ কোনটি?",
        ["নিয়ন্ত্রণ", "পরিকল্পনা", "প্রেষণা", "সমন্বয়"],
        1,
        "নিয়ন্ত্রণ বা প্রেষণা দিয়ে শুরু হয় না — কোথায় পৌঁছাতে চাই, কীভাবে যাব, তা ঠিক করাই প্রথম কাজ। বাকি সব কাজ পরিকল্পনার ওপর দাঁড়িয়ে থাকে।",
        "তত্ত্ব: ব্যবস্থাপনার কার্যাবলির ধারা — পরিকল্পনা → সংগঠিতকরণ → কর্মীসংস্থান → নির্দেশনা → প্রেষণা → সমন্বয় → নিয়ন্ত্রণ।",
      ),
      MQ(
        16,
        0,
        "মাসলোর চাহিদা তত্ত্বে সর্বনিম্ন স্তরের চাহিদা কোনটি?",
        [
          "নিরাপত্তার চাহিদা",
          "আত্মবাস্তবায়নের চাহিদা",
          "শারীরবৃত্তীয় চাহিদা",
          "সামাজিক চাহিদা",
        ],
        2,
        "আত্মবাস্তবায়ন সবচেয়ে ওপরের স্তর। সবার আগে পূরণ করতে হয় খাদ্য, পানি, ঘুমের মতো শারীরবৃত্তীয় চাহিদা — নিচের স্তর পূরণ না হলে ওপরের চাহিদা জাগে না।",
        "তত্ত্ব: মাসলোর স্তরক্রম — শারীরবৃত্তীয় → নিরাপত্তা → সামাজিক → মর্যাদা → আত্মবাস্তবায়ন।",
      ),
      MQ(
        13,
        1,
        "কর্তৃত্ব অর্পণ বলতে বোঝায় —",
        [
          "দায়িত্ব থেকে মুক্তি পাওয়া",
          "অধস্তনকে কাজের ক্ষমতা ও দায়িত্ব হস্তান্তর",
          "সব ক্ষমতা নিজের হাতে রাখা",
          "কর্মী ছাঁটাই করা",
        ],
        1,
        "কর্তৃত্ব অর্পণে দায়িত্ব ভাগ হয়, কিন্তু চূড়ান্ত জবাবদিহি ব্যবস্থাপকেরই থাকে — অর্পণ মানে দায় এড়ানো নয়।",
        "তত্ত্ব: কর্তৃত্ব অর্পণের উপাদান তিনটি — দায়িত্ব অর্পণ, কর্তৃত্ব প্রদান ও জবাবদিহি সৃষ্টি।",
      ),
      MQ(
        19,
        0,
        "নিয়ন্ত্রণ প্রক্রিয়ার প্রথম ধাপ কোনটি?",
        [
          "বিচ্যুতি নির্ণয়",
          "মান নির্ধারণ",
          "প্রকৃত কাজ পরিমাপ",
          "সংশোধনমূলক ব্যবস্থা",
        ],
        1,
        "মানই না থাকলে মাপার বা তুলনা করার কিছু থাকে না। তাই প্রথমে কাজের মান/লক্ষ্য নির্ধারণ, তারপর পরিমাপ ও তুলনা।",
        "তত্ত্ব: নিয়ন্ত্রণের ধাপ — মান নির্ধারণ → প্রকৃত ফল পরিমাপ → তুলনা করে বিচ্যুতি নির্ণয় → সংশোধনমূলক ব্যবস্থা।",
      ),
      MQ(
        18,
        0,
        "সমন্বয়কে ব্যবস্থাপনার ‘প্রাণ’ বলা হয়, কারণ —",
        [
          "এটি সবচেয়ে সহজ কাজ",
          "সব বিভাগের কাজকে একই লক্ষ্যের দিকে একত্রিত করে",
          "এতে খরচ কম হয়",
          "এটি শুধু বড় প্রতিষ্ঠানে লাগে",
        ],
        1,
        "প্রতিটি বিভাগ আলাদা কাজ করলেও লক্ষ্য একটাই — সমন্বয় সেই কাজগুলোকে পরস্পরের সাথে মিলিয়ে দেয়, যাতে দ্বৈততা বা সংঘাত না হয়।",
        "তত্ত্ব: সমন্বয় আলাদা কোনো ধাপ নয় — পরিকল্পনা থেকে নিয়ন্ত্রণ পর্যন্ত সব কাজের ভেতর দিয়ে সমন্বয় চলে।",
      ),
      MQ(
        19,
        1,
        "সৃজনশীল প্রশ্নের ‘প্রয়োগ’ স্তরে সাধারণত কী করতে হয়?",
        [
          "সংজ্ঞা মুখস্থ লেখা",
          "শেখা ধারণা উদ্দীপকের পরিস্থিতিতে প্রয়োগ করা",
          "নিজের মতামত দেওয়া",
          "তুলনামূলক বিশ্লেষণ করা",
        ],
        1,
        "সংজ্ঞা লেখা জ্ঞান স্তরের কাজ, মতামত/মূল্যায়ন উচ্চতর দক্ষতার। প্রয়োগ স্তরে পাঠ্যবইয়ের ধারণাটি উদ্দীপকের ঘটনায় কীভাবে খাটে, তা দেখাতে হয়।",
        "তত্ত্ব: সৃজনশীলের ৪ স্তর — জ্ঞান (১), অনুধাবন (২), প্রয়োগ (৩), উচ্চতর দক্ষতা (৪)। প্রতিটি স্তরে উত্তরের ধরন আলাদা।",
      ),
      MQ(
        13,
        0,
        "কার্যভিত্তিক সংগঠন কাঠামো প্রবর্তন করেন কে?",
        ["এফ. ডব্লিউ. টেইলর", "জে. এল. ম্যাসি", "হেনরি ফেয়ল", "আর. এল. কাটজ"],
        0,
        "ফেয়ল প্রশাসনিক ব্যবস্থাপনার নীতির জন্য পরিচিত। কার্যভিত্তিক (Functional) কাঠামোতে বিশেষজ্ঞ ফোরম্যানের ধারণা দেন বৈজ্ঞানিক ব্যবস্থাপনার জনক এফ. ডব্লিউ. টেইলর।",
        "তত্ত্ব: কার্যভিত্তিক সংগঠনে প্রতিটি কাজের জন্য বিশেষজ্ঞ তত্ত্বাবধায়ক থাকেন — শিল্পপ্রতিষ্ঠানের উৎপাদন ইউনিটে এই কাঠামো সর্বোত্তম।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ৪)",
      ),
      MQ(
        13,
        0,
        "কোন সংগঠন কাঠামোতে একজন ঊর্ধ্বতন সর্বময় ক্ষমতার প্রয়োগ করেন?",
        [
          "কমিটি সংগঠন",
          "কার্যভিত্তিক সংগঠন",
          "সরলরৈখিক সংগঠন",
          "ম্যাট্রিক্স সংগঠন",
        ],
        2,
        "কার্যভিত্তিক কাঠামোতে ক্ষমতা একাধিক বিশেষজ্ঞের মধ্যে ভাগ হয়ে যায়। সরলরৈখিক কাঠামোতে কর্তৃত্ব এক লাইনে ওপর থেকে নিচে প্রবাহিত হয় এবং প্রতিটি স্তরের ঊর্ধ্বতন তার ইউনিটে সর্বময় ক্ষমতা প্রয়োগ করেন।",
        "তত্ত্ব: সরলরৈখিক সংগঠন সবচেয়ে সরল ও প্রাচীন রূপ — সামরিক বাহিনীতে এর প্রচলন সবচেয়ে বেশি।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ৪)",
      ),
      MQ(
        9,
        0,
        "নিচের কোনটি ব্যবসায় উদ্যোগের উদাহরণ?",
        [
          "দাতব্য চিকিৎসালয় প্রতিষ্ঠা",
          "পাঠাগার প্রতিষ্ঠা",
          "বাজারে ঔষধ বিক্রির দোকান খোলা",
          "শখের বসে সবজি বাগান করা",
        ],
        2,
        "ব্যবসায় উদ্যোগের শর্ত হলো মুনাফার উদ্দেশ্য ও ঝুঁকি গ্রহণ। দাতব্য প্রতিষ্ঠান ও শখের কাজে মুনাফার উদ্দেশ্য নেই; ঔষধের দোকান ঝুঁকি নিয়ে মুনাফার জন্যই খোলা হয়।",
        "তত্ত্ব: উদ্যোগ = ঝুঁকি নিয়ে নতুন ব্যবসায় বা পণ্য চালু করা। উদ্যোক্তার অত্যাবশ্যকীয় গুণ হলো ঝুঁকি গ্রহণের মানসিকতা।",
        "model:মডেল টেস্ট — Online Model Test (১ম পত্র, অধ্যায় ১০)",
      ),
      MQ(
        9,
        0,
        "উদ্যোক্তার অত্যাবশ্যকীয় গুণ কোনটি?",
        [
          "দূরদৃষ্টি",
          "সিদ্ধান্ত গ্রহণের সামর্থ্য",
          "ধৈর্য ও কষ্ট সহিষ্ণুতা",
          "ঝুঁকি গ্রহণের মানসিকতা",
        ],
        3,
        "বাকি গুণগুলোও দরকারি, কিন্তু উদ্যোগের প্রাণই হলো অনিশ্চয়তার মধ্যে ঝুঁকি নেওয়ার মানসিকতা — এ ছাড়া নতুন ব্যবসায় শুরুই হয় না।",
        "তত্ত্ব: ঝুঁকি গ্রহণ উদ্যোক্তার ব্যক্তিগত গুণ। উদ্যোক্তা হিসাব করা (Calculated) ঝুঁকি নেন, জুয়া খেলেন না।",
        "model:মডেল টেস্ট — Online Model Test (১ম পত্র, অধ্যায় ১০)",
      ),
      MQ(
        11,
        1,
        "পার্থক্যমূলক মজুরি প্রথা (Differential Piece Rate) প্রবর্তন করেন—",
        [
          "এফ. ডব্লিউ. টেইলর",
          "লুকা প্যাসিওলি",
          "এলটন মেয়ো",
          "ম্যাক্স ওয়েবার",
        ],
        0,
        "প্যাসিওলি দুতরফা দাখিলা পদ্ধতি, মেয়ো মানবিক সম্পর্ক মতবাদ ও ওয়েবার আমলাতন্ত্রের জন্য পরিচিত। দক্ষ শ্রমিককে বেশি হারে মজুরি দেওয়ার পার্থক্যমূলক প্রথা টেইলরের বৈজ্ঞানিক ব্যবস্থাপনার অংশ।",
        "তত্ত্ব: টেইলরের কৌশলসমূহ — সময় সমীক্ষা, গতি সমীক্ষা, পার্থক্যমূলক মজুরি প্রথা ও কার্যভিত্তিক ফোরম্যানশিপ।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        11,
        0,
        "আধুনিক ব্যবস্থাপনার জনক কে?",
        [
          "এফ. ডব্লিউ. টেইলর",
          "হেনরি ফেয়ল",
          "পি. এফ. ড্রাকার",
          "এস. পি. রবিন্স",
        ],
        1,
        "টেইলর বৈজ্ঞানিক ব্যবস্থাপনার জনক। ব্যবস্থাপনার ১৪টি নীতি ও প্রশাসনিক কার্যাবলি দিয়ে আধুনিক ব্যবস্থাপনার ভিত্তি দেন হেনরি ফেয়ল — তাই তাকে আধুনিক ব্যবস্থাপনার জনক বলা হয়।",
        "তত্ত্ব: ফেয়লের ১৪ নীতির মধ্যে রয়েছে — কার্যবিভাগ, কর্তৃত্ব, শৃঙ্খলা, আদেশের ঐক্য, নির্দেশনার ঐক্য ও দলগত মনোবল (Esprit de corps)।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ২)",
      ),
      MQ(
        10,
        0,
        "বৈজ্ঞানিক ব্যবস্থাপনা তত্ত্বের জনক কে?",
        ["হেনরি ফেয়ল", "এফ. ডব্লিউ. টেইলর", "জর্জ আর. টেরি", "এল. এ. অ্যালেন"],
        1,
        "ফেয়ল প্রশাসনিক ব্যবস্থাপনা তত্ত্বের জন্য বিখ্যাত। কারখানা পর্যায়ে সময় ও গতি সমীক্ষা দিয়ে কাজের বৈজ্ঞানিক পদ্ধতি প্রতিষ্ঠা করেন টেইলর — তাই তিনি বৈজ্ঞানিক ব্যবস্থাপনার জনক।",
        "তত্ত্ব: টেইলরের বই ‘The Principles of Scientific Management’ (১৯১১); ফেয়লের বই ‘Industrial and General Administration’ (১৯১৬)।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ১)",
      ),
      MQ(
        10,
        0,
        "‘Management’ শব্দটি কোন দেশের শব্দ থেকে এসেছে?",
        ["ইটালি", "কানাডা", "জার্মানি", "বাংলাদেশ"],
        0,
        "Management শব্দের উৎপত্তি ইতালীয় ‘Maneggiare’ থেকে, যার অর্থ হাতে নিয়ন্ত্রণ বা পরিচালনা করা — ঘোড়াকে প্রশিক্ষণ দেওয়ার অর্থে শব্দটি প্রথম ব্যবহৃত হতো।",
        "তত্ত্ব: Maneggiare → ফরাসি Mesnager → ইংরেজি Management। শব্দের মূল অর্থই ‘দক্ষ হাতে পরিচালনা করা’।",
        "model:মডেল টেস্ট — Online Model Test (২য় পত্র, অধ্যায় ১)",
      ),
      MQ(
        0,
        0,
        "ব্যবসায় হলো মুনাফা অর্জনের উদ্দেশ্যে—",
        [
          "উৎপাদন, বণ্টন ও এর সহায়ক কাজের সমষ্টি",
          "পণ্য বিনিময় ও সহায়ক কাজের সমষ্টি",
          "পণ্য বিনিময় ও বণ্টন কাজের সমষ্টি",
          "ঝুঁকি ও অনিশ্চয়তার সমষ্টি",
        ],
        0,
        "ব্যবসায় শুধু বিনিময় নয় — উৎপাদন থেকে শুরু করে বণ্টন ও তার সহায়ক কাজ (পরিবহন, গুদামজাত, বিমা, ব্যাংকিং) সব মিলিয়েই ব্যবসায়। শুধু বিনিময় ও বণ্টনের অংশটিকে বলা হয় বাণিজ্য।",
        "তত্ত্ব: ব্যবসায় = শিল্প (উৎপাদন) + বাণিজ্য (বণ্টন ও সহায়ক কাজ)। বাণিজ্য ব্যবসায়ের একটি অংশ মাত্র।",
        "board:ঢাকা বোর্ড ২০২২",
      ),
      MQ(
        0,
        2,
        "বাণিজ্যের ঝুঁকিগত বাধা দূর করে কোনটি?",
        ["ব্যাংক", "বিমা", "পরিবহন", "বাজারজাতকরণ প্রসার"],
        1,
        "পরিবহন স্থানগত বাধা, ব্যাংক অর্থসংক্রান্ত বাধা দূর করে। অগ্নিকাণ্ড, চুরি ও দুর্ঘটনার মতো ঝুঁকির ক্ষতি পূরণের ব্যবস্থা করে বিমা — তাই বাণিজ্যের ঝুঁকিগত বাধা দূর করে বিমা।",
        "তত্ত্ব: বাণিজ্যের সহায়ক কাজ — পরিবহন (স্থানগত বাধা), গুদামজাতকরণ (সময়গত বাধা), বিমা (ঝুঁকিগত বাধা), ব্যাংক (অর্থসংক্রান্ত বাধা), বিজ্ঞাপন (তথ্যগত বাধা)।",
        "board:ঢাকা বোর্ড ২০২২",
      ),
      MQ(
        11,
        0,
        "ব্যবস্থাপনার কোন নীতি দ্বৈত অধীনতা অনুমোদন করে না?",
        [
          "কর্তৃত্ব ও দায়িত্বের সমতা",
          "আদেশের ঐক্য",
          "নির্দেশনার ঐক্য",
          "ভারসাম্য",
        ],
        1,
        "দ্বৈত অধীনতা মানে একজন কর্মীর দুজন ঊর্ধ্বতনের কাছ থেকে আদেশ পাওয়া। ফেয়লের ‘আদেশের ঐক্য’ নীতি অনুযায়ী প্রত্যেক অধস্তন শুধু একজন ঊর্ধ্বতনের কাছ থেকেই আদেশ পাবেন — তাই এই নীতি দ্বৈত অধীনতা অনুমোদন করে না। নির্দেশনার ঐক্য হলো এক পরিকল্পনা ও এক নেতার নীতি।",
        "তত্ত্ব: আদেশের ঐক্য — একজন অধস্তন, একজন বস। নির্দেশনার ঐক্য — একই লক্ষ্যের কাজের জন্য একটিই পরিকল্পনা ও একজন প্রধান।",
        "board:ঢাকা বোর্ড ২০২২",
      ),
      MQ(
        3,
        2,
        "কোন কারণে অংশীদারি ব্যবসায়ের বিলোপসাধন ঘটতে পারে?",
        [
          "অংশীদারের মৃত্যু",
          "আস্থার অভাব",
          "মূলধন কমে যাওয়া",
          "নিবন্ধিত না হওয়া",
        ],
        0,
        "আস্থার অভাব বা মূলধন কমে যাওয়া ব্যবসায়ের সমস্যা হলেও আইনত বিলোপের কারণ নয়। অংশীদারের মৃত্যু, দেউলিয়া হওয়া বা পাগল হয়ে গেলে — চুক্তিতে বিপরীত শর্ত না থাকলে — কারবারের বিলোপসাধন ঘটে। নিবন্ধন অংশীদারিতে বাধ্যতামূলকই নয়।",
        "তত্ত্ব: বাধ্যতামূলক বিলোপের কারণ — সব অংশীদারের (বা একজন ছাড়া সবার) মৃত্যু বা দেউলিয়া, ব্যবসায় অবৈধ হয়ে যাওয়া। আদালতের মাধ্যমেও বিলোপ হতে পারে।",
        "board:ঢাকা বোর্ড ২০২১",
      ),
      MQ(
        4,
        2,
        "কোম্পানির স্মারকলিপির ৪র্থ ধারা কোনটি?",
        ["উদ্দেশ্য ধারা", "মূলধন ধারা", "সম্মতি ধারা", "দায় ধারা"],
        3,
        "স্মারকলিপির ধারাগুলোর ক্রম নির্দিষ্ট: ১ম নাম ধারা, ২য় নিবন্ধিত কার্যালয়ের ঠিকানা, ৩য় উদ্দেশ্য, ৪র্থ দায়, ৫ম মূলধন ও ৬ষ্ঠ সম্মতি (সাবস্ক্রিপশন) ধারা। তাই ৪র্থ ধারা হলো দায় ধারা।",
        "তত্ত্ব: দায় ধারায় সদস্যদের দায় সীমিত নাকি অসীম তা উল্লেখ থাকে। উদ্দেশ্য ধারা (৩য়) কোম্পানির ক্ষমতার সীমা নির্ধারণ করে।",
        "board:ঢাকা বোর্ড ২০১৯",
      ),
      MQ(
        11,
        2,
        "‘ব্যবস্থাপনা সর্বজনীন’ — এ কথাটি কে বলেছেন?",
        ["সক্রেটিস", "অ্যাডাম স্মিথ", "থমাস মুর", "জেমস ওয়াট"],
        0,
        "অ্যাডাম স্মিথ শ্রম বিভাগ, থমাস মুর কাল্পনিক রাষ্ট্রচিন্তা ও জেমস ওয়াট বাষ্পীয় ইঞ্জিনের জন্য পরিচিত। ব্যবস্থাপনা সব ক্ষেত্রে প্রযোজ্য — এই সর্বজনীনতার কথাটি বলেছেন দার্শনিক সক্রেটিস।",
        "তত্ত্ব: ব্যবস্থাপনার সর্বজনীনতা মানে ব্যবস্থাপনার নীতি ও কৌশল ব্যবসায়, সরকার, শিক্ষা, ধর্মীয় প্রতিষ্ঠান — সব ধরনের সংগঠনেই সমানভাবে প্রযোজ্য।",
        "model:মডেল টেস্ট — মডেল টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        12,
        0,
        "পরিকল্পনার সংখ্যাত্মক প্রকাশকে কী বলা হয়?",
        ["লক্ষ্য", "বাজেট", "পলিসি", "স্ট্র্যাটেজি"],
        1,
        "লক্ষ্য হলো পৌঁছানোর গন্তব্য, পলিসি সিদ্ধান্তের নির্দেশনা। পরিকল্পনাকে যখন টাকা ও সংখ্যার অঙ্কে প্রকাশ করা হয়, তখনই তা বাজেটে রূপ নেয়।",
        "তত্ত্ব: বাজেট = ভবিষ্যৎ পরিকল্পনার সংখ্যাত্মক প্রকাশ। বাজেট একই সাথে পরিকল্পনা ও নিয়ন্ত্রণের হাতিয়ার হিসেবে কাজ করে।",
        "model:মডেল টেস্ট — মডেল টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        19,
        2,
        "নিয়ন্ত্রণের আধুনিক পদ্ধতি কোনটি?",
        ["সংখ্যাত্মক প্রকাশ", "পার্ট (PERT)", "বাজেট", "BEP"],
        3,
        "অন্য পদ্ধতিগুলো পরিকল্পনা বা প্রচলিত নিয়ন্ত্রণের সাথে যুক্ত; সমচ্ছেদ বিন্দু (BEP) বিশ্লেষণ করে কোন স্তরে লাভ-লোকসান শূন্য হয় তা নির্ণয় করাই এই প্রশ্নে নিয়ন্ত্রণের আধুনিক পদ্ধতি হিসেবে ধরা হয়েছে।",
        "তত্ত্ব: BEP (Break-Even Point) — যে বিক্রয় স্তরে মোট আয় ও মোট ব্যয় সমান হয়, লাভও নয় লোকসানও নয়। এই বিন্দু জানা থাকলে ব্যবস্থাপনা সহজে বিচ্যুতি ধরে সংশোধনমূলক ব্যবস্থা নিতে পারে।",
        "model:মডেল টেস্ট — মডেল টেস্ট পেপার ২০২৪ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        0,
        "বাংলাদেশের জনশক্তি, উর্বর ভূমি এবং প্রাকৃতিক সম্পদকে যথার্থরূপে কাজে লাগানোর জন্য কোনটি প্রয়োজন?",
        ["বিদেশি বিনিয়োগ", "মূলধন", "ব্যবস্থাপনা", "উদ্যোগ"],
        2,
        "শুধু মূলধন বা বিদেশি বিনিয়োগ থাকলেই সম্পদ কাজে লাগে না — সম্পদকে পরিকল্পিতভাবে সমন্বয় করে উৎপাদনে রূপ দেওয়ার কাজটি ব্যবস্থাপনার। সুষ্ঠু ব্যবস্থাপনা ছাড়া প্রচুর সম্পদও অব্যবহৃত থেকে যায়।",
        "তত্ত্ব: ব্যবস্থাপনা ভূমি, শ্রম ও মূলধনের মতো উপকরণগুলোকে সমন্বিত করে কাঙ্ক্ষিত লক্ষ্যে পৌঁছায় — তাই সম্পদের যথাযথ ব্যবহারের পূর্বশর্ত দক্ষ ব্যবস্থাপনা।",
        "model:মডেল টেস্ট — eprostuti প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        0,
        "উদ্দীপক: সামির উদ্দিন এককভাবে ব্যবসায় প্রতিষ্ঠা করেছেন — তিনি নিজে মূলধন জোগান দেন ও সব ঝুঁকি নিজে বহন করেন। সামির উদ্দিন কোন ধরনের ব্যবসায় প্রতিষ্ঠা করেছেন?",
        ["অংশীদারি", "একমালিকানা", "যৌথমূলধনী", "সমবায়"],
        1,
        "অংশীদারিতে মালিক একাধিক জন, যৌথমূলধনীতে শেয়ারহোল্ডার অনেক। মালিক মাত্র একজন, তিনিই মূলধন দেন, লাভ-লোকসান ও ঝুঁকি একাই বহন করেন — এটাই একমালিকানা ব্যবসায়ের সংজ্ঞা।",
        "তত্ত্ব: একমালিকানা ব্যবসায় — একজন মালিক, অসীম দায়, পৃথক আইনগত সত্তা নেই, গঠন সবচেয়ে সহজ। মালিক ও ব্যবসায় আইনত একই ব্যক্তি বলে বিবেচিত হয়।",
        "model:মডেল টেস্ট — eprostuti প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        0,
        2,
        "ট্রেড (ক্রয়-বিক্রয়) কোন ধরনের বাধা দূর করে?",
        ["স্বত্বগত বাধা", "প্রচারগত বাধা", "অর্থগত বাধা", "রূপগত বাধা"],
        0,
        "রূপগত বাধা দূর করে শিল্প, অর্থগত বাধা দূর করে ব্যাংক। ক্রয়-বিক্রয়ের মাধ্যমে পণ্যের মালিকানা উৎপাদকের কাছ থেকে ভোক্তার কাছে যায় — অর্থাৎ স্বত্ব বা মালিকানাগত বাধা দূর হয়।",
        "তত্ত্ব: বাণিজ্যের বাধাসমূহ — স্বত্বগত (ক্রয়-বিক্রয়/ট্রেড), স্থানগত (পরিবহন), সময়গত (গুদামজাতকরণ), ঝুঁকিগত (বিমা), অর্থগত (ব্যাংক) ও তথ্যগত (বিজ্ঞাপন)।",
        "model:মডেল টেস্ট — eprostuti প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "কোন পরিবেশের প্রভাবে বাংলাদেশের পাটের স্বর্ণযুগ সূচিত হয়েছিল?",
        [
          "অর্থনৈতিক পরিবেশ",
          "প্রাকৃতিক পরিবেশ",
          "সামাজিক পরিবেশ",
          "প্রযুক্তিগত পরিবেশ",
        ],
        1,
        "পাট চাষ নির্ভর করে উর্বর পলিমাটি, পর্যাপ্ত বৃষ্টিপাত ও নদ-নদীর ওপর — এগুলো সবই প্রাকৃতিক পরিবেশের উপাদান। এই অনুকূল প্রকৃতিই বাংলাদেশে পাটের স্বর্ণযুগ এনেছিল।",
        "তত্ত্ব: ব্যবসায়ের প্রাকৃতিক পরিবেশ — ভৌগোলিক অবস্থান, জলবায়ু, মাটি ও প্রাকৃতিক সম্পদ। কৃষিভিত্তিক শিল্পে প্রাকৃতিক পরিবেশের প্রভাব সবচেয়ে বেশি।",
        "model:মডেল টেস্ট — eprostuti প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        0,
        "শুধু ট্রেড লাইসেন্স সংগ্রহ করে ব্যবসায় পরিচালনা করতে পারে কোন সংগঠন?",
        [
          "একমালিকানা ব্যবসায়",
          "পাবলিক লিমিটেড কোম্পানি",
          "সমবায় সমিতি",
          "অংশীদারি ব্যবসায়",
        ],
        0,
        "কোম্পানির জন্য নিবন্ধন ও স্মারকলিপি, সমবায়ের জন্য সমবায় অফিসের নিবন্ধন বাধ্যতামূলক। একমালিকানা ব্যবসায়ে এসব লাগে না — পৌরসভা/ইউনিয়ন পরিষদ থেকে ট্রেড লাইসেন্স নিলেই ব্যবসায় শুরু করা যায়।",
        "তত্ত্ব: একমালিকানা ব্যবসায় গঠন সবচেয়ে সহজ — কোনো আইনগত আনুষ্ঠানিকতা ছাড়াই শুধু ট্রেড লাইসেন্স সংগ্রহ করেই এটি শুরু করা যায়; পৃথক আইনগত সত্তাও নেই।",
        "board:রাজশাহী বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        2,
        "নিচের কোনটি একমালিকানা ব্যবসায়ের উপযুক্ত ক্ষেত্র? i. সেলুন ii. ইন্টারন্যাশনাল হোটেল iii. মৌসুমি ফলের দোকান; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        1,
        "ইন্টারন্যাশনাল হোটেলে বিপুল মূলধন ও অনেক জনবল লাগে — একমালিকানায় সম্ভব নয়। সেলুন ও মৌসুমি ফলের দোকান ছোট পুঁজি ও সীমিত পরিসরে চলে, তাই একমালিকানার উপযুক্ত ক্ষেত্র।",
        "তত্ত্ব: একমালিকানার উপযুক্ত ক্ষেত্র — কম মূলধন, ছোট পরিসর, ব্যক্তিগত সেবা ও স্থানীয় চাহিদানির্ভর ব্যবসায় (সেলুন, মুদি দোকান, মৌসুমি ফলের দোকান)।",
        "board:ঢাকা বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        5,
        0,
        "আইন অনুযায়ী প্রাথমিক সমবায় সমিতির ন্যূনতম সদস্য সংখ্যা কত?",
        ["১০ জন", "২০ জন", "৫০ জন", "১০০ জন"],
        1,
        "সমবায় সমিতি আইন অনুযায়ী প্রাথমিক সমবায় সমিতি গঠনে কমপক্ষে ২০ জন সদস্য লাগে। এর কম সদস্য হলে সমিতি নিবন্ধন পায় না। ১০ জন হলো কোম্পানির ক্ষেত্রে প্রযোজ্য নয় — পাবলিক লিমিটেডে ন্যূনতম সদস্য ৭ জন।",
        "তত্ত্ব: সমবায়ের স্তর — প্রাথমিক সমিতি (ব্যক্তি সদস্য, ন্যূনতম ২০ জন), কেন্দ্রীয় সমিতি (কমপক্ষে ১০টি প্রাথমিক সমিতি), জাতীয় সমিতি। সদস্য সংখ্যাই স্তর চেনার সহজ উপায়।",
        "board:ঢাকা বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "ব্যবসায়ের ওপর প্রভাব বিস্তারকারী প্রাকৃতিক পরিবেশের উপাদান কোনটি?",
        ["নৈতিকতা ও মূল্যবোধ", "ধর্ম", "জলবায়ু", "মানবসম্পদ"],
        2,
        "নৈতিকতা, ধর্ম ও মানবসম্পদ সামাজিক-সাংস্কৃতিক পরিবেশের উপাদান। জলবায়ু, ভূপ্রকৃতি ও প্রাকৃতিক সম্পদ প্রকৃতি থেকে পাওয়া — এগুলোই প্রাকৃতিক পরিবেশের উপাদান, যা পণ্যের ধরন ও উৎপাদনকে প্রভাবিত করে।",
        "তত্ত্ব: ব্যবসায় পরিবেশের উপাদান — প্রাকৃতিক (জলবায়ু, ভূমি, খনিজ), সামাজিক (ধর্ম, রীতিনীতি, শিক্ষা), অর্থনৈতিক, রাজনৈতিক, প্রযুক্তিগত ও আইনগত।",
        "board:দিনাজপুর বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        5,
        1,
        "টাঙ্গুয়ার হাওড়ের অংশবিশেষ লিজ নিয়ে ৫০ জন মৎস্য চাষি নিজেদের আর্থিক উন্নয়নের লক্ষ্যে মাছ চাষ শুরু করেন এবং উৎপাদিত মাছ ঢাকায় বিক্রি করেন। সাংগঠনিক স্তরের ভিত্তিতে উদ্দীপকের সমবায় সমিতিটি কোন ধরনের?",
        [
          "কেন্দ্রীয় সমবায় সমিতি",
          "প্রাথমিক সমবায় সমিতি",
          "জাতীয় সমবায় সমিতি",
          "আঞ্চলিক সমবায় সমিতি",
        ],
        1,
        "ব্যক্তি সদস্যদের নিয়ে স্থানীয় পর্যায়ে গঠিত সমিতিই প্রাথমিক সমবায় সমিতি। কয়েকটি প্রাথমিক সমিতি মিলে কেন্দ্রীয়, আর কেন্দ্রীয় সমিতিগুলো মিলে জাতীয় সমিতি গঠিত হয় — এখানে সরাসরি চাষিরাই সদস্য।",
        "তত্ত্ব: সাংগঠনিক স্তর অনুযায়ী সমবায় — প্রাথমিক (ব্যক্তি সদস্য), কেন্দ্রীয় (প্রাথমিক সমিতি সদস্য), জাতীয় (কেন্দ্রীয় সমিতি সদস্য)। প্রাথমিক সমিতিতে ন্যূনতম ২০ জন সদস্য লাগে।",
        "board:রাজশাহী বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        0,
        "পাবলিক লিমিটেড কোম্পানিতে ন্যূনতম কতজন পরিচালক থাকে?",
        ["২ জন", "৩ জন", "৫ জন", "৭ জন"],
        1,
        "প্রাইভেট লিমিটেডে ন্যূনতম ২ জন পরিচালক হলেই চলে, কিন্তু কোম্পানি আইন ১৯৯৪ অনুযায়ী পাবলিক লিমিটেড কোম্পানিতে ন্যূনতম ৩ জন পরিচালক থাকা বাধ্যতামূলক। ৭ জন হলো পাবলিক লিমিটেডের ন্যূনতম সদস্য সংখ্যা — পরিচালক নয়।",
        "তত্ত্ব: পাবলিক লিমিটেড — ন্যূনতম সদস্য ৭, সর্বোচ্চ শেয়ার দ্বারা সীমাবদ্ধ; ন্যূনতম পরিচালক ৩ জন। প্রাইভেট লিমিটেড — সদস্য ২–৫০, পরিচালক ন্যূনতম ২ জন।",
        "board:রাজশাহী বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        15,
        1,
        "কোন ধরনের নেতৃত্বে অধীনস্থদের মতামত ও পরামর্শকে গুরুত্ব দিয়ে সিদ্ধান্ত নেওয়া হয়?",
        [
          "স্বৈরতান্ত্রিক নেতৃত্ব",
          "গণতান্ত্রিক নেতৃত্ব",
          "মুক্তপ্রবাহী (লাগামহীন) নেতৃত্ব",
          "আমলাতান্ত্রিক নেতৃত্ব",
        ],
        1,
        "স্বৈরতান্ত্রিক নেতা একাই সিদ্ধান্ত নেন, মতামত নেন না। গণতান্ত্রিক নেতৃত্বে নেতা অধীনস্থদের সাথে আলোচনা ও মতামতের ভিত্তিতে সিদ্ধান্ত নেন — এতে কর্মীদের মনোবল ও দায়বদ্ধতা বাড়ে।",
        "তত্ত্ব: নেতৃত্বের ধরন — স্বৈরতান্ত্রিক (একক সিদ্ধান্ত), গণতান্ত্রিক/অংশগ্রহণমূলক (আলোচনা করে সিদ্ধান্ত), মুক্তপ্রবাহী (অধীনস্থরাই সিদ্ধান্ত নেয়)।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        14,
        1,
        "কর্মী নির্বাচন প্রক্রিয়ার সর্বশেষ ধাপ কোনটি?",
        [
          "আবেদনপত্র গ্রহণ",
          "লিখিত পরীক্ষা গ্রহণ",
          "স্বাস্থ্য পরীক্ষা ও নিয়োগ",
          "শূন্য পদের বিজ্ঞপ্তি প্রকাশ",
        ],
        2,
        "বিজ্ঞপ্তি, আবেদন গ্রহণ ও লিখিত পরীক্ষা নির্বাচনের শুরুর দিকের ধাপ। সব পরীক্ষায় উত্তীর্ণ প্রার্থীর স্বাস্থ্য পরীক্ষা শেষে নিয়োগপত্র দেওয়ার মাধ্যমেই নির্বাচন প্রক্রিয়া সম্পন্ন হয়।",
        "তত্ত্ব: নির্বাচনের ধাপ — আবেদন সংগ্রহ → বাছাই → লিখিত পরীক্ষা → সাক্ষাৎকার → স্বাস্থ্য পরীক্ষা → নিয়োগ। নির্বাচন হলো প্রার্থীদের মধ্য থেকে যোগ্যতমকে বেছে নেওয়া।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        1,
        "ব্যবসায় পরিবেশের অভ্যন্তরীণ উপাদান কোনটি?",
        ["ক্রেতা", "শ্রমিক-কর্মী", "ঋণদাতা", "প্রতিযোগী"],
        1,
        "ক্রেতা, ঋণদাতা ও প্রতিযোগী—এরা সবাই প্রতিষ্ঠানের বাইরের পক্ষ, তাই এদের বাহ্যিক পরিবেশের উপাদান ভাবতে হবে; ভেতরে কাজ করা শ্রমিক-কর্মীকেই অভ্যন্তরীণ উপাদান বলা হয়।",
        "তত্ত্ব: অভ্যন্তরীণ পরিবেশ প্রতিষ্ঠানের নিজের নিয়ন্ত্রণে থাকে—মালিক, শ্রমিক-কর্মী, ব্যবস্থাপনা এর অন্তর্ভুক্ত; ক্রেতা, প্রতিযোগী ও ঋণদাতা বাহ্যিক পরিবেশের উপাদান।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — ব্যবসায় পরিবেশের অভ্যন্তরীণ উপাদান",
      ),
      MQ(
        3,
        0,
        "যে অংশীদারি ব্যবসায়ের চুক্তিপত্রে মেয়াদকাল উল্লেখ থাকে না তাকে বলে—",
        [
          "সীমিত অংশীদারি ব্যবসায়",
          "ঐচ্ছিক অংশীদারি ব্যবসায়",
          "সাধারণ অংশীদারি ব্যবসায়",
          "অনির্দিষ্ট অংশীদারি ব্যবসায়",
        ],
        1,
        "চুক্তিপত্রে মেয়াদ না থাকলে তাকে সীমিত বা সাধারণ অংশীদারি বলা যায় না; মেয়াদহীন অংশীদারিকে ঐচ্ছিক (ইচ্ছাধীন) অংশীদারি বলে, কারণ যেকোনো অংশীদার নোটিশ দিয়ে তা ভেঙে দিতে পারে।",
        "তত্ত্ব: অংশীদারি চুক্তিপত্রে মেয়াদকাল উল্লেখ না থাকলে সেই অংশীদারি ব্যবসায়কে ঐচ্ছিক অংশীদারি ব্যবসায় বলে।",
        "board:যশোর বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        6,
        0,
        "রাষ্ট্রীয় ব্যবসায়ের মূল লক্ষ্য কোনটি?",
        [
          "মুনাফা অর্জন",
          "জনকল্যাণ",
          "আঞ্চলিক বৈষম্য দূরীকরণ",
          "মূল্যের স্থিতিশীলতা রক্ষা",
        ],
        1,
        "মুনাফা অর্জন বেসরকারি ব্যবসায়ের মূল লক্ষ্য; আঞ্চলিক বৈষম্য দূরীকরণ ও মূল্যের স্থিতিশীলতা রাষ্ট্রীয় ব্যবসায়ের গৌণ উদ্দেশ্য হতে পারে, কিন্তু মূল লক্ষ্য জনকল্যাণ সাধন।",
        "তত্ত্ব: রাষ্ট্রীয় ব্যবসায় সরকারের মালিকানায় পরিচালিত হয় এবং এর মূল লক্ষ্য মুনাফা নয়, জনকল্যাণ সাধন।",
        "board:ঢাকা বোর্ড ২০১৭ — হুবহু",
      ),
      MQ(
        6,
        1,
        "বাংলাদেশ সড়ক পরিবহণ সংস্থা (BRTC) কোন ধরনের সংগঠন?",
        [
          "বিভাগীয় সংগঠন",
          "সরকারি সংস্থা",
          "সরকারি কোম্পানি",
          "স্বায়ত্তশাসিত সংগঠন",
        ],
        3,
        "BRTC কোনো মন্ত্রণালয়ের সরাসরি বিভাগ নয় এবং শেয়ারভিত্তিক সরকারি কোম্পানিও নয়; এটি নিজস্ব আইনে গঠিত ও নিজস্বভাবে পরিচালিত স্বায়ত্তশাসিত সংগঠন।",
        "তত্ত্ব: রাষ্ট্রীয় প্রতিষ্ঠানের প্রকারভেদ হলো বিভাগীয় সংগঠন, সরকারি কর্পোরেশন বা সংস্থা, সরকারি কোম্পানি ও স্বায়ত্তশাসিত সংগঠন; BRTC স্বায়ত্তশাসিত সংগঠনের উদাহরণ।",
        "board:সকল বোর্ড ২০১৮ — হুবহু",
      ),
      MQ(
        8,
        0,
        "অনলাইনে পণ্যসামগ্রী বিক্রয়ের প্রক্রিয়াকে কী বলা হয়?",
        ["ট্রেড", "ই-কমার্স", "হোমসার্ভিস", "বাণিজ্য"],
        1,
        "ট্রেড ও বাণিজ্য সাধারণ কেনাবেচা বোঝায়, হোমসার্ভিস বাড়িতে সেবা দেওয়া বোঝায়; ইন্টারনেটের মাধ্যমে পণ্য কেনাবেচার প্রক্রিয়ার নির্দিষ্ট নামই ই-কমার্স।",
        "তত্ত্ব: ইন্টারনেটের মাধ্যমে পণ্য ও সেবা কেনাবেচা ও অর্থ লেনদেনের প্রক্রিয়াকে ই-কমার্স (Electronic Commerce) বলে।",
        "board:ঢাকা বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        8,
        1,
        "ই-ব্যাংকিং দৈনিক কত ঘণ্টা গ্রাহকসেবা প্রদান করে?",
        ["৮", "১২", "১৬", "২৪"],
        3,
        "প্রথাগত ব্যাংক নির্দিষ্ট সময়ে খোলে, কিন্তু ই-ব্যাংকিং অনলাইনভিত্তিক বলে দিন-রাত যেকোনো সময় চলে; তাই ৮, ১২ বা ১৬ ঘণ্টা নয়, সঠিক উত্তর ২৪ ঘণ্টা।",
        "তত্ত্ব: ই-ব্যাংকিং তথ্য ও যোগাযোগ প্রযুক্তিনির্ভর সেবা, যা দিনে ২৪ ঘণ্টা ও সপ্তাহে ৭ দিন গ্রাহকসেবা দেয়।",
        "board:কুমিল্লা বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        14,
        0,
        "মানবসম্পদ ব্যবস্থাপনার প্রথম কাজ কী?",
        [
          "কর্মী সংগ্রহ",
          "কর্মী নির্বাচন",
          "মানবসম্পদ পরিকল্পনা",
          "প্রশিক্ষণ ও উন্নয়ন",
        ],
        2,
        "কর্মী সংগ্রহ, নির্বাচন বা প্রশিক্ষণ—কোনোটাই আগে হয় না; আগে ঠিক করতে হয় কতজন ও কেমন কর্মী কখন লাগবে, আর সেই নির্ধারণই মানবসম্পদ পরিকল্পনা।",
        "তত্ত্ব: মানবসম্পদ ব্যবস্থাপনার প্রথম কাজ মানবসম্পদ পরিকল্পনা—ভবিষ্যতে প্রয়োজনীয় কর্মীর সংখ্যা ও ধরন পূর্বানুমান করা; এরপর কর্মী সংগ্রহ, নির্বাচন ও প্রশিক্ষণ আসে।",
        "board:রাজশাহী বোর্ড ২০২৫ — হুবহু",
      ),
      MQ(
        17,
        0,
        "যোগাযোগ প্রক্রিয়ার সর্বশেষ উপাদান কোনটি?",
        ["প্রাপক", "ডিকোডিং", "তথ্যের উৎস", "ফলাবর্তন"],
        3,
        "প্রাপক ও ডিকোডিং প্রক্রিয়ার মাঝের ধাপ; তথ্যের উৎস শুরুর ধাপ। প্রাপকের প্রতিক্রিয়া প্রেরকের কাছে ফিরে আসাই শেষ ধাপ, যাকে ফলাবর্তন বলে।",
        "তত্ত্ব: যোগাযোগ প্রক্রিয়ার ধাপগুলো হলো প্রেরক, বার্তা, এনকোডিং, মাধ্যম, ডিকোডিং, প্রাপক ও ফলাবর্তন; ফলাবর্তন (ফিডব্যাক) সর্বশেষ উপাদান।",
        "board:কুমিল্লা বোর্ড ২০১৭ — হুবহু",
      ),
      MQ(
        17,
        1,
        "মৌখিক যোগাযোগের মাধ্যম হলো— i. আলোচনা ii. টেলিফোন iii. সাক্ষাৎকার; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "আলোচনা, টেলিফোন ও সাক্ষাৎকার—তিনটিতেই মুখে কথা বলে যোগাযোগ হয়, তাই কোনো একটিকে বাদ দেওয়া যাবে না; তিনটি মিলিয়েই সঠিক উত্তর।",
        "তত্ত্ব: মৌখিক যোগাযোগের মাধ্যম হলো মুখে কথা বলে তথ্য আদান-প্রদান—আলোচনা, টেলিফোন, সাক্ষাৎকার, সভা ইত্যাদি এর অন্তর্ভুক্ত।",
        "board:কুমিল্লা বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        0,
        0,
        "শ্রমিক-কর্মচারীদের প্রতি সামাজিক দায়িত্ব পালন হলো— i. উপযুক্ত পারিশ্রমিক ও আর্থিক সুবিধা ii. চাকরির নিরাপত্তা iii. বিভিন্ন ধরনের আর্থিক প্রণোদনা; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        3,
        "যেকোনো দুটি বেছে নিলে কর্মীদের প্রতি দায়িত্বের একটি দিক বাদ পড়ে যায়। উপযুক্ত পারিশ্রমিক, চাকরির নিরাপত্তা ও আর্থিক প্রণোদনা — তিনটিই ব্যবসায়ের শ্রমিক-কর্মচারীদের প্রতি সামাজিক দায়িত্বের অংশ।",
        "তত্ত্ব: ব্যবসায়ের সামাজিক দায়িত্বের পক্ষসমূহ — মালিক, শ্রমিক-কর্মচারী, ভোক্তা, সমাজ ও সরকার। কর্মীদের ক্ষেত্রে ন্যায্য মজুরি, নিরাপত্তা ও কল্যাণমূলক সুবিধা এই দায়িত্বের অন্তর্ভুক্ত।",
        "board:ঢাকা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        1,
        0,
        "কোন ধরনের পরিবেশ দূষণের কারণে মানুষ ডায়রিয়া রোগে আক্রান্ত হয়?",
        ["বায়ু দূষণ", "শব্দ দূষণ", "পানি দূষণ", "মাটি দূষণ"],
        2,
        "বায়ু দূষণে শ্বাসকষ্ট ও শব্দ দূষণে শ্রবণজনিত সমস্যা হয়। ডায়রিয়া হয় দূষিত পানি পানের মাধ্যমে জীবাণু শরীরে প্রবেশ করলে — তাই এটি পানি দূষণের ফল।",
        "তত্ত্ব: ব্যবসায়ের প্রাকৃতিক পরিবেশের ওপর শিল্প-কারখানার বর্জ্যের প্রভাব — পানি দূষণে ডায়রিয়া, আমাশয় ও কলেরার মতো পানিবাহিত রোগ ছড়ায়।",
        "board:ঢাকা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        4,
        0,
        "উদ্দীপকটি পড়ো: A ও R দুইটি মোবাইল কোম্পানি। A কোম্পানির ৬০% শেয়ার R কোম্পানি কিনে ব্যবসায় পরিচালনা করছে। উদ্দীপকে R কোম্পানি কোন ধরনের?",
        [
          "সাবসিডিয়ারি কোম্পানি",
          "বিধিবদ্ধ কোম্পানি",
          "প্রাইভেট কোম্পানি",
          "হোল্ডিং কোম্পানি",
        ],
        3,
        "A কোম্পানিটি অধীনস্থ, R নয়। অন্য কোম্পানির ৫০%-এর বেশি শেয়ার কিনে নিয়ন্ত্রণ প্রতিষ্ঠা করলে ক্রেতা কোম্পানিকে হোল্ডিং (ধারক) কোম্পানি বলে, আর যার শেয়ার কেনা হয় সে হয় সাবসিডিয়ারি। এখানে R ৬০% শেয়ার কিনেছে, তাই R হোল্ডিং কোম্পানি।",
        "তত্ত্ব: হোল্ডিং কোম্পানি — যে কোম্পানি অন্য কোম্পানির অধিকাংশ (৫০%-এর বেশি) শেয়ার ধারণ করে তার পরিচালনা নিয়ন্ত্রণ করে।",
        "board:ঢাকা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        12,
        1,
        "নিচের কোনটি স্থায়ী পরিকল্পনা নয়?",
        ["নীতি", "পদ্ধতি", "প্রক্রিয়া", "কর্মসূচি"],
        3,
        "নীতি, পদ্ধতি ও প্রক্রিয়া বারবার ব্যবহারের জন্য তৈরি হয় বলে স্থায়ী পরিকল্পনা। কর্মসূচি একটি নির্দিষ্ট কাজ নির্দিষ্ট সময়ে শেষ করার জন্য একবারই তৈরি হয় — তাই এটি একার্থক (একবার ব্যবহারযোগ্য) পরিকল্পনা, স্থায়ী নয়।",
        "তত্ত্ব: স্থায়ী পরিকল্পনা — নীতি, পদ্ধতি, প্রক্রিয়া ও নিয়ম। একার্থক পরিকল্পনা — কর্মসূচি, প্রকল্প ও বাজেট।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        15,
        0,
        "উদ্দীপকটি পড়ো: সাদিয়া ট্রান্সপোর্টের কর্মীরা তাদের ইচ্ছে মতো কাজ করে থাকেন। যাবতীয় সিদ্ধান্ত তারাই নিয়ে থাকেন। এক্ষেত্রে প্রতিষ্ঠানটির এম.ডি শুধু লক্ষ্য নির্ধারণ করে থাকেন। উক্ত নেতৃত্বের ফলে সাদিয়া ট্রান্সপোর্টে— i. কর্মীদের স্বেচ্ছাচারিতা বাড়বে ii. বিশৃঙ্খলা বৃদ্ধি পাবে iii. কার্য সন্তুষ্টি অর্জিত হবে; নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        0,
        "এটি মুক্ত বা লাগামহীন (Laissez-faire) নেতৃত্ব — নেতা হস্তক্ষেপ করেন না। এতে কর্মীরা স্বেচ্ছাচারী হয়ে ওঠে ও বিশৃঙ্খলা বাড়ে; নিয়ন্ত্রণ না থাকায় কার্য সন্তুষ্টি অর্জিত হয় না, বরং লক্ষ্যচ্যুতি ঘটে। তাই শুধু i ও ii সঠিক।",
        "তত্ত্ব: মুক্ত নেতৃত্বে অধস্তনরা পূর্ণ স্বাধীনতা পায়। দক্ষ ও দায়িত্বশীল কর্মী ছাড়া এই নেতৃত্বে শৃঙ্খলা বজায় থাকে না।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        15,
        1,
        "গণতান্ত্রিক নেতৃত্বে নেতার আচরণ কীরূপ হয়?",
        ["পরামর্শমূলক", "পিতৃসুলভ", "স্বৈরাচারী", "লাগামহীন"],
        0,
        "স্বৈরাচারী আচরণে নেতা একাই সিদ্ধান্ত নেন, লাগামহীন আচরণে নেতা কোনো নিয়ন্ত্রণই করেন না। গণতান্ত্রিক নেতৃত্বে নেতা অধস্তনদের সাথে পরামর্শ করে সিদ্ধান্ত নেন — তাই তার আচরণ পরামর্শমূলক।",
        "তত্ত্ব: নেতৃত্বের ধরন — স্বৈরতান্ত্রিক (একক সিদ্ধান্ত), গণতান্ত্রিক (পরামর্শভিত্তিক সিদ্ধান্ত), মুক্ত (পূর্ণ স্বাধীনতা) ও পিতৃসুলভ (অভিভাবকসুলভ আচরণ)।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        14,
        2,
        "উচ্চ পর্যায়ের কোন প্রশিক্ষণ পদ্ধতিতে কোনো প্রশিক্ষক থাকে না?",
        [
          "অধিবেশন পদ্ধতি",
          "প্রদর্শন পদ্ধতি",
          "অনুভূতিপ্রবণ পদ্ধতি",
          "ঘটনা পদ্ধতি",
        ],
        2,
        "অধিবেশন, প্রদর্শন ও ঘটনা পদ্ধতিতে প্রশিক্ষক বা পরিচালক থাকেন। অনুভূতিপ্রবণ (Sensitivity) প্রশিক্ষণে প্রশিক্ষণার্থীরা নিজেরাই পারস্পরিক আলোচনা ও প্রতিক্রিয়ার মাধ্যমে শেখে — এখানে কোনো নির্দিষ্ট প্রশিক্ষক থাকে না।",
        "তত্ত্ব: অনুভূতিপ্রবণ প্রশিক্ষণ উচ্চ পর্যায়ের ব্যবস্থাপকদের আচরণগত উন্নয়নের পদ্ধতি — অনানুষ্ঠানিক দলীয় আলোচনায় নিজের আচরণ সম্পর্কে সচেতন হওয়াই এর লক্ষ্য।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        12,
        1,
        "কোন পরিকল্পনা ব্যবস্থাপকদের কর্মভার লাঘব করে?",
        [
          "একার্থক পরিকল্পনা",
          "স্থায়ী পরিকল্পনা",
          "মধ্যমেয়াদি পরিকল্পনা",
          "দীর্ঘমেয়াদি পরিকল্পনা",
        ],
        1,
        "একার্থক পরিকল্পনা প্রতিটি কাজের জন্য নতুন করে তৈরি করতে হয়, তাই কর্মভার কমে না। স্থায়ী পরিকল্পনা (নীতি, পদ্ধতি, নিয়ম) একবার তৈরি হলে একই ধরনের কাজে বারবার ব্যবহৃত হয় — প্রতিবার নতুন সিদ্ধান্ত নিতে হয় না বলে ব্যবস্থাপকদের কর্মভার লাঘব হয়।",
        "তত্ত্ব: স্থায়ী পরিকল্পনার সুবিধা — সিদ্ধান্ত গ্রহণে সময় বাঁচে, কাজে ধারাবাহিকতা ও সমন্বয় আসে এবং অধস্তনদের ওপর সহজে কর্তৃত্ব অর্পণ করা যায়।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        15,
        2,
        "অতীত ও বর্তমানকে বিবেচনা করে ভবিষ্যৎ সম্পর্কে অনুমান করতে পারা নেতার কোন গুণ?",
        [
          "শিক্ষা",
          "সাংগঠনিক জ্ঞান",
          "অধস্তন সম্পর্কে জ্ঞান",
          "দূরদৃষ্টি বা প্রজ্ঞা",
        ],
        3,
        "শিক্ষা বা সাংগঠনিক জ্ঞান দিয়ে ভবিষ্যৎ অনুমান করা যায় না। অতীতের অভিজ্ঞতা ও বর্তমান পরিস্থিতি বিশ্লেষণ করে ভবিষ্যতের সম্ভাবনা আগাম বুঝতে পারার ক্ষমতাকেই নেতার দূরদৃষ্টি বা প্রজ্ঞা বলে।",
        "তত্ত্ব: সফল নেতার গুণাবলি — দূরদৃষ্টি, সাংগঠনিক জ্ঞান, অধস্তনদের সম্পর্কে জ্ঞান, সিদ্ধান্ত গ্রহণের ক্ষমতা ও ব্যক্তিত্ব। দূরদৃষ্টিসম্পন্ন নেতা সংকটের আগেই প্রস্তুতি নিতে পারেন।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        0,
        1,
        "অচীন বাবু একজন ক্ষুদ্র ব্যবসায়ী। তার ব্যবসায়ের যাবতীয় দায়-দায়িত্ব, মূলধনের যোগান ও মুনাফা গ্রহণ সবই তিনি একাই বহন করেন। অচীন বাবুর ব্যবসায়টি কোন ধরনের?",
        ["একমালিকানা", "অংশীদারি", "সমবায়", "কোম্পানি"],
        0,
        "অংশীদারি বা কোম্পানিতে মালিক একাধিক হয়, তাই একাই সব দায় বহন করাকে সেগুলো ভাবা ভুল।",
        "তত্ত্ব: একমালিকানা ব্যবসায়ে একজন ব্যক্তিই মালিক, মূলধন জোগানদাতা, পরিচালক ও লাভ-ক্ষতির একমাত্র ভোগী।",
        "board:দিনাজপুর বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        1,
        2,
        "ব্যবসায়ের প্রভাব বিস্তারকারী প্রাকৃতিক পরিবেশের উপাদান কোনটি?",
        ["নৈতিকতা ও মূল্যবোধ", "ধর্ম", "জলবায়ু", "মানবসম্পদ"],
        2,
        "নৈতিকতা, ধর্ম ও মানবসম্পদ সামাজিক পরিবেশের উপাদান, প্রাকৃতিক পরিবেশের নয়।",
        "তত্ত্ব: প্রাকৃতিক পরিবেশের উপাদান হলো জলবায়ু, ভূপ্রকৃতি, নদ-নদী ও প্রাকৃতিক সম্পদ, যা ব্যবসায়ের অবস্থান ও ধরনকে প্রভাবিত করে।",
        "board:দিনাজপুর বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        2,
        1,
        "একমালিকানা ব্যবসায়ের সুবিধা কোনটি?",
        ["সহজ গঠন প্রণালি", "অসীম দায়", "সীমিত মূলধন", "ধীর সিদ্ধান্ত গ্রহণ"],
        0,
        "অসীম দায়, সীমিত মূলধন ও ধীর সিদ্ধান্ত নয়—এগুলো একমালিকানার অসুবিধা, সুবিধা ভেবে নেওয়া ভুল।",
        "তত্ত্ব: একমালিকানা ব্যবসায় সহজে ও কম আনুষ্ঠানিকতায় গঠন করা যায় এবং মালিক একাই দ্রুত সিদ্ধান্ত নিতে পারেন।",
        "board:দিনাজপুর বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        1,
        "অংশীদারি ব্যবসায় নিবন্ধিত না হলে অংশীদারদের প্রধান অসুবিধা কী?",
        [
          "মুনাফা ভাগ করা যায় না",
          "আদালতে মামলা করা যায় না",
          "ব্যবসায় শুরু করা যায় না",
          "মূলধন জোগাড় করা যায় না",
        ],
        1,
        "নিবন্ধন না করলেও ব্যবসায় শুরু করা যায়, তবে আইনি সুরক্ষা হারায়—এই পার্থক্য না বুঝলে ভুল হবে।",
        "তত্ত্ব: অংশীদারি আইন অনুযায়ী অনিবন্ধিত অংশীদারি ফার্ম তৃতীয় পক্ষের বিরুদ্ধে আদালতে মামলা করতে পারে না।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        5,
        2,
        "লক্ষ্মীপুর গ্রামের কয়েকজন দুগ্ধ উৎপাদনকারী খামারি একত্রিত হয়ে একটি সমিতি গঠন করলো। সমিতির যৌথ উদ্যোগে দুধের ন্যায্যমূল্য নিশ্চিত হয়েছে এবং সদস্যরা তাদের অধিকার সম্পর্কে সচেতন হয়েছে। সমবায় সমিতির মূল লক্ষ্য কী ছিল?",
        ["মুনাফা অর্জন", "দুগ্ধ উৎপাদন", "ঋণ প্রদান", "সদস্যদের কল্যাণ সাধন"],
        3,
        "সমবায়ের উদ্দেশ্য সর্বোচ্চ মুনাফা নয়, সদস্যদের কল্যাণ—মুনাফাকে মূল লক্ষ্য ভাবা ভুল।",
        "তত্ত্ব: সমবায় সমিতি সদস্যদের পারস্পরিক সহযোগিতা ও কল্যাণের জন্য গঠিত হয়, মুনাফা এখানে মুখ্য উদ্দেশ্য নয়।",
        "board:দিনাজপুর বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        6,
        2,
        "বাংলাদেশের রাষ্ট্রীয় ব্যবসায়ের উদাহরণ কোনটি?",
        [
          "বাংলাদেশ রেলওয়ে",
          "গ্রামীণফোন",
          "বেসরকারি ব্যাংক",
          "একমালিকানা দোকান",
        ],
        0,
        "বেসরকারি কোম্পানি বা ব্যক্তিমালিকানাধীন প্রতিষ্ঠান রাষ্ট্রীয় ব্যবসায় নয়।",
        "তত্ত্ব: রাষ্ট্রীয় ব্যবসায় সরকারের মালিকানায় ও নিয়ন্ত্রণে পরিচালিত হয়, যেমন বাংলাদেশ রেলওয়ে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        7,
        1,
        "নতুন কোনো আবিষ্কার বা উদ্ভাবনের ওপর উদ্ভাবককে একচেটিয়া অধিকার দেয় কোনটি?",
        ["ট্রেডমার্ক", "পেটেন্ট", "কপিরাইট", "ট্রেড লাইসেন্স"],
        1,
        "ট্রেডমার্ক পণ্যের চিহ্ন আর কপিরাইট লেখকের সৃষ্টিকর্ম রক্ষা করে, নতুন আবিষ্কার রক্ষা করে পেটেন্ট।",
        "তত্ত্ব: পেটেন্ট হলো নতুন আবিষ্কারের ওপর সরকার কর্তৃক প্রদত্ত নির্দিষ্ট মেয়াদের একচেটিয়া অধিকার।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        7,
        2,
        "বাংলাদেশে ভোক্তা অধিকার সংরক্ষণ আইন কত সালে প্রণীত হয়?",
        ["২০০৯", "১৯৯৪", "২০১৩", "২০০৬"],
        0,
        "১৯৯৪ বা ২০১৩ সালের আইন ভোক্তা অধিকার সংরক্ষণ আইন নয়।",
        "তত্ত্ব: ভোক্তা অধিকার সংরক্ষণ আইন, ২০০৯ ভোক্তাদের প্রতারণা, ভেজাল ও অতিরিক্ত মূল্য থেকে সুরক্ষা দেয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        8,
        2,
        "অনলাইন ব্যাংকিং ও পেমেন্টের প্রধান সুবিধা কোনটি?",
        [
          "ঘরে বসে যেকোনো সময় লেনদেন করা যায়",
          "শুধু ব্যাংক শাখায় যেতে হয়",
          "নগদ টাকা বহন বাধ্যতামূলক",
          "লেনদেনে বেশি সময় লাগে",
        ],
        0,
        "অনলাইন ব্যাংকিং শাখায় যাওয়া বা নগদ বহনের ওপর নির্ভর করে না।",
        "তত্ত্ব: অনলাইন ব্যাংকিংয়ে ইন্টারনেটের মাধ্যমে যেকোনো স্থান থেকে টাকা স্থানান্তর, বিল পরিশোধ ও হিসাব দেখা যায়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        1,
        "নতুন ব্যবসায় শুরু করার আগে উদ্যোক্তার প্রথমে কী করা উচিত?",
        [
          "ঋণ নেওয়া",
          "ব্যবসায় পরিকল্পনা তৈরি করা",
          "কর্মী ছাঁটাই করা",
          "বিজ্ঞাপন বন্ধ করা",
        ],
        1,
        "পরিকল্পনা ছাড়া ঋণ নেওয়া বা বিজ্ঞাপন দেওয়া ঝুঁকি বাড়ায়, সাফল্য আনে না।",
        "তত্ত্ব: ব্যবসায় পরিকল্পনা হলো ব্যবসায়ের উদ্দেশ্য, বাজার, মূলধন ও কৌশলের লিখিত রূপরেখা, যা শুরু করার আগেই তৈরি করতে হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        2,
        "নতুন ব্যবসায়ের একটি প্রধান ঝুঁকি কোনটি?",
        [
          "স্থির বাজার চাহিদা",
          "অভিজ্ঞতার অভাব ও বাজারের অনিশ্চয়তা",
          "পর্যাপ্ত মূলধন",
          "দক্ষ কর্মী",
        ],
        1,
        "পর্যাপ্ত মূলধন ও দক্ষ কর্মী ঝুঁকি কমায়, ঝুঁকি তৈরি করে না।",
        "তত্ত্ব: নতুন ব্যবসায়ে বাজার, চাহিদা ও প্রতিযোগিতা সম্পর্কে অনিশ্চয়তা এবং উদ্যোক্তার অভিজ্ঞতার অভাব বড় ঝুঁকি।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        10,
        1,
        "ব্যবস্থাপনার স্তর কয়টি?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        1,
        "ব্যবস্থাপনার কাজ অনেক হলেও স্তর তিনটি—উচ্চ, মধ্য ও নিম্ন।",
        "তত্ত্ব: ব্যবস্থাপনার তিনটি স্তর হলো উচ্চ ব্যবস্থাপনা, মধ্য ব্যবস্থাপনা ও নিম্ন বা তত্ত্বাবধায়ক ব্যবস্থাপনা।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        10,
        2,
        "ধারণাগত দক্ষতা সবচেয়ে বেশি প্রয়োজন হয় ব্যবস্থাপনার কোন স্তরে?",
        [
          "উচ্চ ব্যবস্থাপনা",
          "মধ্য ব্যবস্থাপনা",
          "নিম্ন ব্যবস্থাপনা",
          "সব স্তরে সমান",
        ],
        0,
        "নিম্ন স্তরে কারিগরি দক্ষতা বেশি লাগে, ধারণাগত দক্ষতা উচ্চ স্তরের প্রধান প্রয়োজন।",
        "তত্ত্ব: ধারণাগত দক্ষতা হলো সামগ্রিক পরিস্থিতি বোঝা ও দীর্ঘমেয়াদি সিদ্ধান্ত নেওয়ার ক্ষমতা, যা উচ্চ ব্যবস্থাপকদের বেশি দরকার।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        12,
        2,
        "সিদ্ধান্ত গ্রহণ প্রক্রিয়ার প্রথম ধাপ কোনটি?",
        [
          "সমস্যা চিহ্নিতকরণ",
          "বিকল্প উদ্ভাবন",
          "বিকল্প মূল্যায়ন",
          "সিদ্ধান্ত বাস্তবায়ন",
        ],
        0,
        "সমস্যা না চিনে বিকল্প খোঁজা অর্থহীন, তাই বাস্তবায়ন বা মূল্যায়ন প্রথম ধাপ নয়।",
        "তত্ত্ব: সিদ্ধান্ত গ্রহণ শুরু হয় সমস্যা চিহ্নিতকরণ দিয়ে, তারপর বিকল্প উদ্ভাবন, মূল্যায়ন, নির্বাচন ও বাস্তবায়ন হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        13,
        2,
        "সিদ্ধান্ত গ্রহণের ক্ষমতা শীর্ষ ব্যবস্থাপনার কাছে কেন্দ্রীভূত থাকাকে কী বলে?",
        ["বিকেন্দ্রীকরণ", "কেন্দ্রীকরণ", "ক্ষমতা হস্তান্তর", "সমন্বয়"],
        1,
        "ক্ষমতা নিচের স্তরে ছড়িয়ে দেওয়াই বিকেন্দ্রীকরণ, কেন্দ্রীকরণ তার বিপরীত।",
        "তত্ত্ব: কেন্দ্রীকরণে সিদ্ধান্ত গ্রহণের ক্ষমতা শীর্ষ ব্যবস্থাপনার হাতে কেন্দ্রীভূত থাকে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        16,
        1,
        "হার্জবার্গের দ্বি-উপাদান তত্ত্ব অনুযায়ী কোনটি রক্ষণাবেক্ষণমূলক উপাদান?",
        ["স্বীকৃতি", "পদমর্যাদা", "আকর্ষণীয় কাজ", "দায়িত্ব"],
        1,
        "স্বীকৃতি, আকর্ষণীয় কাজ ও দায়িত্ব প্রেষণামূলক উপাদান, এগুলোকে রক্ষণাবেক্ষণমূলক ভাবা ভুল।",
        "তত্ত্ব: হার্জবার্গের তত্ত্বে রক্ষণাবেক্ষণমূলক উপাদান হলো বেতন, পদমর্যাদা ও কাজের পরিবেশ, যা না থাকলে অসন্তোষ হয় কিন্তু থাকলেই প্রেষণা বাড়ে না।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        16,
        2,
        "নিচের কোনটি আর্থিক প্রেষণা?",
        ["বোনাস", "স্বীকৃতি", "প্রশংসাপত্র", "কাজের স্বাধীনতা"],
        0,
        "স্বীকৃতি, প্রশংসাপত্র ও কাজের স্বাধীনতা অনার্থিক প্রেষণা, এগুলো টাকার সঙ্গে যুক্ত নয়।",
        "তত্ত্ব: আর্থিক প্রেষণা হলো বেতন, বোনাস, ভাতা ও মুনাফার অংশের মতো অর্থসম্পর্কিত সুবিধা।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        17,
        2,
        "যোগাযোগের ক্ষেত্রে ভাষাগত পার্থক্য কোন ধরনের প্রতিবন্ধকতা?",
        [
          "শারীরিক প্রতিবন্ধকতা",
          "ভাষাগত প্রতিবন্ধকতা",
          "সাংগঠনিক প্রতিবন্ধকতা",
          "ব্যক্তিগত প্রতিবন্ধকতা",
        ],
        1,
        "ভাষার সমস্যাকে শারীরিক বা সাংগঠনিক প্রতিবন্ধকতা ভাবা ভুল।",
        "তত্ত্ব: ভিন্ন ভাষা, কঠিন শব্দ বা অস্পষ্ট বাক্য ব্যবহারে বার্তা বোঝা কঠিন হয়, একে ভাষাগত প্রতিবন্ধকতা বলে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        18,
        1,
        "সমন্বয়কে ব্যবস্থাপনার কী বলা হয়?",
        ["সারমর্ম", "প্রথম কাজ", "শেষ কাজ", "ঐচ্ছিক কাজ"],
        0,
        "সমন্বয় শুধু প্রথম বা শেষ কাজ নয়, এটি ব্যবস্থাপনার সব কাজের সঙ্গে জড়িত।",
        "তত্ত্ব: সমন্বয় হলো ব্যবস্থাপনার সারমর্ম, কারণ পরিকল্পনা, সংগঠন, নির্দেশনা ও নিয়ন্ত্রণ সব কাজেই সমন্বয় প্রয়োজন।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        18,
        2,
        "সমন্বয়ের একটি কার্যকর কৌশল কোনটি?",
        [
          "নিয়মিত সভা ও যোগাযোগ",
          "একক সিদ্ধান্ত চাপিয়ে দেওয়া",
          "তথ্য গোপন রাখা",
          "বিভাগের মধ্যে প্রতিযোগিতা বাড়ানো",
        ],
        0,
        "তথ্য গোপন করা বা প্রতিযোগিতা বাড়ানো সমন্বয় নষ্ট করে, কৌশল নয়।",
        "তত্ত্ব: নিয়মিত সভা, সুস্পষ্ট নির্দেশনা ও খোলামেলা যোগাযোগ বিভিন্ন বিভাগের কাজের মধ্যে সমন্বয় সাধন করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল প্রশ্ন",
      ),
    ],
  },
  {
    id: "eco",
    title: "অর্থনীতি",
    color: "#33526b",
    total: 82,
    chapters: [
      MCH(
        "অধ্যায় ১ • ১ম পত্র: মৌলিক অর্থনৈতিক সমস্যা এবং এর সমাধান",
        "অর্থনীতির মৌল সমস্যা, সুযোগ ব্যয় ও উৎপাদন সম্ভাবনা রেখা।",
        ["সুযোগ ব্যয়", "মৌলিক অর্থনৈতিক সমস্যা", "উৎপাদন সম্ভাবনা রেখা"],
      ),
      MCH(
        "অধ্যায় ২ • ১ম পত্র: ভোক্তা ও উৎপাদকের আচরণ: চাহিদা, যোগান ও ভারসাম্য",
        "চাহিদা-যোগানের নিয়ম ও স্থিতিস্থাপকতা — চিত্র আঁকার অনুশীলন এখানেই সবচেয়ে জরুরি।",
        ["চাহিদার নিয়ম", "দাম স্থিতিস্থাপকতা", "যোগানের নিয়ম ও ভারসাম্য"],
      ),
      MCH(
        "অধ্যায় ৩ • ১ম পত্র: উৎপাদন, উৎপাদন ব্যয় ও আয়",
        "উৎপাদন অপেক্ষক, উৎপাদন ব্যয় এবং মোট-গড়-প্রান্তিক আয়।",
        ["উৎপাদন ও উৎপাদন অপেক্ষক", "উৎপাদন ব্যয়", "মোট, গড় ও প্রান্তিক আয়"],
      ),
      MCH(
        "অধ্যায় ৪ • ১ম পত্র: বাজার",
        "পূর্ণ প্রতিযোগিতা থেকে একচেটিয়া — কোন বাজারে দাম কীভাবে নির্ধারিত হয় আর ভারসাম্য কোথায় আসে।",
        ["পূর্ণ প্রতিযোগিতামূলক বাজার", "ভারসাম্য দাম", "একচেটিয়া বাজার"],
      ),
      MCH(
        "অধ্যায় ৫ • ১ম পত্র: শ্রমবাজার",
        "শ্রমের চাহিদা-যোগান, মজুরি নির্ধারণ ও ট্রেড ইউনিয়ন।",
        [
          "শ্রমের চাহিদা ও যোগান",
          "মজুরি নির্ধারণ",
          "শ্রম সংগঠন / ট্রেড ইউনিয়ন",
        ],
      ),
      MCH(
        "অধ্যায় ৬ • ১ম পত্র: মূলধন",
        "মূলধনের ধারণা, সুদের হার নির্ধারণ ও বিনিয়োগ সিদ্ধান্ত।",
        ["মূলধনের ধারণা", "সুদের হার নির্ধারণ", "বিনিয়োগ সিদ্ধান্ত"],
      ),
      MCH(
        "অধ্যায় ৭ • ১ম পত্র: সংগঠন",
        "ব্যবসায় সংগঠনের রূপ, উদ্যোক্তার ভূমিকা ও মুনাফা তত্ত্ব।",
        ["ব্যবসায় সংগঠনের রূপ", "উদ্যোক্তার ভূমিকা", "মুনাফা তত্ত্ব"],
      ),
      MCH(
        "অধ্যায় ৮ • ১ম পত্র: খাজনা",
        "খাজনার ধারণা, রিকার্ডোর তত্ত্ব ও আধুনিক খাজনা তত্ত্ব।",
        ["খাজনার ধারণা", "রিকার্ডোর খাজনা তত্ত্ব", "আধুনিক খাজনা তত্ত্ব"],
      ),
      MCH(
        "অধ্যায় ৯ • ১ম পত্র: অর্থ",
        "অর্থের ধারণা, কার্যাবলি, মূল্য ও পরিমাণ তত্ত্ব।",
        ["অর্থের ধারণা ও কার্যাবলি", "অর্থের মূল্য", "অর্থের পরিমাণ তত্ত্ব"],
      ),
      MCH(
        "অধ্যায় ১০ • ১ম পত্র: মুদ্রাস্ফীতি",
        "মুদ্রাস্ফীতির ধারণা, কারণ ও অর্থনীতিতে এর প্রভাব।",
        [
          "মুদ্রাস্ফীতির ধারণা (১ম পত্র)",
          "মুদ্রাস্ফীতির কারণ",
          "মুদ্রাস্ফীতির প্রভাব",
        ],
      ),
      MCH(
        "অধ্যায় ১ • ২য় পত্র: বাংলাদেশের অর্থনীতির পরিচিতি",
        "জাতীয় আয় পরিমাপসহ বাংলাদেশের অর্থনীতির বৈশিষ্ট্য ও সূচক।",
        [
          "জাতীয় আয় পরিমাপ",
          "বাংলাদেশের অর্থনীতির বৈশিষ্ট্য",
          "অর্থনৈতিক সূচক",
        ],
      ),
      MCH(
        "অধ্যায় ২ • ২য় পত্র: বাংলাদেশের কৃষি",
        "কৃষির গুরুত্ব, সমস্যা, বাজারজাতকরণ ও উন্নয়নের উপায়।",
        [
          "কৃষির গুরুত্ব ও সমস্যা",
          "কৃষি পণ্যের বাজারজাতকরণ",
          "কৃষি উন্নয়নের উপায়",
        ],
      ),
      MCH(
        "অধ্যায় ৩ • ২য় পত্র: বাংলাদেশের শিল্প",
        "শিল্পের প্রকারভেদ, তৈরি পোশাক শিল্প এবং শিল্পের সমস্যা ও সম্ভাবনা।",
        ["শিল্পের প্রকারভেদ", "তৈরি পোশাক শিল্প", "শিল্পের সমস্যা ও সম্ভাবনা"],
      ),
      MCH(
        "অধ্যায় ৪ • ২য় পত্র: জনসংখ্যা, মানবসম্পদ ও আত্মকর্মসংস্থান",
        "জনসংখ্যা ও জনঘনত্ব, মানবসম্পদ উন্নয়ন ও আত্মকর্মসংস্থান।",
        ["জনসংখ্যা ও জনঘনত্ব", "মানবসম্পদ উন্নয়ন", "আত্মকর্মসংস্থান"],
      ),
      MCH(
        "অধ্যায় ৫ • ২য় পত্র: খাদ্য নিরাপত্তা",
        "খাদ্য নিরাপত্তার ধারণা, খাদ্য ঘাটতির কারণ ও সরকারের ভূমিকা।",
        [
          "খাদ্য নিরাপত্তার ধারণা",
          "খাদ্য ঘাটতি ও কারণ",
          "খাদ্য নিরাপত্তায় সরকারের ভূমিকা",
        ],
      ),
      MCH(
        "অধ্যায় ৬ • ২য় পত্র: অর্থ ও ব্যাংক ব্যবস্থা",
        "ব্যাংক ব্যবস্থা, মুদ্রানীতি ও কেন্দ্রীয় ব্যাংকের ভূমিকা।",
        [
          "ব্যাংক ব্যবস্থা",
          "মুদ্রানীতি — ব্যাংক হার",
          "কেন্দ্রীয় ব্যাংকের ভূমিকা",
        ],
      ),
      MCH(
        "অধ্যায় ৭ • ২য় পত্র: মুদ্রাস্ফীতি",
        "সাধারণ দামস্তরের ধারাবাহিক বৃদ্ধি, তার নিয়ন্ত্রণের উপায় ও মুদ্রাসংকোচন।",
        ["মুদ্রাস্ফীতি", "মুদ্রাস্ফীতি নিয়ন্ত্রণের উপায়", "মুদ্রাসংকোচন"],
      ),
      MCH(
        "অধ্যায় ৮ • ২য় পত্র: আন্তর্জাতিক বাণিজ্য",
        "আন্তর্জাতিক বাণিজ্যের ধারণা, আমদানি-রপ্তানি ও বাণিজ্য ভারসাম্য।",
        ["আন্তর্জাতিক বাণিজ্যের ধারণা", "আমদানি-রপ্তানি", "বাণিজ্য ভারসাম্য"],
      ),
      MCH(
        "অধ্যায় ৯ • ২য় পত্র: সরকারি অর্থব্যবস্থা",
        "রাজস্ব নীতি, সরকারি আয়-ব্যয় ও বাজেট।",
        ["রাজস্ব নীতি", "সরকারি আয় ও ব্যয়", "বাজেট"],
      ),
      MCH(
        "অধ্যায় ১০ • ২য় পত্র: দারিদ্র্য ও উন্নয়ন পরিকল্পনা",
        "দারিদ্র্যের চক্র, দারিদ্র্য বিমোচন ও উন্নয়ন পরিকল্পনা।",
        ["দারিদ্র্যের ধারণা ও চক্র", "দারিদ্র্য বিমোচন", "উন্নয়ন পরিকল্পনা"],
      ),
    ],
    questions: [
      MQ(
        0,
        0,
        "সুযোগ ব্যয় বলতে বোঝায় —",
        [
          "মোট খরচ",
          "ত্যাগ করা সেরা বিকল্পটির মূল্য",
          "শুধু অর্থের খরচ",
          "ভবিষ্যতের লাভ",
        ],
        1,
        "সুযোগ ব্যয় সব বিকল্পের যোগফল নয় — একটি বেছে নিলে যেসব ছাড়তে হয়, তার মধ্যে সেরা বিকল্পটির মূল্যই সুযোগ ব্যয়।",
        "তত্ত্ব: সম্পদ সীমিত কিন্তু চাহিদা অসীম — তাই প্রতিটি পছন্দের পেছনে একটি ত্যাগ থাকে। সুযোগ ব্যয়ের ধারণা মৌল অর্থনৈতিক সমস্যা থেকেই আসে।",
      ),
      MQ(
        1,
        0,
        "চাহিদার নিয়ম অনুযায়ী দাম বাড়লে চাহিদার পরিমাণ —",
        ["বাড়ে", "কমে", "একই থাকে", "প্রথমে বাড়ে পরে কমে"],
        1,
        "দাম ও চাহিদার পরিমাণের সম্পর্ক বিপরীতমুখী (অন্যান্য অবস্থা অপরিবর্তিত থাকলে) — তাই চাহিদা রেখা বাম থেকে ডানে নিম্নগামী হয়।",
        "তত্ত্ব: ব্যতিক্রম — গিফেন দ্রব্য ও ভেবলেন (মর্যাদাপূর্ণ) দ্রব্যে দাম বাড়লেও চাহিদা বাড়তে পারে।",
      ),
      MQ(
        1,
        1,
        "চাহিদার দাম স্থিতিস্থাপকতা ১-এর বেশি হলে দ্রব্যটি —",
        [
          "অস্থিতিস্থাপক",
          "স্থিতিস্থাপক",
          "একক স্থিতিস্থাপক",
          "পূর্ণ অস্থিতিস্থাপক",
        ],
        1,
        "স্থিতিস্থাপকতা ১-এর বেশি মানে দামের শতকরা পরিবর্তনের চেয়ে চাহিদার শতকরা পরিবর্তন বেশি — দ্রব্যটি তখন স্থিতিস্থাপক, সাধারণত বিলাসদ্রব্যের ক্ষেত্রে এমন হয়।",
        "তত্ত্ব: সূত্র — Ed = চাহিদার % পরিবর্তন ÷ দামের % পরিবর্তন। Ed>১ স্থিতিস্থাপক, Ed<১ অস্থিতিস্থাপক, Ed=১ একক।",
      ),
      MQ(
        3,
        0,
        "পূর্ণ প্রতিযোগিতামূলক বাজারের বৈশিষ্ট্য কোনটি?",
        [
          "একজন বিক্রেতা",
          "অসংখ্য ক্রেতা ও বিক্রেতা এবং সমজাতীয় পণ্য",
          "পণ্যের ভিন্নতা",
          "দাম নির্ধারণে বিক্রেতার পূর্ণ ক্ষমতা",
        ],
        1,
        "একজন বিক্রেতা একচেটিয়া বাজারের বৈশিষ্ট্য। পূর্ণ প্রতিযোগিতায় এত বেশি ক্রেতা-বিক্রেতা থাকে যে কেউ এককভাবে দাম বদলাতে পারে না — সবাই দাম গ্রহীতা।",
        "তত্ত্ব: পূর্ণ প্রতিযোগিতার শর্ত — অসংখ্য ক্রেতা-বিক্রেতা, সমজাতীয় পণ্য, মুক্ত প্রবেশ-প্রস্থান ও পূর্ণ তথ্য।",
      ),
      MQ(
        3,
        1,
        "ভারসাম্য দাম নির্ধারিত হয় যেখানে —",
        [
          "চাহিদা সর্বোচ্চ",
          "যোগান সর্বোচ্চ",
          "চাহিদা = যোগান",
          "দাম সর্বনিম্ন",
        ],
        2,
        "ভারসাম্য মানে চাহিদা ও যোগানের শক্তি সমান — এই দামে ক্রেতা যতটা কিনতে চায়, বিক্রেতা ঠিক ততটাই বিক্রি করতে চায়; ঘাটতিও নেই, উদ্বৃত্তও নেই।",
        "তত্ত্ব: ভারসাম্যের বেশি দামে উদ্বৃত্ত যোগান, কম দামে উদ্বৃত্ত চাহিদা সৃষ্টি হয় — বাজার শক্তি দামকে আবার ভারসাম্যে টেনে আনে।",
      ),
      MQ(
        3,
        2,
        "একচেটিয়া বাজারে বিক্রেতা হলেন —",
        ["দাম গ্রহীতা", "দাম নির্ধারক", "সরকার", "মধ্যস্বত্বভোগী"],
        1,
        "একমাত্র বিক্রেতা বলে একচেটিয়া কারবারি নিজেই দাম বা যোগান নিয়ন্ত্রণ করতে পারেন — তবে চাহিদা রেখার সীমাবদ্ধতা তাকেও মানতে হয়।",
        "তত্ত্ব: একচেটিয়ার উৎস — কাঁচামালের ওপর নিয়ন্ত্রণ, পেটেন্ট, সরকারি লাইসেন্স বা প্রাকৃতিক একচেটিয়া।",
      ),
      MQ(
        10,
        0,
        "জাতীয় আয় পরিমাপের পদ্ধতি কয়টি?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        1,
        "পদ্ধতি তিনটি — উৎপাদন পদ্ধতি, আয় পদ্ধতি ও ব্যয় পদ্ধতি। তিন পদ্ধতিতেই সঠিক হিসাবে একই জাতীয় আয় পাওয়ার কথা।",
        "তত্ত্ব: আয় পদ্ধতিতে খাজনা + মজুরি + সুদ + মুনাফা যোগ হয়। দ্বৈত গণনা এড়াতে শুধু চূড়ান্ত দ্রব্যের মূল্য বা প্রতিটি স্তরের মূল্য সংযোজন ধরা হয়।",
      ),
      MQ(
        16,
        0,
        "মুদ্রাস্ফীতি বলতে বোঝায় —",
        [
          "একটি পণ্যের দাম বৃদ্ধি",
          "সাধারণ দামস্তরের ধারাবাহিক বৃদ্ধি",
          "টাকার মূল্য বৃদ্ধি",
          "বেকারত্ব বৃদ্ধি",
        ],
        1,
        "এক-দুটি পণ্যের দাম বাড়া মুদ্রাস্ফীতি নয় — সামগ্রিক দামস্তর ধারাবাহিকভাবে বাড়লে এবং টাকার ক্রয়ক্ষমতা কমলেই তা মুদ্রাস্ফীতি।",
        "তত্ত্ব: মুদ্রাস্ফীতির কারণ দুই ধরনের — চাহিদাজনিত (Demand-pull) ও ব্যয়জনিত (Cost-push)। মাপা হয় ভোক্তা মূল্য সূচক (CPI) দিয়ে।",
      ),
      MQ(
        15,
        1,
        "মুদ্রাস্ফীতি নিয়ন্ত্রণে কেন্দ্রীয় ব্যাংক কোনটি করতে পারে?",
        [
          "ব্যাংক হার কমানো",
          "ব্যাংক হার বাড়ানো",
          "ঋণ সহজ করা",
          "অর্থের যোগান বাড়ানো",
        ],
        1,
        "মুদ্রাস্ফীতিতে টাকার যোগান কমাতে হয়, তাই ব্যাংক হার বাড়িয়ে ঋণ ব্যয়বহুল করা হয়। হার কমালে ঋণ বাড়বে ও মুদ্রাস্ফীতি আরও বাড়বে।",
        "তত্ত্ব: মুদ্রানীতি (কেন্দ্রীয় ব্যাংক) বনাম রাজস্ব নীতি (সরকার — কর ও সরকারি ব্যয়)। দুটোই সামষ্টিক অর্থনীতি স্থিতিশীল রাখতে ব্যবহৃত হয়।",
      ),
      MQ(
        0,
        1,
        "মানুষের অসীম অভাবের তুলনায় সম্পদ—",
        ["প্রচুর", "নেই", "সীমিত", "অসীম"],
        2,
        "সম্পদ অসীম হলে অর্থনীতির কোনো সমস্যাই থাকত না। অভাব অসীম, কিন্তু তা মেটানোর সম্পদ সীমিত — এই অসামঞ্জস্যই মৌল অর্থনৈতিক সমস্যা ও ‘নির্বাচন’ সমস্যার জন্ম দেয়।",
        "তত্ত্ব: অধ্যাপক রবিন্সের সংজ্ঞার তিন ভিত্তি — অসীম অভাব, সীমিত সম্পদ ও সম্পদের বিকল্প ব্যবহার।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        1,
        1,
        "আড়াআড়ি (Cross) স্থিতিস্থাপকতার মান ঋণাত্মক হলে দ্রব্য দুটি হবে—",
        [
          "পরিপূরক দ্রব্য",
          "পরিবর্তক দ্রব্য",
          "সম্পর্কহীন দ্রব্য",
          "সমান্তরাল সম্পর্কযুক্ত দ্রব্য",
        ],
        0,
        "একটির দাম বাড়লে অন্যটির চাহিদা কমলে (ঋণাত্মক সম্পর্ক) বুঝতে হবে দ্রব্য দুটি একসাথে ব্যবহৃত হয় — যেমন চা ও চিনি; এরা পরিপূরক। পরিবর্তক দ্রব্যের ক্ষেত্রে আড়াআড়ি স্থিতিস্থাপকতা ধনাত্মক হয়।",
        "তত্ত্ব: আড়াআড়ি স্থিতিস্থাপকতা ধনাত্মক → পরিবর্তক দ্রব্য, ঋণাত্মক → পরিপূরক দ্রব্য, শূন্য → সম্পর্কহীন দ্রব্য।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        1,
        1,
        "নিচের কোন পণ্যটির চাহিদা অস্থিতিস্থাপক?",
        ["টেলিভিশন", "গাড়ি", "মাছ", "লবণ"],
        3,
        "টেলিভিশন ও গাড়ি টেকসই/বিলাস দ্রব্য — দাম বদলালে চাহিদা অনেক বদলায়। লবণ অপরিহার্য এবং মোট ব্যয়ে এর অংশ খুব কম, তাই দাম বাড়লেও চাহিদা প্রায় একই থাকে — অর্থাৎ অস্থিতিস্থাপক।",
        "তত্ত্ব: অস্থিতিস্থাপক চাহিদার দ্রব্য — লবণ, ওষুধের মতো অপরিহার্য দ্রব্য (Ed < ১)।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        2,
        0,
        "প্রান্তিক উৎপাদন (MP) শূন্য হলে মোট উৎপাদন (TP)—",
        ["সর্বোচ্চ হয়", "সর্বনিম্ন হয়", "শূন্য হয়", "ঋণাত্মক হয়"],
        0,
        "MP শূন্য মানে অতিরিক্ত শ্রমিক নিয়োগে উৎপাদন আর বাড়ছেও না, কমছেও না — ঠিক এই বিন্দুতেই TP তার সর্বোচ্চ মানে পৌঁছায়। এরপর MP ঋণাত্মক হলে TP কমতে থাকে।",
        "তত্ত্ব: MP > ০ হলে TP বাড়ে; MP = ০ হলে TP সর্বোচ্চ; MP < ০ হলে TP কমে। এটি ক্রমহ্রাসমান প্রান্তিক উৎপাদন বিধির চিত্র।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        2,
        0,
        "উদ্দীপক: স্বল্পকালে একটি কোম্পানিতে ২ জন শ্রমিক ১০ একক, ৩ জন শ্রমিক ১৫ একক ও ৪ জন শ্রমিক ১৮ একক দ্রব্য উৎপাদন করে। উদ্দীপকে কোন উৎপাদন বিধি কার্যকর হয়েছে?",
        [
          "ক্রমবর্ধমান উৎপাদন বিধি",
          "সমানুপাতিক বিধি",
          "ক্রমহ্রাসমান উৎপাদন বিধি",
          "স্থির বিধি",
        ],
        2,
        "প্রান্তিক উৎপাদন হিসাব করুন: ৩য় শ্রমিকে ১৫−১০ = ৫ একক, ৪র্থ শ্রমিকে ১৮−১৫ = ৩ একক — প্রান্তিক উৎপাদন ক্রমশ কমছে। স্থির মূলধনের সাথে শ্রম বাড়ালে এমনই হয়।",
        "তত্ত্ব: ক্রমহ্রাসমান প্রান্তিক উৎপাদন বিধি স্বল্পকালে প্রযোজ্য, যেখানে অন্তত একটি উপকরণ (মূলধন) স্থির থাকে।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        3,
        2,
        "কোন বাজারে বিক্রেতার সংখ্যা মাত্র দুজন থাকে?",
        ["মনোপলি", "মনোপসনি", "ডুয়োপলি", "ডুয়োপসনি"],
        2,
        "মনোপলিতে বিক্রেতা একজন, মনোপসনিতে ক্রেতা একজন। বিক্রেতা ঠিক দুজন হলে তা ডুয়োপলি — অলিগোপলির একটি বিশেষ রূপ।",
        "তত্ত্ব: বাজারের রূপ — মনোপলি (বিক্রেতা ১ জন), ডুয়োপলি (বিক্রেতা ২ জন), অলিগোপলি (বিক্রেতা অল্প কয়েকজন), মনোপসনি (ক্রেতা ১ জন)।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        10,
        0,
        "উদ্দীপক: ‘X’ দেশের GNI ২০০০ কোটি টাকা এবং মূলধন ভোগ ভাতা (CCA) ৩৭৫ কোটি টাকা। ‘X’ দেশের NNI কত কোটি টাকা?",
        ["১৬২৫", "১৭২৫", "২০৭৫", "২৩৭৫"],
        0,
        "NNI বের করতে GNI থেকে অবচয় অর্থাৎ CCA বাদ দিতে হয়: ২০০০ − ৩৭৫ = ১৬২৫ কোটি টাকা। যোগ করলে Gross থেকে Net পাওয়া যায় না।",
        "তত্ত্ব: NNI = GNI − CCA (অবচয়)। Gross থেকে Net পেতে সবসময় CCA বাদ দিতে হয়।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        8,
        2,
        "ফিশারের বিনিময় সমীকরণ কোনটি?",
        ["MT = VP", "MV = PT", "MP = VT", "M = VPT"],
        1,
        "ফিশারের সমীকরণে অর্থের মোট যোগান (M×V) মোট লেনদেনের মূল্যের (P×T) সমান হয়। অক্ষরগুলোর অবস্থান বদলে দিলে সমীকরণটি আর সেই ভারসাম্য বোঝায় না।",
        "তত্ত্ব: MV = PT, যেখানে M = অর্থের পরিমাণ, V = প্রচলন গতি, P = দামস্তর, T = লেনদেনের পরিমাণ। V ও T স্থির থাকলে M বাড়লে P সমানুপাতে বাড়ে।",
        "model:মডেল টেস্ট — Courstika (অর্থনীতি ১ম পত্র)",
      ),
      MQ(
        13,
        0,
        "দেশের জনগণ পরিবার পরিকল্পনা গ্রহণের ফলে— i. দেশে জন্মহার বাড়বে, ii. জীবনযাত্রার মান বাড়বে, iii. সামাজিক অবক্ষয় কমবে। নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        2,
        "পরিবার পরিকল্পনায় জন্মহার বাড়ে না, কমে — তাই i ভুল। ছোট পরিবারে মাথাপিছু সেবা ও সম্পদের ভাগ বাড়ায় জীবনযাত্রার মান বাড়ে এবং সামাজিক অবক্ষয় কমে — অর্থাৎ ii ও iii সঠিক।",
        "তত্ত্ব: জনসংখ্যা নিয়ন্ত্রণে মাথাপিছু আয় বাড়ে, সঞ্চয় ও বিনিয়োগের সুযোগ বাড়ে — এটাই জনসংখ্যাকে মানবসম্পদে রূপান্তরের ভিত্তি।",
        "board:ঢাকা বোর্ড ২০২৩",
      ),
      MQ(
        13,
        0,
        "জনসংখ্যার ঘনত্ব পরিমাপের সূত্র কোনটি?",
        ["DP = TR ÷ TP", "DP = TP ÷ TA", "DP = TD ÷ TR", "DP = TD ÷ TA"],
        1,
        "ঘনত্ব মানে প্রতি বর্গকিলোমিটারে কতজন মানুষ বাস করে — মোট জনসংখ্যাকে (TP) মোট আয়তন (TA) দিয়ে ভাগ করলেই তা পাওয়া যায়। জন্ম (TR) বা মৃত্যু (TD) দিয়ে ঘনত্ব মাপা হয় না।",
        "তত্ত্ব: জনসংখ্যার ঘনত্ব DP = TP ÷ TA। বাংলাদেশ বিশ্বের সবচেয়ে ঘনবসতিপূর্ণ দেশগুলোর একটি।",
        "board:ঢাকা বোর্ড ২০২৩",
      ),
      MQ(
        16,
        0,
        "উদ্দীপক: ‘B’ দেশে সরকারি কর্মচারীদের বেতন বৃদ্ধি করা হলো এবং একই সাথে দ্রব্যমূল্যও বৃদ্ধি পেল। উদ্দীপকে উল্লিখিত পরিস্থিতিকে কী বলে?",
        ["অবচয়", "অবমূল্যায়ন", "মুদ্রাসংকোচন", "মুদ্রাস্ফীতি"],
        3,
        "বেতন বাড়ার সাথে সাথে দ্রব্যমূল্য অর্থাৎ সাধারণ দামস্তর বেড়ে যাওয়াই মুদ্রাস্ফীতির লক্ষণ। মুদ্রাসংকোচনে দামস্তর কমে যায়, আর অবমূল্যায়ন হলো বৈদেশিক মুদ্রার বিপরীতে দেশি মুদ্রার মান ইচ্ছাকৃতভাবে কমানো।",
        "তত্ত্ব: বেতন-মূল্য চক্র (Wage-price spiral) ব্যয়-চাপিত (Cost-push) মুদ্রাস্ফীতির একটি কারণ।",
        "board:ঢাকা বোর্ড ২০১৭",
      ),
      MQ(
        11,
        0,
        "বাংলাদেশের GDP-তে কৃষির কোন উপখাতের অবদান সর্বোচ্চ?",
        ["শস্য ও শাকসবজি", "প্রাণিসম্পদ", "বনজ সম্পদ", "মৎস্য সম্পদ"],
        0,
        "ধানসহ শস্য ও শাকসবজি উপখাতই কৃষি খাতের সবচেয়ে বড় অংশ — দেশের খাদ্য উৎপাদনের প্রধান ভিত্তি বলে GDP-তে এর অবদান প্রাণিসম্পদ, মৎস্য বা বনজ উপখাতের চেয়ে বেশি।",
        "তত্ত্ব: কৃষির উপখাত চারটি — শস্য ও শাকসবজি, প্রাণিসম্পদ, বনজ সম্পদ ও মৎস্য সম্পদ।",
        "board:ঢাকা বোর্ড ২০১৭",
      ),
      MQ(
        12,
        1,
        "উদ্দীপক: শরিফা একটি শিল্প প্রতিষ্ঠানে কাজ করে। এই শিল্প হতে মোট রপ্তানি আয়ের প্রায় ৮০% অর্জিত হয়। এটি দেশের জন্য গুরুত্বপূর্ণ হলেও এই শিল্পের সমস্যা প্রচুর। উদ্দীপকে উল্লিখিত শিল্প কোনটি?",
        ["পাট শিল্প", "তৈরি পোশাক শিল্প", "চামড়া শিল্প", "বিড়ি শিল্প"],
        1,
        "বাংলাদেশের মোট রপ্তানি আয়ের প্রায় ৮০% আসে তৈরি পোশাক (RMG) শিল্প থেকে — পাট বা চামড়ার অবদান এর ধারেকাছেও নয়। এই শিল্পে সবচেয়ে বেশি নারী শ্রমিক কাজ করেন, শরিফা তাদেরই একজন।",
        "তত্ত্ব: তৈরি পোশাক শিল্প বাংলাদেশের প্রধান রপ্তানি খাত ও বৈদেশিক মুদ্রা অর্জনের সবচেয়ে বড় উৎস।",
        "board:ঢাকা বোর্ড ২০১৯",
      ),
      MQ(
        18,
        1,
        "সরকারের আয়ের প্রধান খাত কোনটি?",
        ["সরকারি ঋণ", "কর রাজস্ব", "কর-বহির্ভূত রাজস্ব", "বৈদেশিক অনুদান"],
        1,
        "ঋণ ও অনুদান সরকারের নিয়মিত আয়ের উৎস নয় — ঋণ পরে সুদসহ শোধ করতে হয়। সরকারের রাজস্ব আয়ের প্রধান খাত হলো কর রাজস্ব (আয়কর, মূল্য সংযোজন কর, আমদানি শুল্ক ইত্যাদি)।",
        "তত্ত্ব: সরকারি আয় = রাজস্ব আয় (কর রাজস্ব + কর-বহির্ভূত রাজস্ব) + মূলধন প্রাপ্তি। বাজেট ঘাটতি মেটাতে সরকার ঋণ নেয়।",
        "board:ঢাকা বোর্ড ২০১৯",
      ),
      MQ(
        10,
        0,
        "একটি দেশের GNP = ২০০, CCA = ৯০ হলে দেশটির NNP কত?",
        ["৯০", "১১০", "২০০", "২৯০"],
        1,
        "যোগ করলে Gross আরও বড় হয়ে যায় — Net পেতে Gross থেকে অবচয় বাদ দিতে হয়: NNP = ২০০ − ৯০ = ১১০।",
        "তত্ত্ব: NNP = GNP − CCA (মূলধনের অবচয়/ভোগ ভাতা)। Gross থেকে Net-এ যেতে সবসময় CCA বাদ দিতে হয়।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "Q = a − bp কী ধরনের অপেক্ষক?",
        ["চাহিদা অপেক্ষক", "যোগান অপেক্ষক", "আয় অপেক্ষক", "ব্যয় অপেক্ষক"],
        0,
        "অপেক্ষকে দাম (p) বাড়লে পরিমাণ (Q) কমে — ঋণাত্মক চিহ্নটিই বলে দেয় এটি চাহিদা অপেক্ষক। যোগান অপেক্ষকে দামের সাথে পরিমাণের সম্পর্ক ধনাত্মক হয়।",
        "তত্ত্ব: চাহিদা অপেক্ষক Q = a − bp, যেখানে a ধ্রুবক ও b চাহিদা রেখার ঢাল। দাম ও চাহিদার বিপরীতমুখী সম্পর্কই চাহিদা বিধির গাণিতিক রূপ।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        1,
        "দামস্তর বৃদ্ধি পেলে —",
        [
          "অর্থের মূল্য বাড়ে",
          "অর্থের মূল্য কমে",
          "অর্থের মূল্য শূন্য হয়",
          "অর্থের মূল্য স্থির থাকে",
        ],
        1,
        "দাম বাড়লে একই পরিমাণ টাকায় আগের চেয়ে কম পণ্য কেনা যায় — অর্থাৎ টাকার ক্রয়ক্ষমতা কমে গেছে। অর্থের মূল্য আর ক্রয়ক্ষমতা একই জিনিস।",
        "তত্ত্ব: অর্থের মূল্য = ১ ÷ দামস্তর। দামস্তর ও অর্থের মূল্যের সম্পর্ক বিপরীতমুখী — দামস্তর বাড়লে অর্থের মূল্য কমে, কমলে বাড়ে।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        0,
        "স্বল্পকালীন ভোগ অপেক্ষক কোনটি?",
        ["S = C + I", "C = by", "C = a + by", "C = −a + (1 − b)y"],
        2,
        "শুধু C = by ধরলে স্বয়ম্ভূত ভোগ বাদ পড়ে যায় — আয় শূন্য হলেও মানুষ ন্যূনতম ভোগ করে। স্বল্পকালীন ভোগ অপেক্ষকে সেই স্বয়ম্ভূত ভোগ (a) ও আয়নির্ভর ভোগ (by) দুটোই থাকে।",
        "তত্ত্ব: ভোগ অপেক্ষক C = a + by, যেখানে a = স্বয়ম্ভূত ভোগ, b = প্রান্তিক ভোগ প্রবণতা (MPC) ও y = আয়। সঞ্চয় অপেক্ষক এর পরিপূরক: S = −a + (1 − b)y।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        0,
        "এক টাকার নোট ইস্যু করে কে?",
        ["মহাব্যবস্থাপক", "গভর্নর", "অর্থ সচিব", "অর্থমন্ত্রী"],
        2,
        "গভর্নর বাংলাদেশ ব্যাংকের পক্ষে বড় অঙ্কের নোটে স্বাক্ষর করেন। কিন্তু এক টাকার নোট সরকারি নোট — এটি সরকারের পক্ষে অর্থ মন্ত্রণালয়ের সচিব (অর্থ সচিব) ইস্যু করেন।",
        "তত্ত্ব: বাংলাদেশে ১ টাকার নোট ও মুদ্রা সরকারের পক্ষে অর্থ সচিব ইস্যু করেন; ২ টাকা থেকে বড় সব নোট বাংলাদেশ ব্যাংকের গভর্নরের স্বাক্ষরে ইস্যু হয়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        0,
        "কে উৎপাদনের ঝুঁকি বহন করে?",
        ["ভূমি", "শ্রম", "সংগঠন", "মূলধন"],
        2,
        "ভূমি, শ্রম ও মূলধন নির্দিষ্ট পারিতোষিক (খাজনা, মজুরি, সুদ) পায় — ঝুঁকি তাদের নয়। সব উপকরণ সমন্বয় করে উৎপাদন চালানো সংগঠক বা উদ্যোক্তাই লাভ-লোকসানের ঝুঁকি বহন করেন এবং মুনাফা পান।",
        "তত্ত্ব: উৎপাদনের চার উপকরণ — ভূমি (খাজনা), শ্রম (মজুরি), মূলধন (সুদ) ও সংগঠন (মুনাফা)। সংগঠকের পারিতোষিক মুনাফা অনিশ্চিত বলেই ঝুঁকি তার ওপরই থাকে।",
        "board:কুমিল্লা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "গায়কের গান কোন ধরনের উপযোগ?",
        ["সেবাগত উপযোগ", "স্থানগত উপযোগ", "সময়গত উপযোগ", "রূপগত উপযোগ"],
        0,
        "গান কোনো বস্তুর রূপ বদলায় না, স্থান বা সময়ের ব্যবধানও দূর করে না — গায়কের গান একটি সেবা, যা শুনে অভাব পূরণ হয়। তাই এটি সেবাগত উপযোগ।",
        "তত্ত্ব: উপযোগের প্রকার — রূপগত (বস্তুর রূপ বদলে), স্থানগত (পরিবহনে), সময়গত (সংরক্ষণে) ও সেবাগত (সেবা প্রদানে — যেমন শিক্ষক, চিকিৎসক, গায়কের কাজ)।",
        "board:কুমিল্লা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        18,
        0,
        "১৯৯১ সাল থেকে পণ্য ও সেবার মূল্যের উপর আরোপিত করকে বলে —",
        ["বিক্রয় কর", "মূল্য সংযোজন কর", "আবগারি শুল্ক", "পণ্য কর"],
        1,
        "বিক্রয় কর একবারই ধার্য হয়, আবগারি শুল্ক দেশে উৎপাদিত নির্দিষ্ট পণ্যে বসে। ১৯৯১ সাল থেকে বাংলাদেশে উৎপাদন ও সরবরাহের প্রতিটি স্তরে মূল্য সংযোজনের ওপর যে কর চালু আছে, তাই মূল্য সংযোজন কর (VAT)।",
        "তত্ত্ব: মূল্য সংযোজন কর (VAT) — প্রতিটি স্তরে শুধু সংযোজিত মূল্যের ওপর কর ধার্য হয়, আগের স্তরে দেওয়া করের উপকরণ কর রেয়াত পাওয়া যায়। বাংলাদেশে VAT চালু হয় ১৯৯১ সালে।",
        "board:ঢাকা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        17,
        2,
        "BT = (X − M) > 0 দ্বারা কী নির্দেশ করে?",
        [
          "বাণিজ্যের ভারসাম্য",
          "অনুকূল বাণিজ্যের ভারসাম্য",
          "লেনদেন ভারসাম্য",
          "প্রতিকূল বাণিজ্যের ভারসাম্য",
        ],
        1,
        "BT শূন্য হলে তা শুধু ভারসাম্য, ঋণাত্মক হলে প্রতিকূল। X (রপ্তানি) M (আমদানি) অপেক্ষা বড় হলে BT ধনাত্মক হয় — অর্থাৎ রপ্তানি বেশি, তাই বাণিজ্য ভারসাম্য অনুকূল।",
        "তত্ত্ব: বাণিজ্য ভারসাম্য BT = রপ্তানি (X) − আমদানি (M)। BT > ০ অনুকূল (উদ্বৃত্ত), BT < ০ প্রতিকূল (ঘাটতি), BT = ০ ভারসাম্য।",
        "board:ঢাকা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        0,
        "জাহিদ সাহেব বাড়ি ভাড়া বাবদ ৫,০০০ টাকা পান। এর মধ্যে সুদ বাবদ ১,০০০ টাকা, রক্ষণাবেক্ষণের জন্য ১,০০০ টাকা ও ঝুঁকির মুনাফা বাবদ ১,০০০ টাকা অন্তর্ভুক্ত। জাহিদ সাহেবের নিট খাজনার পরিমাণ কত?",
        ["১,০০০ টাকা", "২,০০০ টাকা", "৩,০০০ টাকা", "৫,০০০ টাকা"],
        1,
        "মোট খাজনা ৫,০০০ টাকা থেকে সুদ, রক্ষণাবেক্ষণ ব্যয় ও ঝুঁকির মুনাফা বাদ দিলে নিট খাজনা পাওয়া যায়: ৫,০০০ − (১,০০০ + ১,০০০ + ১,০০০) = ২,০০০ টাকা। শুধু ভাড়ার পুরো টাকাটাই নিট খাজনা নয়।",
        "তত্ত্ব: নিট খাজনা = মোট খাজনা − (সুদ + রক্ষণাবেক্ষণ ব্যয় + ব্যবস্থাপনা ব্যয় + ঝুঁকির মুনাফা)। জমির খাঁটি ব্যবহারের মূল্যই নিট খাজনা।",
        "board:চট্টগ্রাম বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        7,
        2,
        "নিম খাজনা (Quasi-rent) ধারণাটি কে প্রবর্তন করেন?",
        [
          "অর্থনীতিবিদ হেনরি জর্জ",
          "অধ্যাপক মার্শাল",
          "ডেভিড রিকার্ডো",
          "অ্যাডাম স্মিথ",
        ],
        1,
        "রিকার্ডো দিয়েছেন ধ্রুপদি খাজনা তত্ত্ব, কিন্তু স্বল্পকালে মানবসৃষ্ট উপকরণের (যন্ত্রপাতি ইত্যাদি) আয়কে ‘নিম খাজনা’ নামে আলাদা ধারণা দেন অধ্যাপক আলফ্রেড মার্শাল।",
        "তত্ত্ব: নিম খাজনা = মোট আয় (TR) − মোট পরিবর্তনশীল ব্যয় (TVC)। স্বল্পকালে স্থায়ী উপকরণের যোগান সীমিত থাকায় এই উদ্বৃত্ত আয় হয়; দীর্ঘকালে তা বিলীন হয়।",
        "board:চট্টগ্রাম বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        7,
        2,
        "নিম খাজনা পরিমাপের সূত্র কোনটি?",
        ["TR − TC", "TR − TVC", "TR − AC", "TR − AVC"],
        1,
        "নিম খাজনা হলো স্বল্পকালে স্থায়ী উপকরণের উদ্বৃত্ত — মোট আয় থেকে শুধু পরিবর্তনশীল ব্যয় বাদ দিলেই তা পাওয়া যায়। TR − TC দিলে মোট মুনাফা পাওয়া যাবে, নিম খাজনা নয়।",
        "তত্ত্ব: নিম খাজনা = TR − TVC। স্বল্পকালে ফার্ম TVC উঠলেই উৎপাদন চালিয়ে যায়; TR ও TVC-র পার্থক্যই স্থায়ী উপকরণের নিম খাজনা।",
        "board:ঢাকা বোর্ড ২০১৯ — হুবহু",
      ),
      MQ(
        4,
        1,
        "প্রকৃত মজুরির সূত্র কোনটি?",
        ["W/P", "W + P", "W − P", "P/W"],
        0,
        "প্রকৃত মজুরি মানে আর্থিক মজুরি দিয়ে কতটা পণ্য কেনা যায় — তাই আর্থিক মজুরি (W)-কে দামস্তর (P) দিয়ে ভাগ করতে হয়। যোগ-বিয়োগে ক্রয়ক্ষমতা বোঝা যায় না।",
        "তত্ত্ব: প্রকৃত মজুরি = আর্থিক মজুরি ÷ দামস্তর (W/P)। দামস্তর বাড়লে প্রকৃত মজুরি কমে, কমলে বাড়ে — অর্থাৎ প্রকৃত মজুরি দামস্তরের বিপরীত অনুপাতে বদলায়।",
        "board:বরিশাল বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        5,
        0,
        "উৎপাদনের যে অংশ পুনরায় উৎপাদন কাজে ব্যবহৃত হয়, তাকে কী বলে?",
        ["ভূমি", "শ্রম", "মূলধন", "সংগঠন"],
        2,
        "ভূমি প্রকৃতির দান, শ্রম মানুষের শ্রমশক্তি — কোনোটিই উৎপাদনের উৎপাদিত অংশ নয়। উৎপাদিত সম্পদের যে অংশ ভোগে না গিয়ে আবার উৎপাদনে লাগানো হয় (যন্ত্রপাতি, কাঁচামালের মজুদ ইত্যাদি), তাই মূলধন।",
        "তত্ত্ব: মূলধন = মানুষের শ্রম দ্বারা উৎপাদিত সেই সম্পদ, যা আরও সম্পদ উৎপাদনে ব্যবহৃত হয়। মার্শালের ভাষায়, ‘প্রকৃতির দান ছাড়া সব সম্পদই মূলধন।’",
        "board:বরিশাল বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        5,
        0,
        "মি. জাকিরের দেশে ২০১৪ সালে মূলধনের পরিমাণ ছিল ১,০০০ কোটি টাকা। ২০১৫ সালে মূলধন বৃদ্ধি পেয়ে ১,২০০ কোটি টাকা হয়। দেশটিতে মূলধন গঠনের হার কত?",
        ["১০%", "২০%", "৩০%", "৪০%"],
        1,
        "মূলধন বেড়েছে ১,২০০ − ১,০০০ = ২০০ কোটি টাকা। গঠনের হার = (২০০ ÷ ১,০০০) × ১০০ = ২০%। মোট মূলধনের ওপর বৃদ্ধির হারই ধরতে হয়।",
        "তত্ত্ব: মূলধন গঠনের হার = (নির্দিষ্ট সময়ে মূলধনের নিট বৃদ্ধি ÷ প্রারম্ভিক মূলধন) × ১০০। সঞ্চয় ও বিনিয়োগ বাড়লে এই হার বাড়ে।",
        "board:বরিশাল বোর্ড ২০১৬ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        0,
        "সরকারি নোট কোনটি?",
        ["২ টাকার নোট", "৫ টাকার নোট", "১০ টাকার নোট", "২০ টাকার নোট"],
        0,
        "৫, ১০, ২০ টাকাসহ বড় মূল্যের নোট ইস্যু করে বাংলাদেশ ব্যাংক — এগুলো ব্যাংক নোট। শুধু ১ ও ২ টাকার নোট (ও সব মুদ্রা) ইস্যু করে সরকারের অর্থ মন্ত্রণালয় — তাই ২ টাকার নোটই সরকারি নোট।",
        "তত্ত্ব: সরকারি নোট = সরকার কর্তৃক ইস্যুকৃত নোট (১ ও ২ টাকা); ব্যাংক নোট = কেন্দ্রীয় ব্যাংক কর্তৃক ইস্যুকৃত নোট (৫ টাকা ও তদূর্ধ্ব)। দুটোই বিহিত মুদ্রা।",
        "board:চট্টগ্রাম বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        4,
        0,
        "ওকালতি ছেড়ে শিক্ষকতায় আসলে শ্রমের গতিশীলতা হবে—",
        [
          "পেশাগত গতিশীলতা",
          "স্তরগত গতিশীলতা",
          "ভৌগোলিক গতিশীলতা",
          "শিল্পগত গতিশীলতা",
        ],
        0,
        "একই এলাকায় থেকে শুধু পেশা বদল হয়েছে — স্থান বদল হয়নি, তাই ভৌগোলিক নয়। এক পেশা থেকে অন্য পেশায় যাওয়াই পেশাগত গতিশীলতা।",
        "তত্ত্ব: শ্রমের গতিশীলতার প্রকার — পেশাগত (পেশা বদল), ভৌগোলিক (স্থান বদল), শিল্পগত (শিল্প বদল), স্তরগত (একই পেশায় পদমর্যাদা বদল)।",
        "board:চট্টগ্রাম বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        9,
        0,
        "অর্থের যোগান দ্বিগুণ হলে— i. দামস্তর কমবে ii. দামস্তর বাড়বে iii. অর্থের মূল্য অর্ধেক হবে; নিচের কোনটি সঠিক?",
        ["i", "ii", "i ও iii", "ii ও iii"],
        3,
        "অন্যান্য অবস্থা স্থির থাকলে অর্থের যোগান দ্বিগুণ হলে দামস্তরও দ্বিগুণ হয় — অর্থাৎ দামস্তর কমবে না, বাড়বে। আর দামস্তর দ্বিগুণ হলে প্রতি টাকার ক্রয়ক্ষমতা অর্ধেকে নেমে আসে, অর্থাৎ অর্থের মূল্য অর্ধেক হয়।",
        "তত্ত্ব: ফিশারের পরিমাণ তত্ত্ব: MV = PT; V ও T স্থির থাকলে M দ্বিগুণ → P দ্বিগুণ। অর্থের মূল্য = 1/P, তাই P দ্বিগুণ হলে অর্থের মূল্য অর্ধেক।",
        "board:বরিশাল বোর্ড ২০১৬ — হুবহু",
      ),
      MQ(
        0,
        2,
        "উৎপাদন সম্ভাবনা রেখা কয়টি পণ্যের সর্বাধিক পরিমাণ উৎপাদন নিয়ে আলোচনা করে?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        0,
        "তুমি যদি ৩টি, ৪টি বা ৫টি বেছে নাও, তাহলে ভুল হবে — উৎপাদন সম্ভাবনা রেখায় একসঙ্গে দুটি দ্রব্যের উৎপাদন-সংমিশ্রণ দেখানো হয়, তিন বা ততোধিক দ্রব্যের নয়।",
        "তত্ত্ব: নির্দিষ্ট সম্পদ ও চলতি প্রযুক্তিতে দুটি দ্রব্যের সম্ভাব্য বিভিন্ন উৎপাদন-সংমিশ্রণ যে রেখার বিন্দুগুলোতে দেখানো হয়, তাকেই উৎপাদন সম্ভাবনা রেখা (PPC) বলে।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — উৎপাদন সম্ভাবনা রেখা",
      ),
      MQ(
        2,
        1,
        "উৎপাদনের পরিমাণ বাড়লেও যে ব্যয় অপরিবর্তিত থাকে, তাকে কী বলে?",
        ["স্থির ব্যয়", "পরিবর্তনশীল ব্যয়", "মোট ব্যয়", "প্রান্তিক ব্যয়"],
        0,
        "তুমি যদি পরিবর্তনশীল ব্যয় বেছে নাও, তাহলে ভুল হবে — পরিবর্তনশীল ব্যয় উৎপাদনের সঙ্গে বাড়ে-কমে; আর মোট ব্যয় ও প্রান্তিক ব্যয়ও উৎপাদনের পরিমাণের সঙ্গে বদলায়, কেবল স্থির ব্যয়ই অপরিবর্তিত থাকে।",
        "তত্ত্ব: উৎপাদন হোক বা না হোক, যে ব্যয় বহন করতেই হয় এবং উৎপাদনের হ্রাস-বৃদ্ধিতে যার পরিবর্তন হয় না, তাকে স্থির ব্যয় (Fixed Cost) বলে, যেমন কারখানার ভাড়া।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — উৎপাদন ব্যয় (স্থির ব্যয়)",
      ),
      MQ(
        6,
        0,
        "পৃথিবীতে সর্বপ্রথম কোন ব্যবসায় শুরু হয়েছিল?",
        ["অংশীদারি", "রাষ্ট্রীয়", "এক মালিকানা", "যৌথ মূলধনী"],
        2,
        "তুমি যদি অংশীদারি, রাষ্ট্রীয় বা যৌথ মূলধনী ব্যবসায় বেছে নাও, তাহলে ভুল হবে — এগুলো পরবর্তীকালে গড়ে ওঠা সংগঠন; মানবসভ্যতার শুরুতে একক ব্যক্তির উদ্যোগেই প্রথম ব্যবসায় শুরু হয়েছিল।",
        "তত্ত্ব: একজন ব্যক্তির মালিকানায় প্রতিষ্ঠিত, পরিচালিত ও নিয়ন্ত্রিত ব্যবসায়কে একমালিকানা ব্যবসায় বলে; এটিই সবচেয়ে প্রাচীনতম ব্যবসায় সংগঠন।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — ব্যবসায় সংগঠনের রূপ",
      ),
      MQ(
        6,
        1,
        "কারবারের ঝুঁকি গ্রহণকারীকে বলা হয়—",
        ["উদ্যোক্তা", "ব্যবস্থাপক", "শ্রমিক", "ভোক্তা"],
        0,
        "তুমি যদি ব্যবস্থাপক, শ্রমিক বা ভোক্তা বাছো, ভুল করবে — ব্যবস্থাপক বেতনের বিনিময়ে কাজ করেন, শ্রমিক মজুরি পান এবং ভোক্তা পণ্য কেনেন; কারবারের লাভ-ক্ষতির ঝুঁকি নেন উদ্যোক্তাই।",
        "তত্ত্ব: যিনি নতুন ধারণা নিয়ে উদ্যোগ গড়ে তোলেন, উৎপাদনের উপকরণগুলো একত্র করেন এবং কারবারের ঝুঁকি বহন করেন, তিনিই উদ্যোক্তা।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — উদ্যোক্তার ভূমিকা",
      ),
      MQ(
        9,
        1,
        "কোনটি মুদ্রাস্ফীতির কারণ?",
        [
          "উৎপাদন বৃদ্ধি",
          "মুদ্রার যোগান বৃদ্ধি",
          "আমদানি বৃদ্ধি",
          "রপ্তানি বৃদ্ধি",
        ],
        1,
        "তুমি যদি উৎপাদন বৃদ্ধি বা আমদানি বৃদ্ধি বেছে নাও, তাহলে ভুল হবে — এগুলোতে বাজারে পণ্যের যোগান বাড়ে, ফলে দাম কমার চাপ তৈরি হয়, বাড়ে না; মুদ্রার যোগান বাড়লে সীমিত পণ্যের পেছনে বেশি অর্থ ছোটে, তাই দামস্তর বাড়ে।",
        "তত্ত্ব: অর্থের যোগান বৃদ্ধি পেলে সামগ্রিক চাহিদা যোগানের চেয়ে বেশি হয়, ফলে দামস্তর ক্রমাগত বাড়ে — এটিই চাহিদা-প্ররোচিত মুদ্রাস্ফীতির প্রধান কারণ।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — মুদ্রাস্ফীতির কারণ",
      ),
      MQ(
        14,
        0,
        "খাদ্য নিরাপত্তা বলতে কী বোঝায়?",
        [
          "খাদ্যের প্রাপ্যতা ও ক্রয়ক্ষমতা",
          "খাদ্যের দুষ্প্রাপ্যতা",
          "খাদ্যের রপ্তানি আয়",
          "সস্তা খাদ্য",
        ],
        0,
        "তুমি যদি খাদ্যের দুষ্প্রাপ্যতা বা সস্তা খাদ্য বেছে নাও, তাহলে ভুল হবে — দুষ্প্রাপ্যতা খাদ্য নিরাপত্তার অভাব বোঝায়, আর সস্তা খাদ্য একা নিরাপত্তা নিশ্চিত করে না; নিরাপত্তা মানে সবার কাছে পর্যাপ্ত খাদ্যের প্রাপ্যতা ও তা কেনার ক্ষমতা থাকা।",
        "তত্ত্ব: বর্তমান খাদ্য চাহিদা পূরণ এবং ভবিষ্যৎ চাহিদা মোকাবিলায় প্রয়োজনীয় খাদ্যের উৎপাদন, মজুত ও সরবরাহের পরিকল্পনা ও ব্যবস্থাকেই খাদ্য নিরাপত্তা বলে।",
        "model:Courstika — অর্থনীতি ২য় পত্র ৫ম অধ্যায় MCQ",
      ),
      MQ(
        14,
        1,
        "খাদ্যশস্যের উৎপাদন কম হলে কী দেখা দেয়?",
        ["চাহিদা কম", "খাদ্য আমদানি", "খাদ্য ঘাটতি", "যোগান বেশি"],
        2,
        "তুমি যদি চাহিদা কম বা যোগান বেশি বেছে নাও, তাহলে ভুল হবে — উৎপাদন কমলে যোগান কমে, চাহিদা কমে না; আর খাদ্য আমদানি ঘাটতি মোকাবিলার একটি উপায় মাত্র, ঘাটতি নিজে নয়।",
        "তত্ত্ব: চাহিদার তুলনায় খাদ্যশস্যের উৎপাদন ও যোগান কম হলে খাদ্য ঘাটতি দেখা দেয়; প্রাকৃতিক দুর্যোগ, ভূমির উর্বরতা হ্রাস ও জনসংখ্যা বৃদ্ধি এর প্রধান কারণ।",
        "model:Courstika — অর্থনীতি ২য় পত্র ৫ম অধ্যায় MCQ",
      ),
      MQ(
        19,
        0,
        "দারিদ্র্য চক্র (Vicious Circle of Poverty) বলতে কী বোঝায়?",
        [
          "দারিদ্র্য থেকে বেরিয়ে আসার জন্য একটি চক্রাকার প্রক্রিয়া",
          "নিম্ন আয়, নিম্ন সঞ্চয়, নিম্ন বিনিয়োগ এবং নিম্ন উৎপাদনশীলতার একটি দুষ্টচক্র যা দারিদ্র্যকে ধরে রাখে",
          "শুধু প্রাকৃতিক দুর্যোগের কারণে সৃষ্ট দারিদ্র্য",
          "সরকারি নীতির কারণে সৃষ্ট দারিদ্র্য",
        ],
        1,
        "তুমি যদি প্রথম অপশনটি বেছে নাও, তাহলে ভুল হবে — দারিদ্র্য চক্র দারিদ্র্য থেকে বেরিয়ে আসার পথ নয়, বরং দারিদ্র্যে আটকে থাকার চক্র; আর এটি কেবল প্রাকৃতিক দুর্যোগ বা সরকারি নীতির ফলও নয়।",
        "তত্ত্ব: নিম্ন আয় থেকে নিম্ন সঞ্চয়, তা থেকে নিম্ন বিনিয়োগ, তা থেকে নিম্ন উৎপাদনশীলতা, আবার নিম্ন আয় — এই চক্রাকার প্রক্রিয়ায় দারিদ্র্য নিজেই দারিদ্র্যকে টিকিয়ে রাখে, একেই দারিদ্র্যের দুষ্টচক্র বলে।",
        "model:MyExaminer — দারিদ্র্য চক্র MCQ",
      ),
      MQ(
        19,
        1,
        "দারিদ্র্য বিমোচনে কোন কর্মসূচিটি এখন পর্যন্ত সফল হিসেবে বিবেচিত হয়?",
        ["ক্ষুদ্রঋণ", "শিক্ষা", "সুশাসন", "স্বাস্থ্য"],
        0,
        "তুমি যদি শিক্ষা, সুশাসন বা স্বাস্থ্য বেছে নাও, তাহলে ভুল হবে — এগুলো দারিদ্র্য বিমোচনে গুরুত্বপূর্ণ হলেও, জামানতবিহীন ক্ষুদ্রঋণই গ্রামীণ দরিদ্র, বিশেষত নারীদের স্বাবলম্বী করার ক্ষেত্রে সবচেয়ে সফল কর্মসূচি হিসেবে বিবেচিত হয়।",
        "তত্ত্ব: ক্ষুদ্রঋণের মাধ্যমে দরিদ্র মানুষ মূলধন পেয়ে আত্মকর্মসংস্থান সৃষ্টি করতে পারে, আয় বাড়ে এবং দারিদ্র্য ধীরে ধীরে কমে — তাই এটি দারিদ্র্য বিমোচনের সফল মডেল।",
        "model:SATT Academy অনলাইন প্রশ্নব্যাংক — দারিদ্র্য বিমোচন",
      ),
      MQ(
        0,
        1,
        "‘কেন্দ্রীয় পরিকল্পনা’ কোন অর্থব্যবস্থার অন্যতম প্রধান বৈশিষ্ট্য?",
        ["ধনতান্ত্রিক", "সমাজতান্ত্রিক", "মিশ্র", "ইসলামি"],
        1,
        "ধনতান্ত্রিক অর্থব্যবস্থায় বাজার ব্যবস্থা ও ব্যক্তিগত উদ্যোগই প্রধান, কেন্দ্রীয় পরিকল্পনা নয়। সমাজতান্ত্রিক অর্থব্যবস্থায় উৎপাদনের উপকরণ রাষ্ট্রীয় মালিকানায় থাকে এবং সব অর্থনৈতিক সিদ্ধান্ত কেন্দ্রীয় পরিকল্পনা কর্তৃপক্ষ গ্রহণ করে।",
        "তত্ত্ব: সমাজতান্ত্রিক অর্থব্যবস্থার বৈশিষ্ট্য — রাষ্ট্রীয় মালিকানা, কেন্দ্রীয় পরিকল্পনা, দাম ব্যবস্থার অনুপস্থিতি ও মুনাফার পরিবর্তে সামাজিক কল্যাণের লক্ষ্য।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        0,
        1,
        "অভাবের তুলনায় সম্পদের সীমাবদ্ধতাকে কী বলে?",
        ["চাহিদা", "দুষ্প্রাপ্যতা", "নির্বাচন", "যোগান"],
        1,
        "চাহিদা বা যোগান দিয়ে সম্পদের সীমাবদ্ধতা বোঝায় না। মানুষের অভাব অসীম, কিন্তু তা মেটানোর সম্পদ সীমিত — অভাবের তুলনায় সম্পদের এই সীমাবদ্ধতাকেই দুষ্প্রাপ্যতা (Scarcity) বলে, যা অর্থনীতির মূল সমস্যা।",
        "তত্ত্ব: দুষ্প্রাপ্যতা থেকেই নির্বাচন সমস্যার জন্ম — সীমিত সম্পদ কোন অভাব পূরণে আগে ব্যবহার হবে, তা বেছে নিতে হয়; এই বেছে নেওয়ার ব্যয়ই সুযোগ ব্যয়।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        1,
        0,
        "কোন পরিস্থিতিতে প্রান্তিক উপযোগ ঋণাত্মক হয়?",
        [
          "মোট উপযোগ সর্বোচ্চ হলে",
          "মোট উপযোগ ক্রমবর্ধমান হারে বাড়লে",
          "মোট উপযোগ হ্রাস পেলে",
          "মোট উপযোগ ক্রমহ্রাসমান হারে বাড়লে",
        ],
        2,
        "মোট উপযোগ সর্বোচ্চ হলে প্রান্তিক উপযোগ শূন্য হয়, ঋণাত্মক নয়। তৃপ্তির সীমা পেরিয়ে আরও ভোগ করলে মোট উপযোগ কমতে শুরু করে — তখন অতিরিক্ত একক থেকে উপযোগ না পেয়ে বরং অসুবিধা হয়, অর্থাৎ প্রান্তিক উপযোগ ঋণাত্মক হয়।",
        "তত্ত্ব: মোট উপযোগ (TU) ও প্রান্তিক উপযোগের (MU) সম্পর্ক — TU বাড়লে MU ধনাত্মক, TU সর্বোচ্চ হলে MU শূন্য, TU কমলে MU ঋণাত্মক।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        1,
        0,
        "চাহিদা বিধির গাণিতিক প্রকাশকে বলে—",
        ["চাহিদা সূচি", "চাহিদা সমীকরণ", "চাহিদা রেখা", "ব্যক্তিগত চাহিদা"],
        1,
        "চাহিদা সূচি হলো তালিকা আকারে এবং চাহিদা রেখা হলো চিত্রের মাধ্যমে প্রকাশ। দাম ও চাহিদার পরিমাণের সম্পর্ককে যখন গাণিতিক সমীকরণে (যেমন Qd = a − bP) প্রকাশ করা হয়, তাকে চাহিদা সমীকরণ বা চাহিদা অপেক্ষক বলে।",
        "তত্ত্ব: চাহিদা প্রকাশের তিন রূপ — চাহিদা সূচি (তালিকা), চাহিদা রেখা (চিত্র) ও চাহিদা সমীকরণ (গাণিতিক)। তিনটিই একই চাহিদা বিধিকে ভিন্ন ভিন্নভাবে প্রকাশ করে।",
        "board:রাজশাহী বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        8,
        2,
        "উদ্দীপকটি পড়ো: MV = PT; এখানে M = 500, V = 10, T = 100। উদ্দীপকে P-এর মান কত?",
        ["50", "100", "500", "1000"],
        0,
        "শুধু M-এর মান বা অন্য সংখ্যা ধরলে হবে না। ফিশারের সমীকরণ থেকে P = MV ÷ T = (500 × 10) ÷ 100 = 5000 ÷ 100 = 50।",
        "তত্ত্ব: ফিশারের বিনিময় সমীকরণ MV = PT, যেখানে M = অর্থের পরিমাণ, V = অর্থের প্রচলন গতি, P = দামস্তর, T = লেনদেনের পরিমাণ। এখান থেকে যেকোনো একটি চলক বের করা যায়।",
        "board:রাজশাহী বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        2,
        1,
        "কোনো দ্রব্যের অতিরিক্ত এক একক উৎপাদনের জন্য যে অতিরিক্ত ব্যয় হয়, তাকে বলে—",
        ["মোট ব্যয়", "গড় ব্যয়", "প্রান্তিক ব্যয়", "পরিবর্তনীয় ব্যয়"],
        2,
        "মোট ব্যয় হলো সব এককের মোট খরচ, গড় ব্যয় হলো এককপ্রতি গড়। ‘অতিরিক্ত এক এককের জন্য অতিরিক্ত ব্যয়’ — এই সংজ্ঞাটি প্রান্তিক ব্যয়ের (Marginal Cost)। উৎপাদন এক একক বাড়ালে মোট ব্যয় যতটুকু বাড়ে, তা-ই প্রান্তিক ব্যয়।",
        "তত্ত্ব: প্রান্তিক ব্যয় MC = ΔTC ÷ ΔQ। পূর্ণ প্রতিযোগিতায় ফার্মের ভারসাম্য নির্ধারণে MC রেখার ভূমিকাই সবচেয়ে গুরুত্বপূর্ণ।",
        "board:রাজশাহী বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        12,
        0,
        "উদ্দীপকটি পড়ো: জামাল পৃথিবীর বৃহত্তম পাটকলে চাকরি করতেন। সেই সময় এই শিল্প পণ্যই বেশি রপ্তানি হতো। কিন্তু বর্তমানে সেই কল নেই। উদ্দীপকে উল্লিখিত শিল্পটি কোন ধরনের?",
        ["ক্ষুদ্র শিল্প", "মাঝারি শিল্প", "বৃহৎ শিল্প", "সংরক্ষিত শিল্প"],
        2,
        "পৃথিবীর বৃহত্তম পাটকল (আদমজী পাটকল) ক্ষুদ্র বা মাঝারি হতে পারে না — বিপুল মূলধন, হাজার হাজার শ্রমিক ও বৃহৎ পরিসরে উৎপাদনের কারণে এটি বৃহৎ শিল্পের উদাহরণ।",
        "তত্ত্ব: বিনিয়োগ ও শ্রমিক সংখ্যার ভিত্তিতে শিল্পের শ্রেণিবিভাগ — কুটির, ক্ষুদ্র, মাঝারি ও বৃহৎ শিল্প। পাটকল, ইস্পাত ও জাহাজ নির্মাণ বৃহৎ শিল্পের অন্তর্ভুক্ত।",
        "board:রাজশাহী বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        14,
        2,
        "TCB-এর কাজ কী?",
        [
          "খাদ্যের ভেজাল প্রতিরোধ করা",
          "তামাক নিয়ন্ত্রণ করা",
          "পরিবহন ব্যবস্থা নিয়ন্ত্রণ করা",
          "ন্যায্যমূল্যে পণ্য বিক্রয় করা",
        ],
        3,
        "ভেজাল প্রতিরোধ BSTI ও ভোক্তা অধিদপ্তরের কাজ, TCB-এর নয়। TCB (Trading Corporation of Bangladesh) নিত্যপ্রয়োজনীয় পণ্য আমদানি ও মজুদ করে খোলাবাজারে ন্যায্যমূল্যে বিক্রি করে — যাতে বাজারে পণ্যের ঘাটতি ও মূল্যবৃদ্ধি নিয়ন্ত্রণে থাকে।",
        "তত্ত্ব: খাদ্য নিরাপত্তায় সরকারের ভূমিকা — TCB-এর মাধ্যমে ন্যায্যমূল্যে পণ্য বিক্রি, খাদ্য মজুদ গড়ে তোলা ও রেশনিং ব্যবস্থা চালু রাখা।",
        "board:রাজশাহী বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        13,
        0,
        "কাম্য জনসংখ্যার সূত্র কে প্রদান করেন?",
        ["ম্যালথাস", "ডাল্টন", "মার্শাল", "স্যামুয়েলসন"],
        1,
        "ম্যালথাস জনসংখ্যা তত্ত্ব দিয়েছেন, কাম্য জনসংখ্যার সূত্র নয়। কাম্য জনসংখ্যা ধারণার ভিত্তিতে অর্থনীতিবিদ ডাল্টন জনসংখ্যার কাম্য মাত্রা পরিমাপের সূত্র প্রদান করেন।",
        "তত্ত্ব: কাম্য জনসংখ্যা — যে জনসংখ্যায় মাথাপিছু আয় সর্বোচ্চ হয়। ডাল্টনের সূত্রে প্রকৃত জনসংখ্যা ও কাম্য জনসংখ্যার পার্থক্য দিয়ে জনসংখ্যার আধিক্য বা ঘাটতি মাপা হয়।",
        "board:রাজশাহী বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        1,
        2,
        "যোগান অপেক্ষক Qs = -5 + P হলে কোন দামে যোগান শূন্য হবে?",
        ["-৫", "০", "৫", "১০"],
        2,
        "যোগান শূন্য হবে ভেবে অনেকে দাম ০ বেছে নেন, কিন্তু যোগান শূন্য হয় যখন Qs = 0 হয়, অর্থাৎ -5 + P = 0 থেকে P = 5 পাওয়া যায়।",
        "তত্ত্ব: যোগান অপেক্ষকে Qs = 0 বসালে ভারসাম্য দাম পাওয়া যায়; এখানে -5 + P = 0 হলে P = 5।",
        "board:ঢাকা বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        2,
        2,
        "একচেটিয়া বাজারে গড় আয় (AR) ও প্রান্তিক আয় (MR) সম্পর্কে কোনটি সঠিক?",
        ["AR = MR", "AR > MR", "AR < MR", "AR = 0"],
        1,
        "অনেকে ভাবেন সব বাজারেই AR = MR হয়, কিন্তু তা শুধু পূর্ণ প্রতিযোগিতায় সত্য; একচেটিয়ায় বেশি বিক্রি করতে দাম কমাতে হয়, তাই অতিরিক্ত একক থেকে আয় গড় আয়ের চেয়ে কম হয়।",
        "তত্ত্ব: একচেটিয়া বাজারে AR রেখা নিম্নগামী এবং MR রেখা AR রেখার নিচে থাকে, অর্থাৎ AR > MR।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        4,
        2,
        "ট্রেড ইউনিয়নের প্রধান উদ্দেশ্য কোনটি?",
        [
          "শ্রমিকদের মজুরি ও কর্মপরিবেশের স্বার্থ রক্ষা",
          "মালিকের মুনাফা বাড়ানো",
          "সরকারের রাজস্ব বাড়ানো",
          "পণ্যের দাম নির্ধারণ করা",
        ],
        0,
        "অনেকে ট্রেড ইউনিয়নকে মালিকপক্ষের সংগঠন ভাবেন, কিন্তু এটি শ্রমিকদের সংগঠন; এর কাজ মালিকের মুনাফা বাড়ানো নয়, শ্রমিকের ন্যায্য মজুরি ও নিরাপদ কর্মপরিবেশ নিশ্চিত করা।",
        "তত্ত্ব: ট্রেড ইউনিয়ন হলো শ্রমিকদের স্বার্থরক্ষাকারী সংগঠন, যা মজুরি বৃদ্ধি, কাজের পরিবেশ উন্নয়ন ও শ্রমিকের অধিকার আদায়ে কাজ করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        5,
        1,
        "কেইনসের তারল্য পছন্দ তত্ত্ব অনুযায়ী সুদের হার কী দ্বারা নির্ধারিত হয়?",
        [
          "মূলধনের প্রান্তিক দক্ষতা দ্বারা",
          "মুদ্রার চাহিদা ও যোগান দ্বারা",
          "সঞ্চয় ও বিনিয়োগের সমতা দ্বারা",
          "মজুরি হার দ্বারা",
        ],
        1,
        "অনেকে ভাবেন সুদের হার শুধু সঞ্চয় ও বিনিয়োগের সমতায় নির্ধারিত হয়, কিন্তু কেইনসের মতে সুদ হলো তারল্য ত্যাগের পুরস্কার; তাই তা মুদ্রার চাহিদা ও যোগানের ভারসাম্যে নির্ধারিত হয়।",
        "তত্ত্ব: কেইনসের তারল্য পছন্দ তত্ত্ব অনুযায়ী মুদ্রার চাহিদা ও যোগান যেখানে সমান হয়, সেখানেই সুদের হার নির্ধারিত হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        5,
        2,
        "বিনিয়োগ সিদ্ধান্তে মূলধনের প্রান্তিক দক্ষতা (MEC) সুদের হারের চেয়ে বেশি হলে উদ্যোক্তা কী করবেন?",
        [
          "বিনিয়োগ বাড়াবেন",
          "বিনিয়োগ কমাবেন",
          "বিনিয়োগ বন্ধ করবেন",
          "সঞ্চয় বাড়াবেন",
        ],
        0,
        "অনেকে ভাবেন সুদের হার বেশি হলেই বিনিয়োগ লাভজনক হয়, কিন্তু বিনিয়োগ তখনই লাভজনক যখন প্রত্যাশিত আয়ের হার (MEC) সুদের হারের চেয়ে বেশি হয়; তখন উদ্যোক্তা বিনিয়োগ বাড়ান।",
        "তত্ত্ব: MEC > সুদের হার হলে বিনিয়োগ লাভজনক হয়, MEC = সুদের হার হলে বিনিয়োগ ভারসাম্যে থাকে এবং MEC < সুদের হার হলে বিনিয়োগ কমে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        6,
        2,
        "নাইটের ঝুঁকি বহন তত্ত্ব অনুযায়ী মুনাফা কী?",
        ["মূলধনের সুদ", "শ্রমের মজুরি", "জমির খাজনা", "ঝুঁকি বহনের পুরস্কার"],
        3,
        "অনেকে মুনাফাকে মূলধনের সুদ বা শ্রমের মজুরি ভাবেন, কিন্তু সুদ মূলধনের আর মজুরি শ্রমের পারিশ্রমিক; মুনাফা হলো অনিশ্চয়তা ও ঝুঁকি বহনের জন্য উদ্যোক্তার প্রাপ্য পুরস্কার।",
        "তত্ত্ব: নাইটের ঝুঁকি বহন তত্ত্ব অনুযায়ী উদ্যোক্তা ব্যবসায়ের অনিশ্চয়তা ও ঝুঁকি বহন করেন বলেই মুনাফা পান।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        7,
        1,
        "রিকার্ডোর মতে খাজনার উদ্ভবের মূল কারণ কোনটি?",
        [
          "জমির দুষ্প্রাপ্যতা",
          "শ্রমের দক্ষতার পার্থক্য",
          "জমির উর্বরতার পার্থক্য",
          "সরকারি কর",
        ],
        2,
        "অনেকে ভাবেন খাজনা শুধু জমি কম থাকার কারণে সৃষ্টি হয়, কিন্তু রিকার্ডোর মতে সব জমি সমান উর্বর নয়; উৎকৃষ্ট জমি প্রান্তিক জমির তুলনায় যে অতিরিক্ত উৎপাদন দেয়, তার মূল্যই খাজনা।",
        "তত্ত্ব: রিকার্ডোর পার্থক্যমূলক খাজনা তত্ত্ব অনুযায়ী জমির উর্বরতার পার্থক্যের কারণে খাজনার উদ্ভব হয়; প্রান্তিক জমিতে খাজনা শূন্য থাকে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        9,
        2,
        "মুদ্রাস্ফীতির ফলে স্থির আয়ের মানুষের ওপর কী প্রভাব পড়ে?",
        [
          "প্রকৃত আয় কমে যায়",
          "প্রকৃত আয় বেড়ে যায়",
          "সঞ্চয় বেড়ে যায়",
          "ঋণের বোঝা বেড়ে যায়",
        ],
        0,
        "অনেকে ভাবেন আয় একই থাকলে জীবনযাত্রায় কোনো পরিবর্তন হয় না, কিন্তু দাম বাড়লে একই টাকায় কম পণ্য কেনা যায়; তাই নামিক আয় একই থাকলেও স্থির আয়ের মানুষের প্রকৃত আয় কমে যায়।",
        "তত্ত্ব: মুদ্রাস্ফীতিতে দামস্তর বাড়ে বলে অর্থের ক্রয়ক্ষমতা কমে; ফলে স্থির আয়ের মানুষের প্রকৃত আয় হ্রাস পায়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        1,
        "বাংলাদেশের অর্থনীতির প্রধান বৈশিষ্ট্য কোনটি?",
        [
          "শিল্পনির্ভর অর্থনীতি",
          "কৃষিনির্ভর মিশ্র অর্থনীতি",
          "সম্পূর্ণ সমাজতান্ত্রিক অর্থনীতি",
          "সেবানির্ভর উন্নত অর্থনীতি",
        ],
        1,
        "অনেকে বাংলাদেশকে শুধু শিল্পনির্ভর বা শুধু কৃষিনির্ভর ভাবেন, কিন্তু এখানে কৃষি এখনো বড় খাত এবং সরকারি ও বেসরকারি উভয় খাতই পাশাপাশি কাজ করে; তাই এটি কৃষিনির্ভর মিশ্র অর্থনীতি।",
        "তত্ত্ব: বাংলাদেশের অর্থনীতি কৃষিনির্ভর মিশ্র অর্থনীতি, যেখানে কৃষির পাশাপাশি শিল্প ও সেবা খাত রয়েছে এবং সরকারি ও বেসরকারি খাত একসঙ্গে কাজ করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        10,
        2,
        "মাথাপিছু আয় নির্ণয়ের সূত্র কোনটি?",
        [
          "মোট দেশজ উৎপাদন ÷ মোট রপ্তানি",
          "মোট সঞ্চয় ÷ মোট বিনিয়োগ",
          "মোট আমদানি ÷ মোট জনসংখ্যা",
          "মোট জাতীয় আয় ÷ মোট জনসংখ্যা",
        ],
        3,
        "অনেকে মাথাপিছু আয় বলতে মোট উৎপাদনকে বোঝেন, কিন্তু মাথাপিছু আয় হলো গড় আয়; তাই মোট জাতীয় আয়কে মোট জনসংখ্যা দিয়ে ভাগ করেই তা বের করতে হয়।",
        "তত্ত্ব: মাথাপিছু আয় = মোট জাতীয় আয় ÷ মোট জনসংখ্যা; এটি একটি দেশের জনগণের গড় আয়ের সূচক।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        11,
        1,
        "কৃষি পণ্যের বাজারজাতকরণে মধ্যস্বত্বভোগীদের কারণে কী হয়?",
        [
          "কৃষক ন্যায্য দাম পান",
          "ভোক্তার দাম কমে",
          "কৃষক কম দাম পান ও ভোক্তা বেশি দাম দেন",
          "পণ্যের মান বেড়ে যায়",
        ],
        2,
        "অনেকে ভাবেন মধ্যস্বত্বভোগী থাকলে কৃষক ও ভোক্তা দুজনেই লাভবান হন, কিন্তু বাস্তবে কৃষক থেকে ভোক্তা পর্যন্ত অনেক হাত বদল হয় বলে কৃষক কম দাম পান আর ভোক্তাকে বেশি দাম দিতে হয়।",
        "তত্ত্ব: কৃষি পণ্যের বাজারজাতকরণে মধ্যস্বত্বভোগীর সংখ্যা বেশি হলে উৎপাদক ও ভোক্তার মধ্যে দামের ব্যবধান বাড়ে এবং কৃষক ন্যায্য দাম থেকে বঞ্চিত হন।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        11,
        2,
        "কৃষি উন্নয়নের জন্য সবচেয়ে কার্যকর উপায় কোনটি?",
        [
          "আধুনিক প্রযুক্তি ও উন্নত বীজের ব্যবহার",
          "শুধু জমির পরিমাণ বাড়ানো",
          "কৃষকের সংখ্যা কমানো",
          "কৃষি পণ্যের দাম কমানো",
        ],
        0,
        "অনেকে ভাবেন শুধু জমি বাড়ালেই কৃষি উন্নয়ন হবে, কিন্তু জমি সীমিত; উন্নত বীজ, সার, সেচ ও আধুনিক প্রযুক্তি ব্যবহার করলেই একই জমিতে বেশি ফসল ফলানো যায়।",
        "তত্ত্ব: কৃষি উন্নয়নের উপায় হলো আধুনিক প্রযুক্তি, উন্নত বীজ, সার, সেচ ও কৃষিঋণের ব্যবহার; এতে উৎপাদনশীলতা বাড়ে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        12,
        2,
        "বাংলাদেশের শিল্পের প্রধান সমস্যা কোনটি?",
        [
          "মূলধনের প্রাচুর্য",
          "বিদ্যুৎ ও জ্বালানির ঘাটতি",
          "শ্রমিকের অভাব",
          "ভোক্তার অভাব",
        ],
        1,
        "অনেকে ভাবেন বাংলাদেশে শিল্পের প্রধান সমস্যা শ্রমিকের অভাব, কিন্তু বাংলাদেশে শ্রমিক প্রচুর; আসল সমস্যা হলো বিদ্যুৎ ও গ্যাসের ঘাটতি, যা শিল্প উৎপাদন ব্যাহত করে।",
        "তত্ত্ব: বাংলাদেশের শিল্পের প্রধান সমস্যাগুলোর মধ্যে বিদ্যুৎ ও জ্বালানির ঘাটতি, মূলধনের অভাব ও দক্ষ শ্রমিকের অভাব উল্লেখযোগ্য; এর মধ্যে জ্বালানি ঘাটতি উৎপাদনে সরাসরি বাধা দেয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        13,
        1,
        "মানবসম্পদ উন্নয়নের প্রধান উপায় কোনটি?",
        [
          "জনসংখ্যা বৃদ্ধি",
          "আমদানি বৃদ্ধি",
          "শিক্ষা ও স্বাস্থ্যের উন্নয়ন",
          "বেকারত্ব বৃদ্ধি",
        ],
        2,
        "অনেকে ভাবেন জনসংখ্যা বাড়লেই মানবসম্পদ বাড়ে, কিন্তু অশিক্ষিত ও অসুস্থ জনগোষ্ঠী সম্পদ নয়, বোঝা; শিক্ষা ও স্বাস্থ্যের উন্নয়নেই মানুষ দক্ষ মানবসম্পদে পরিণত হয়।",
        "তত্ত্ব: মানবসম্পদ উন্নয়ন বলতে শিক্ষা, প্রশিক্ষণ ও স্বাস্থ্যের উন্নয়নের মাধ্যমে মানুষের দক্ষতা ও উৎপাদনশীলতা বাড়ানোকে বোঝায়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        13,
        2,
        "আত্মকর্মসংস্থান বলতে কী বোঝায়?",
        [
          "সরকারি চাকরি করা",
          "বিদেশে চাকরি করা",
          "অন্যের প্রতিষ্ঠানে চাকরি করা",
          "নিজ উদ্যোগে নিজের কর্মসংস্থান সৃষ্টি করা",
        ],
        3,
        "অনেকে আত্মকর্মসংস্থানকে যেকোনো চাকরি ভাবেন, কিন্তু অন্যের প্রতিষ্ঠানে বা সরকারি চাকরি পরের অধীনে কাজ; আত্মকর্মসংস্থান হলো নিজ উদ্যোগে নিজের কাজের ব্যবস্থা করা।",
        "তত্ত্ব: আত্মকর্মসংস্থান হলো নিজের মূলধন, দক্ষতা ও উদ্যোগে নিজের কর্মসংস্থান সৃষ্টি করা; এতে বেকারত্ব কমে ও উদ্যোক্তা তৈরি হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        15,
        0,
        "বাংলাদেশের সব ব্যাংক নিয়ন্ত্রণকারী প্রতিষ্ঠান কোনটি?",
        [
          "বাংলাদেশ ব্যাংক",
          "বাণিজ্যিক ব্যাংক",
          "বিশ্বব্যাংক",
          "অর্থ মন্ত্রণালয়",
        ],
        0,
        "অনেকে ভাবেন বাণিজ্যিক ব্যাংকই ব্যাংক ব্যবস্থা নিয়ন্ত্রণ করে, কিন্তু বাণিজ্যিক ব্যাংক নিজেরাই নিয়ন্ত্রিত প্রতিষ্ঠান; দেশের সব ব্যাংক নিয়ন্ত্রণ করে কেন্দ্রীয় ব্যাংক, বাংলাদেশ ব্যাংক।",
        "তত্ত্ব: বাংলাদেশ ব্যাংক দেশের কেন্দ্রীয় ব্যাংক; এটি নোট প্রচলন করে এবং সব তফসিলি ব্যাংক নিয়ন্ত্রণ ও তদারকি করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        15,
        2,
        "কেন্দ্রীয় ব্যাংকের প্রধান কাজ কোনটি?",
        [
          "ঋণ দেওয়া",
          "নোট প্রচলন ও ঋণ নিয়ন্ত্রণ",
          "আমানত গ্রহণ",
          "বৈদেশিক বাণিজ্য করা",
        ],
        1,
        "অনেকে কেন্দ্রীয় ব্যাংককে সাধারণ বাণিজ্যিক ব্যাংক ভাবেন, কিন্তু এটি জনগণের কাছ থেকে আমানত নেয় না বা সরাসরি ঋণ দেয় না; এর প্রধান কাজ নোট ছাপানো ও দেশের ঋণ ব্যবস্থা নিয়ন্ত্রণ করা।",
        "তত্ত্ব: কেন্দ্রীয় ব্যাংকের প্রধান কাজ হলো নোট প্রচলন, সরকারের ব্যাংক হিসেবে কাজ করা এবং ব্যাংক হারসহ বিভিন্ন উপায়ে ঋণ নিয়ন্ত্রণ করা।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        16,
        1,
        "মুদ্রাস্ফীতি নিয়ন্ত্রণে কেন্দ্রীয় ব্যাংক কোন ব্যবস্থা নেয়?",
        [
          "ব্যাংক হার কমানো",
          "সরকারি ব্যয় বাড়ানো",
          "ব্যাংক হার বাড়ানো",
          "মুদ্রার যোগান বাড়ানো",
        ],
        2,
        "অনেকে ভাবেন ব্যয় বাড়ালে বা মুদ্রার যোগান বাড়ালে মুদ্রাস্ফীতি কমবে, কিন্তু তাতে বাজারে টাকা আরও বাড়ে; ব্যাংক হার বাড়ালে ঋণ ব্যয়বহুল হয়, মুদ্রার যোগান কমে ও দামস্তর নিয়ন্ত্রণে আসে।",
        "তত্ত্ব: মুদ্রাস্ফীতি নিয়ন্ত্রণে কেন্দ্রীয় ব্যাংক ব্যাংক হার বাড়ায় ও ঋণপত্র বিক্রি করে; এতে মুদ্রার যোগান কমে ও দামস্তর স্থিতিশীল হয়।",
        "board:কুমিল্লা বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        16,
        2,
        "মুদ্রাসংকোচন বলতে কী বোঝায়?",
        [
          "দামস্তরের ক্রমাগত বৃদ্ধি",
          "মুদ্রার যোগান বৃদ্ধি",
          "আয়ের বৃদ্ধি",
          "দামস্তরের ক্রমাগত হ্রাস",
        ],
        3,
        "অনেকে মুদ্রাসংকোচনকে মুদ্রাস্ফীতির মতোই দাম বাড়া ভাবেন, কিন্তু দুটি বিপরীত অবস্থা; মুদ্রাসংকোচনে মুদ্রার যোগান কমে বলে দামস্তর ক্রমাগত কমতে থাকে।",
        "তত্ত্ব: মুদ্রাসংকোচন হলো দামস্তরের ক্রমাগত হ্রাস; এতে অর্থের মূল্য বাড়ে, কিন্তু উৎপাদন ও কর্মসংস্থান কমে যেতে পারে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        17,
        0,
        "দুই বা ততোধিক দেশের মধ্যে পণ্য ও সেবার আদান-প্রদানকে কী বলে?",
        [
          "আন্তর্জাতিক বাণিজ্য",
          "অভ্যন্তরীণ বাণিজ্য",
          "খুচরা বাণিজ্য",
          "পাইকারি বাণিজ্য",
        ],
        0,
        "অনেকে দেশের ভেতরে কেনাবেচাকেও আন্তর্জাতিক বাণিজ্য ভাবেন, কিন্তু দেশের ভেতরের বাণিজ্য অভ্যন্তরীণ বাণিজ্য; দুই দেশের মধ্যে আদান-প্রদান হলেই তা আন্তর্জাতিক বাণিজ্য হয়।",
        "তত্ত্ব: আন্তর্জাতিক বাণিজ্য হলো দুই বা ততোধিক দেশের মধ্যে পণ্য ও সেবার আদান-প্রদান; এর মাধ্যমে দেশগুলো নিজেদের অভাব পূরণ করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        17,
        1,
        "বিদেশ থেকে পণ্য কেনাকে কী বলে?",
        ["রপ্তানি", "আমদানি", "পুনঃরপ্তানি", "অভ্যন্তরীণ বাণিজ্য"],
        1,
        "অনেকে আমদানি ও রপ্তানি গুলিয়ে ফেলেন; বিদেশে পণ্য বিক্রি করা রপ্তানি, আর বিদেশ থেকে পণ্য কেনা আমদানি।",
        "তত্ত্ব: আমদানি হলো বিদেশ থেকে পণ্য ও সেবা কেনা, আর রপ্তানি হলো বিদেশে পণ্য ও সেবা বিক্রি করা; দুটির পার্থক্যই বাণিজ্য উদ্বৃত্ত বা ঘাটতি নির্ধারণ করে।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        18,
        2,
        "সরকারের এক বছরের আয়-ব্যয়ের পরিকল্পনাকে কী বলে?",
        ["অর্থনৈতিক পরিকল্পনা", "বাণিজ্যনীতি", "বাজেট", "মুদ্রানীতি"],
        2,
        "অনেকে বাজেটকে শুধু সরকারের ব্যয়ের তালিকা ভাবেন, কিন্তু বাজেটে আয় ও ব্যয় দুটোই থাকে; এক অর্থবছরের আয়-ব্যয়ের এই সামগ্রিক পরিকল্পনাই বাজেট।",
        "তত্ত্ব: বাজেট হলো সরকারের এক অর্থবছরের আয়-ব্যয়ের পরিকল্পনা; এতে রাজস্ব আয়ের উৎস ও ব্যয়ের খাত নির্ধারণ করা হয়।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
      MQ(
        19,
        2,
        "উন্নয়ন পরিকল্পনার মূল লক্ষ্য কী?",
        [
          "অর্থনৈতিক উন্নয়ন ও দারিদ্র্য হ্রাস",
          "শুধু রাজস্ব বাড়ানো",
          "আমদানি বাড়ানো",
          "মুদ্রাস্ফীতি বাড়ানো",
        ],
        0,
        "অনেকে ভাবেন উন্নয়ন পরিকল্পনার লক্ষ্য শুধু সরকারের আয় বাড়ানো, কিন্তু রাজস্ব বাড়ানো উপায় মাত্র; মূল লক্ষ্য হলো অর্থনৈতিক উন্নয়ন, কর্মসংস্থান সৃষ্টি ও দারিদ্র্য হ্রাস।",
        "তত্ত্ব: উন্নয়ন পরিকল্পনা হলো নির্দিষ্ট সময়ে অর্থনৈতিক উন্নয়ন, দারিদ্র্য হ্রাস ও জীবনযাত্রার মান উন্নয়নের জন্য সম্পদের সুপরিকল্পিত ব্যবহার।",
        "model:মডেল টেস্ট — পাঠ্যবইভিত্তিক মডেল টেস্ট",
      ),
    ],
  },
  {
    id: "mkt",
    title: "উৎপাদন ব্যবস্থাপনা ও বিপণন",
    color: "#6d4c2f",
    total: 84,
    chapters: [
      MCH(
        "অধ্যায় ১ • ১ম পত্র: উৎপাদন",
        "উৎপাদন মানে উপযোগ সৃষ্টি — রূপ, স্থান, সময় ও স্বত্বগত উপযোগ।",
        ["উৎপাদন ও উপযোগ", "উৎপাদনের উপকরণের ধারণা", "উৎপাদনের গুরুত্ব"],
      ),
      MCH(
        "অধ্যায় ২ • ১ম পত্র: উৎপাদনের উপকরণ",
        "ভূমি, শ্রম, মূলধন ও সংগঠন — চার উপকরণের সমন্বয়।",
        ["ভূমি ও শ্রম", "মূলধন ও সংগঠন", "উপকরণের সমন্বয়"],
      ),
      MCH(
        "অধ্যায় ৩ • ১ম পত্র: শ্রম বিভাগ",
        "শ্রম বিভাগ ও বিশেষায়ন এবং শ্রমের গতিশীলতা।",
        ["শ্রম বিভাগের ধারণা", "শ্রমের গতিশীলতা", "বিশেষায়নের সুবিধা"],
      ),
      MCH(
        "অধ্যায় ৪ • ১ম পত্র: উৎপাদনের মাত্রা",
        "ক্ষুদ্র ও বৃহৎ মাত্রার উৎপাদন এবং মিতব্যয়িতা।",
        [
          "ক্ষুদ্র ও বৃহৎ মাত্রার উৎপাদন",
          "অভ্যন্তরীণ মিতব্যয়িতা",
          "বাহ্যিক মিতব্যয়িতা",
        ],
      ),
      MCH(
        "অধ্যায় ৫ • ১ম পত্র: উৎপাদন ব্যবস্থাপনা",
        "উৎপাদন ব্যবস্থাপনার ধারণা, ব্যবস্থাপকের কাজ ও উৎপাদন প্রক্রিয়া।",
        [
          "উৎপাদন ব্যবস্থাপনার ধারণা",
          "উৎপাদন ব্যবস্থাপকের কাজ",
          "উৎপাদন প্রক্রিয়ার প্রকারভেদ",
        ],
      ),
      MCH(
        "অধ্যায় ৬ • ১ম পত্র: উৎপাদনশীলতা",
        "উৎপাদনশীলতার সূত্র, তা বাড়ানোর উপায় ও দক্ষতা পরিমাপ।",
        ["উৎপাদনশীলতা", "উৎপাদনশীলতা বাড়ানোর উপায়", "দক্ষতা পরিমাপ"],
      ),
      MCH(
        "অধ্যায় ৭ • ১ম পত্র: কারখানার অবস্থান ও লে-আউট",
        "কারখানার অবস্থান নির্ধারণের উপাদান, প্ল্যান্ট লে-আউট ও শিল্প কেন্দ্রীকরণ।",
        [
          "কারখানার অবস্থান নির্ধারণের উপাদান",
          "প্ল্যান্ট লে-আউট",
          "শিল্প কেন্দ্রীকরণ",
        ],
      ),
      MCH(
        "অধ্যায় ৮ • ১ম পত্র: মজুদ ও উপকরণ ব্যবস্থাপনা",
        "মজুদ নিয়ন্ত্রণ, উপকরণ ক্রয়-সংরক্ষণ ও মজুদ স্তর।",
        ["মজুদ নিয়ন্ত্রণ", "উপকরণ ক্রয় ও সংরক্ষণ", "EOQ ও মজুদ স্তর"],
      ),
      MCH(
        "অধ্যায় ৯ • ১ম পত্র: মান নিয়ন্ত্রণ",
        "মান নিয়ন্ত্রণ থেকে সার্বিক মান ব্যবস্থাপনা (TQM) — প্রতিটি ধাপে মান নিশ্চিত করা।",
        ["মান নিয়ন্ত্রণ ও TQM", "মান পরিদর্শন", "সার্বিক মান ব্যবস্থাপনা"],
      ),
      MCH(
        "অধ্যায় ১০ • ১ম পত্র: উৎপাদন পরিকল্পনা ও নিয়ন্ত্রণ",
        "উৎপাদন পরিকল্পনা, নিয়ন্ত্রণ, সময়সূচি ও রুটিং।",
        ["উৎপাদন পরিকল্পনা", "উৎপাদন নিয়ন্ত্রণ", "সময়সূচি ও রুটিং"],
      ),
      MCH(
        "অধ্যায় ১ • ২য় পত্র: বিপণন পরিচিতি",
        "বিপণনের ধারণা, গুরুত্ব ও বিপণন মিশ্রণ ৪P।",
        ["বিপণন মিশ্রণ — ৪P", "বিপণনের ধারণা ও গুরুত্ব", "বিপণন বনাম বিক্রয়"],
      ),
      MCH(
        "অধ্যায় ২ • ২য় পত্র: বিপণন পরিবেশ",
        "বিপণন পরিবেশের সূক্ষ্ম ও সামষ্টিক উপাদান ও পরিবেশ বিশ্লেষণ।",
        [
          "বিপণন পরিবেশের উপাদান",
          "সূক্ষ্ম ও সামষ্টিক পরিবেশ",
          "পরিবেশ বিশ্লেষণ",
        ],
      ),
      MCH(
        "অধ্যায় ৩ • ২য় পত্র: ভোক্তা বাজার ও ভোক্তা আচরণ",
        "ভোক্তা কেন কেনে — সাংস্কৃতিক, সামাজিক ও মনস্তাত্ত্বিক প্রভাবক এবং ক্রয় সিদ্ধান্ত প্রক্রিয়া।",
        [
          "ভোক্তা আচরণ — সাংস্কৃতিক উপাদান",
          "ভোক্তার ক্রয় সিদ্ধান্ত প্রক্রিয়া",
          "সামাজিক ও মনস্তাত্ত্বিক প্রভাবক",
        ],
      ),
      MCH(
        "অধ্যায় ৪ • ২য় পত্র: বাজার বিভক্তিকরণ ও লক্ষ্যবাজার",
        "বাজার বিভাজন, লক্ষ্য বাজার নির্বাচন ও পণ্যের অবস্থান নির্ধারণ (STP)।",
        ["বাজার বিভাজন", "লক্ষ্য বাজার নির্বাচন", "পণ্যের অবস্থান নির্ধারণ"],
      ),
      MCH(
        "অধ্যায় ৫ • ২য় পত্র: পণ্য পরিকল্পনা ও উন্নয়ন",
        "পণ্যের জীবনচক্র, নতুন পণ্য উন্নয়ন, মোড়কীকরণ ও লেবেলিং।",
        ["পণ্যের জীবনচক্র", "নতুন পণ্য উন্নয়ন", "পণ্যের মোড়কীকরণ ও লেবেলিং"],
      ),
      MCH(
        "অধ্যায় ৬ • ২য় পত্র: পণ্যের মূল্য নির্ধারণ",
        "মূল্য নির্ধারণের পদ্ধতি ও কৌশল, ছাড় ও বাট্টা।",
        ["মূল্য নির্ধারণের পদ্ধতি", "মূল্য কৌশল", "ছাড় ও বাট্টা"],
      ),
      MCH(
        "অধ্যায় ৭ • ২য় পত্র: পণ্য বণ্টন প্রণালী",
        "বণ্টন প্রণালীর প্রকারভেদ, মধ্যস্থ ব্যবসায়ী ও লজিস্টিকস।",
        ["বণ্টন প্রণালীর প্রকারভেদ", "মধ্যস্থ ব্যবসায়ী", "লজিস্টিকস ও পরিবহন"],
      ),
      MCH(
        "অধ্যায় ৮ • ২য় পত্র: পণ্য প্রসার",
        "বিজ্ঞাপন, বিক্রয় প্রসার, ব্যক্তিক বিক্রয় ও জনসংযোগ — প্রসার মিশ্রণ।",
        [
          "বিজ্ঞাপন বনাম বিক্রয় প্রসার",
          "ব্যক্তিক বিক্রয়",
          "জনসংযোগ ও প্রচার",
        ],
      ),
      MCH(
        "অধ্যায় ৯ • ২য় পত্র: খুচরা ও পাইকারি ব্যবসায়",
        "খুচরা ও পাইকারি ব্যবসায়ের ধারণা ও ফ্র্যাঞ্চাইজিং।",
        ["খুচরা ব্যবসায়", "পাইকারি ব্যবসায়", "ফ্র্যাঞ্চাইজিং"],
      ),
      MCH(
        "অধ্যায় ১০ • ২য় পত্র: বিপণনে সাম্প্রতিক ধারা",
        "ডিজিটাল বিপণন, সবুজ বিপণন ও ই-মার্কেটিং।",
        ["ডিজিটাল বিপণন", "সবুজ বিপণন ও সামাজিক বিপণন", "ই-মার্কেটিং"],
      ),
    ],
    questions: [
      MQ(
        0,
        0,
        "উৎপাদন বলতে বোঝায় —",
        [
          "শুধু পণ্য তৈরি",
          "উপযোগ সৃষ্টি করা",
          "শুধু বিক্রি করা",
          "কাঁচামাল সংগ্রহ",
        ],
        1,
        "উৎপাদন শুধু কারখানায় জিনিস বানানো নয় — রূপ, স্থান, সময় ও স্বত্বগত উপযোগ সৃষ্টির সব প্রক্রিয়াই উৎপাদন। যেমন পরিবহন স্থানগত উপযোগ সৃষ্টি করে।",
        "তত্ত্ব: উপযোগ চার ধরনের — রূপগত, স্থানগত, সময়গত ও স্বত্বগত। উৎপাদনের উপকরণ — ভূমি, শ্রম, মূলধন ও সংগঠন।",
      ),
      MQ(
        5,
        0,
        "উৎপাদনশীলতা নির্ণয়ের সূত্র কোনটি?",
        [
          "মোট উৎপাদন ÷ মোট উপকরণ",
          "মোট উপকরণ ÷ মোট উৎপাদন",
          "মোট বিক্রয় ÷ মোট ব্যয়",
          "মোট লাভ ÷ মূলধন",
        ],
        0,
        "উৎপাদনশীলতা মানে প্রতি একক উপকরণে কতটা উৎপাদন পাওয়া গেল — তাই উৎপাদনকে (আউটপুট) উপকরণ (ইনপুট) দিয়ে ভাগ করা হয়।",
        "তত্ত্ব: উৎপাদন বাড়লেই উৎপাদনশীলতা বাড়ে না — উপকরণ তার চেয়ে বেশি হারে বাড়লে উৎপাদনশীলতা বরং কমে যায়।",
      ),
      MQ(
        8,
        0,
        "TQM (সার্বিক মান ব্যবস্থাপনা)-এর মূল ধারণা কোনটি?",
        [
          "শুধু শেষে পণ্য পরীক্ষা করা",
          "প্রতিটি ধাপে ও প্রতিটি কর্মীর অংশগ্রহণে মান নিশ্চিত করা",
          "মান বিভাগের একার দায়িত্ব",
          "ত্রুটিপূর্ণ পণ্য ছাড়ে বিক্রি করা",
        ],
        1,
        "শুধু শেষ ধাপে পরীক্ষা করা পুরনো মান নিয়ন্ত্রণ। TQM-এ মান প্রতিটি ধাপে গড়ে ওঠে এবং প্রতিষ্ঠানের সবাই এর অংশীদার — লক্ষ্য শূন্য ত্রুটি ও ক্রমাগত উন্নয়ন।",
        "তত্ত্ব: TQM-এর স্তম্ভ — গ্রাহককেন্দ্রিকতা, সবার অংশগ্রহণ, প্রক্রিয়াভিত্তিক চিন্তা ও ধারাবাহিক উন্নয়ন (Kaizen)।",
      ),
      MQ(
        10,
        0,
        "বিপণন মিশ্রণের ৪P কোনগুলো?",
        [
          "Product, Price, Place, Promotion",
          "People, Profit, Plan, Policy",
          "Product, Profit, Place, Plan",
          "Price, People, Policy, Promotion",
        ],
        0,
        "৪P-এর কাঠামোটি নির্দিষ্ট — পণ্য (Product), মূল্য (Price), স্থান/বণ্টন (Place) ও প্রসার (Promotion)। People বা Profit এই ধ্রুপদি মডেলের অংশ নয়।",
        "তত্ত্ব: সেবা বিপণনে আরও ৩P যোগ হয় — People, Process, Physical Evidence; মোট ৭P।",
      ),
      MQ(
        14,
        0,
        "পণ্যের জীবনচক্রের কোন স্তরে বিক্রয় সবচেয়ে দ্রুত বাড়ে?",
        ["প্রবর্তন স্তর", "প্রবৃদ্ধি স্তর", "পরিপক্ব স্তর", "পতন স্তর"],
        1,
        "প্রবর্তন স্তরে বিক্রয় ধীরে বাড়ে (ক্রেতা পণ্যটি চেনে না)। প্রবৃদ্ধি স্তরে বাজার গ্রহণযোগ্যতা পেয়ে বিক্রয় লাফিয়ে বাড়ে; পরিপক্ব স্তরে বৃদ্ধি থেমে স্থির হয়।",
        "তত্ত্ব: স্তরগুলোর ধারা — প্রবর্তন → প্রবৃদ্ধি → পরিপক্বতা → পতন। প্রতিটি স্তরে বিজ্ঞাপন ও মূল্য কৌশল আলাদা হয়।",
      ),
      MQ(
        13,
        0,
        "বাজার বিভাজন বলতে বোঝায় —",
        [
          "বাজার বন্ধ করে দেওয়া",
          "সমগ্র বাজারকে সমজাতীয় চাহিদার ছোট ছোট অংশে ভাগ করা",
          "দাম কমিয়ে দেওয়া",
          "একটি মাত্র পণ্য বিক্রি করা",
        ],
        1,
        "সবার চাহিদা এক নয় — বয়স, আয়, এলাকা বা আচরণ অনুযায়ী বাজারকে অংশে ভাগ করলেই প্রতিটি অংশের জন্য উপযোগী পণ্য ও কৌশল নেওয়া যায়।",
        "তত্ত্ব: বিভাজনের ভিত্তি — ভৌগোলিক, জনসংখ্যাগত, মনস্তাত্ত্বিক ও আচরণগত। এরপরের ধাপ লক্ষ্য বাজার নির্বাচন ও অবস্থান নির্ধারণ (STP)।",
      ),
      MQ(
        12,
        0,
        "ভোক্তা আচরণে প্রভাব বিস্তারকারী সাংস্কৃতিক উপাদান কোনটি?",
        ["রেফারেন্স গ্রুপ", "সংস্কৃতি ও উপসংস্কৃতি", "ব্যক্তিত্ব", "প্রেষণা"],
        1,
        "রেফারেন্স গ্রুপ সামাজিক উপাদান, ব্যক্তিত্ব ও প্রেষণা মনস্তাত্ত্বিক উপাদান। সংস্কৃতি হলো সবচেয়ে মৌলিক প্রভাবক — মানুষের মূল্যবোধ ও অভ্যাসের ভিত্তি।",
        "তত্ত্ব: ভোক্তা আচরণের প্রভাবক ৪ শ্রেণির — সাংস্কৃতিক, সামাজিক, ব্যক্তিগত ও মনস্তাত্ত্বিক।",
      ),
      MQ(
        17,
        0,
        "বিজ্ঞাপন ও বিক্রয় প্রসারের মূল পার্থক্য কোনটি?",
        [
          "বিজ্ঞাপন অর্থের বিনিময়ে মাধ্যমভিত্তিক উপস্থাপন, বিক্রয় প্রসার স্বল্পমেয়াদি প্রণোদনা",
          "দুটোই একই",
          "বিক্রয় প্রসার দীর্ঘমেয়াদি হয়",
          "বিজ্ঞাপন সবসময় বিনামূল্যে হয়",
        ],
        0,
        "বিজ্ঞাপন অর্থ দিয়ে মাধ্যমে প্রচারিত হয় এবং দীর্ঘমেয়াদি ভাবমূর্তি গড়ে; বিক্রয় প্রসার (ছাড়, কুপন, উপহার) স্বল্প সময়ে কেনার জন্য তাৎক্ষণিক প্রণোদনা দেয়।",
        "তত্ত্ব: প্রসার মিশ্রণের উপাদান — বিজ্ঞাপন, ব্যক্তিক বিক্রয়, বিক্রয় প্রসার, জনসংযোগ ও প্রত্যক্ষ বিপণন।",
      ),
      MQ(
        19,
        0,
        "ডিজিটাল বিপণনের সুবিধা কোনটি?",
        [
          "নির্দিষ্ট লক্ষ্য দর্শকের কাছে পৌঁছানো ও ফলাফল মাপা যায়",
          "কোনো খরচই লাগে না",
          "শুধু শহরে কাজ করে",
          "ইন্টারনেট ছাড়াই চলে",
        ],
        0,
        "ডিজিটাল বিপণন একদম খরচমুক্ত নয়, তবে বয়স-এলাকা-আগ্রহ অনুযায়ী নির্দিষ্ট দর্শক বেছে প্রচার চালানো যায় এবং প্রতিটি ক্লিক/বিক্রয়ের ফলাফল মাপা যায় — এটাই এর বড় শক্তি।",
        "তত্ত্ব: ডিজিটাল মাধ্যম — সোশ্যাল মিডিয়া, সার্চ ইঞ্জিন, ইমেইল ও কনটেন্ট মার্কেটিং। ঐতিহ্যবাহী মাধ্যমের তুলনায় এখানে দ্বিমুখী যোগাযোগ সম্ভব।",
      ),
      MQ(
        0,
        0,
        "পণ্য বা সেবা কর্তৃক মানুষের অভাব মেটানোর ক্ষমতাকে কী বলে?",
        ["উৎপাদন", "উপযোগ", "সংগঠন", "চাহিদা"],
        1,
        "উৎপাদন হলো প্রক্রিয়া, চাহিদা হলো ক্রয়ক্ষমতা ও ইচ্ছাসহ অভাব। কোনো পণ্যের অভাব মেটানোর ক্ষমতাটির নামই উপযোগ (Utility)।",
        "তত্ত্ব: উপযোগ চার প্রকার — রূপগত, স্থানগত, সময়গত ও স্বত্বগত। উৎপাদন মানেই উপযোগ সৃষ্টি।",
        "model:মডেল টেস্ট — আজকের শিক্ষা (উৎপাদন ১ম পত্র)",
      ),
      MQ(
        0,
        0,
        "উদ্দীপক: জনাব রায়হান যশোর কোর্ট স্টেশন এলাকার একজন ফার্নিচার কারখানার মালিক। তিনি কাঠ দিয়ে ফার্নিচার তৈরি করেন এবং অর্ডার মোতাবেক সরবরাহ করেন। মানসম্মত ফার্নিচার তৈরি করায় তার সুখ্যাতি বৃদ্ধি পায়। উদ্দীপকে জনাব রায়হান কোন ধরনের উপযোগ সৃষ্টি করেন?",
        ["সময়গত উপযোগ", "রূপগত উপযোগ", "স্থানগত উপযোগ", "স্বত্বগত উপযোগ"],
        1,
        "কাঠের রূপ বদলে ফার্নিচার বানানো হয়েছে — বস্তুর আকার বা রূপ পরিবর্তন করে উপযোগ বাড়ানোই রূপগত উপযোগ। স্থান বদলালে স্থানগত, সংরক্ষণে সময়গত হতো।",
        "তত্ত্ব: রূপগত উপযোগ — কাঁচামালের রূপান্তর (কাঠ→আসবাব, সুতা→কাপড়)। পরিবহনে স্থানগত, গুদামজাতে সময়গত উপযোগ সৃষ্টি হয়।",
        "model:মডেল টেস্ট — আজকের শিক্ষা (উৎপাদন ১ম পত্র)",
      ),
      MQ(
        0,
        0,
        "হিমাগার (Cold Storage) কোন ধরনের উপযোগ সৃষ্টি করে?",
        ["রূপগত উপযোগ", "স্থানগত উপযোগ", "সময়গত উপযোগ", "স্বত্বগত উপযোগ"],
        2,
        "হিমাগার পণ্যের রূপ বা স্থান বদলায় না — পচনশীল পণ্য সংরক্ষণ করে প্রয়োজনের সময়ে ব্যবহারের সুযোগ করে দেয়। সময়ের ব্যবধান দূর করাই সময়গত উপযোগ।",
        "তত্ত্ব: গুদামজাতকরণ ও হিমাগার = সময়গত উপযোগ; পরিবহন = স্থানগত উপযোগ; ক্রয়-বিক্রয়ে হস্তান্তর = স্বত্বগত উপযোগ।",
        "model:মডেল টেস্ট — আজকের শিক্ষা (উৎপাদন ১ম পত্র)",
      ),
      MQ(
        8,
        0,
        "BSTI-এর পূর্ণরূপ কী?",
        [
          "Bangladesh Standard and Testing Institute",
          "Bangladesh Standing and Testing Institute",
          "Bangladesh Standards and Testing Institution",
          "Bangladesh Standing and Testing Institution",
        ],
        2,
        "‘Standards’ (বহুবচন) ও ‘Institution’ — এই দুটি শব্দ ঠিক রাখতে হবে। BSTI বাংলাদেশের জাতীয় মান নির্ধারণ ও পরীক্ষণ প্রতিষ্ঠান।",
        "তত্ত্ব: BSTI পণ্যের মান নির্ধারণ, পরীক্ষা ও সনদ (CM লাইসেন্স) প্রদান করে — এটি মান নিয়ন্ত্রণের রাষ্ট্রীয় প্রতিষ্ঠান।",
        "model:মডেল টেস্ট — Courstika (উৎপাদন ১ম পত্র)",
      ),
      MQ(
        0,
        0,
        "কোনটির মাধ্যমে স্বত্বগত উপযোগ সৃষ্টি হয়?",
        ["রূপান্তর", "হস্তান্তর", "বণ্টন", "সংরক্ষণ"],
        1,
        "রূপান্তরে রূপগত, সংরক্ষণে সময়গত উপযোগ সৃষ্টি হয়। পণ্যের মালিকানা বিক্রেতা থেকে ক্রেতার কাছে হস্তান্তর হলেই স্বত্বগত উপযোগ সৃষ্টি হয়।",
        "তত্ত্ব: ক্রয়-বিক্রয়ের মাধ্যমে মালিকানা বদল = স্বত্বগত উপযোগ — এটি বিপণনের বিনিময় প্রক্রিয়ার ফল।",
        "model:মডেল টেস্ট — Courstika (উৎপাদন ১ম পত্র)",
      ),
      MQ(
        8,
        0,
        "মান (Quality) বলতে কী বোঝায়?",
        [
          "পণ্যের বাহ্যিক আবরণ",
          "পণ্যের অন্তর্নিহিত বৈশিষ্ট্য",
          "পণ্যের উৎপাদন প্রক্রিয়া",
          "পণ্যে ব্যবহৃত উপকরণ",
        ],
        1,
        "মোড়ক বা বাহ্যিক আবরণ মান নয়। মান হলো পণ্যের ভেতরগত গুণাবলির সমষ্টি — যা ভোক্তার প্রয়োজন মেটানোর ক্ষমতা নির্ধারণ করে।",
        "তত্ত্ব: মান = পণ্যের অন্তর্নিহিত বৈশিষ্ট্যসমূহের সমষ্টি, যা নির্দিষ্ট চাহিদা পূরণ করে। মান নিয়ন্ত্রণ হলো এই বৈশিষ্ট্য ধরে রাখার প্রক্রিয়া।",
        "board:রাজশাহী বোর্ড ২০২২",
      ),
      MQ(
        10,
        1,
        "বিপণনের মৌলিক ধারণা (মূল ভিত্তি) কোনটি?",
        ["উৎপাদন", "সঞ্চয়", "বিনিময়", "ভোগ"],
        2,
        "উৎপাদন ও ভোগ বিপণনের আগের ও পরের ধাপ। বিপণন টিকে থাকে বিনিময়ের ওপর — মূল্যের বিনিময়ে পণ্য বা সেবা হস্তান্তর না হলে বিপণনই সম্পন্ন হয় না।",
        "তত্ত্ব: বিপণনের মূল ধারণাসমূহ — প্রয়োজন, অভাব, চাহিদা, পণ্য, বিনিময়, লেনদেন ও বাজার। এদের মধ্যে বিনিময়ই কেন্দ্রীয় ধারণা।",
        "model:মডেল টেস্ট — Courstika (বিপণন ২য় পত্র)",
      ),
      MQ(
        15,
        0,
        "উদ্দীপকটি পড়ো: একটি কোম্পানির এককপ্রতি পরিবর্তনশীল ব্যয় ২০ টাকা। মোট স্থায়ী ব্যয় ৬,০০,০০০ টাকা এবং মোট বিক্রয়ের পরিমাণ ১,০০,০০০ একক। প্রতিষ্ঠানটির এককপ্রতি উৎপাদন ব্যয় কত টাকা?",
        ["২৪ টাকা", "২৫ টাকা", "২৬ টাকা", "২৭ টাকা"],
        2,
        "এককপ্রতি স্থায়ী ব্যয় = ৬,০০,০০০ ÷ ১,০০,০০০ = ৬ টাকা। এককপ্রতি মোট উৎপাদন ব্যয় = পরিবর্তনশীল ব্যয় ২০ + স্থায়ী ব্যয় ৬ = ২৬ টাকা। শুধু পরিবর্তনশীল ব্যয় ধরে মূল্য নির্ধারণ করলে লোকসান হবে।",
        "তত্ত্ব: ব্যয়-যোগ (Cost-plus) মূল্য নির্ধারণে এককপ্রতি মোট ব্যয় = এককপ্রতি পরিবর্তনশীল ব্যয় + (মোট স্থায়ী ব্যয় ÷ মোট একক সংখ্যা)।",
        "model:মডেল টেস্ট — Courstika (বিপণন ২য় পত্র)",
      ),
      MQ(
        8,
        0,
        "কাস্টমাইজেশন বলতে বোঝায় — i. ক্রেতার চাহিদা অনুযায়ী পণ্য তৈরি ii. ক্রেতার চাহিদা অনুযায়ী মানের পরিবর্তন আনা iii. উৎপাদকের ইচ্ছা অনুযায়ী পণ্য তৈরি। নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        0,
        "iii উল্টো কথা — কাস্টমাইজেশন উৎপাদকের ইচ্ছায় নয়, ক্রেতার চাহিদা অনুযায়ী হয়। ক্রেতার পছন্দমতো পণ্য তৈরি ও মানের পরিবর্তন — i ও ii-ই সঠিক।",
        "তত্ত্ব: কাস্টমাইজেশন (Customization) হলো গণ-উৎপাদনের মধ্যেও প্রতিটি ক্রেতার ব্যক্তিগত চাহিদা অনুযায়ী পণ্য বা মান সামঞ্জস্য করা — যেমন মাপ অনুযায়ী তৈরি পোশাক বা আসবাব।",
        "board:রাজশাহী বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        5,
        0,
        "অমি কসমেটিকস লি. ২০২২ সালের প্রথম প্রান্তিকে ১০,০০০ একক পণ্য উৎপাদন করে, বিক্রয়মূল্য ৩০,০০,০০০ টাকা; শ্রমের মূল্য ৪,০০,০০০ টাকা। শ্রমের উৎপাদনশীলতা কত?",
        ["৭.৫", "৮.৫", "৯.৫", "১০.৫"],
        0,
        "একক সংখ্যা দিয়ে ভাগ করলে ভুল হবে — শ্রমের উৎপাদনশীলতায় উৎপাদনের মূল্যকে শ্রমের মূল্য দিয়ে ভাগ করা হয়: ৩০,০০,০০০ ÷ ৪,০০,০০০ = ৭.৫।",
        "তত্ত্ব: শ্রমের উৎপাদনশীলতা = উৎপাদনের মোট মূল্য ÷ শ্রমের মোট মূল্য। প্রতি টাকা শ্রম ব্যয়ে কত টাকার উৎপাদন পাওয়া গেল, তাই এই অনুপাত নির্দেশ করে।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        2,
        "বাহ্যিক ব্যর্থতার ব্যয় হলো — i. প্রশিক্ষণ ব্যয় ii. পণ্যের ওয়ারেন্টি iii. মামলা পরিচালনা। নিচের কোনটি সঠিক?",
        ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"],
        2,
        "প্রশিক্ষণ ব্যয় পণ্য তৈরির আগেই হয় — এটি প্রতিরোধমূলক ব্যয়, ব্যর্থতার ব্যয় নয়। ওয়ারেন্টি দাবি ও মামলার খরচ পণ্য ক্রেতার হাতে পৌঁছানোর পর ঘটে, তাই এগুলোই বাহ্যিক ব্যর্থতার ব্যয়।",
        "তত্ত্ব: মানের ব্যয়ের শ্রেণিবিভাগ — প্রতিরোধ ব্যয় (প্রশিক্ষণ), মূল্যায়ন ব্যয় (পরিদর্শন), অভ্যন্তরীণ ব্যর্থতার ব্যয় (পুনঃকাজ) ও বাহ্যিক ব্যর্থতার ব্যয় (ওয়ারেন্টি, মামলা, সুনামহানি)।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        1,
        "ভ্যালু কী?",
        [
          "পণ্য থেকে প্রাপ্ত সুবিধা",
          "পণ্য থেকে প্রাপ্ত সুবিধা ও প্রদানের অনুপাত",
          "কিছুর বিনিময়ে কিছু গ্রহণ",
          "বিভিন্ন পক্ষের মধ্যে সম্পর্ক স্থাপন",
        ],
        1,
        "শুধু সুবিধাই ভ্যালু নয় — ক্রেতা সেই সুবিধার জন্য কতটা ত্যাগ (মূল্য) দিচ্ছেন, তার সাথে তুলনা করেই ভ্যালু বিচার করেন। বিনিময়ে কিছু গ্রহণ করা হলো লেনদেনের ধারণা।",
        "তত্ত্ব: ভ্যালু (Value) = প্রাপ্ত সুবিধা ÷ প্রদত্ত মূল্য/ত্যাগ। একই মূল্যে বেশি সুবিধা বা কম মূল্যে একই সুবিধা পেলে ক্রেতার কাছে ভ্যালু বাড়ে।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        1,
        "কখন বিক্রয় যুগ বিদ্যমান ছিল?",
        [
          "১৫০০ থেকে ১৯৩০",
          "শিল্প বিপ্লব থেকে ১৯৩০",
          "১৯২০ সাল থেকে ১৯৫০",
          "১৯৫০ সাল থেকে বর্তমান",
        ],
        2,
        "শিল্প বিপ্লব থেকে ১৯৩০ পর্যন্ত ছিল উৎপাদন যুগ, ১৯৫০-এর পর থেকে বিপণন যুগ। মাঝের ১৯২০–১৯৫০ সময়কালে উৎপাদিত পণ্য বিক্রির কৌশলেই জোর দেওয়া হতো — এটিই বিক্রয় যুগ।",
        "তত্ত্ব: বিপণনের ক্রমবিকাশ — উৎপাদন যুগ → বিক্রয় যুগ (১৯২০–১৯৫০) → বিপণন যুগ → সামাজিক বিপণন যুগ। বিক্রয় যুগে আক্রমণাত্মক প্রচার ও বিক্রয় কৌশলই ছিল মূল ভরসা।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        1,
        "আধুনিক বিপণনের জনক কে?",
        ["ফিলিপ কোটলার", "গ্যারি আর্মস্ট্রং", "বি. গ্যাশ", "হেনরি ফেয়ল"],
        0,
        "হেনরি ফেয়ল ব্যবস্থাপনার জনকদের একজন, বিপণনের নন। বিপণন ব্যবস্থাপনার আধুনিক ধারণা ও গ্রন্থ দিয়ে ফিলিপ কোটলারকেই আধুনিক বিপণনের জনক বলা হয়।",
        "তত্ত্ব: ফিলিপ কোটলারের Marketing Management গ্রন্থটি বিপণন শিক্ষার ভিত্তি — STP, বিপণন মিশ্রণ ও ভোক্তা আচরণের আধুনিক কাঠামো তাঁর কাজের মাধ্যমেই প্রতিষ্ঠিত হয়।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        17,
        0,
        "‘যিলি ফ্যাশন’ বিক্রয় বৃদ্ধির জন্য ঈদ-উল-ফিতর সামনে রেখে মাসব্যাপী কুপন প্রদানের ব্যবস্থা করেছে; অফারটি পত্রিকা ও স্যাটেলাইট চ্যানেলে প্রচার করা হচ্ছে। এটি বিপণনের কোন কাজ?",
        ["বিজ্ঞাপন", "বিক্রয় প্রসার", "ব্যক্তিক বিক্রয়", "প্রচার"],
        1,
        "অফারটি মাধ্যমে প্রচার করা হলেও কাজটির মূল উপকরণ কুপন — স্বল্পমেয়াদি প্রণোদনা দিয়ে দ্রুত বিক্রয় বাড়ানোই বিক্রয় প্রসার। শুধু পণ্যের তথ্য অর্থের বিনিময়ে প্রচার করলে তা বিজ্ঞাপন হতো।",
        "তত্ত্ব: বিক্রয় প্রসারের হাতিয়ার — কুপন, ছাড়, নমুনা, উপহার, মেলা ও প্রতিযোগিতা। এগুলো স্বল্প সময়ের জন্য ক্রেতাকে এখনই কেনার প্রণোদনা দেয়।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        10,
        0,
        "বিপণন মিশ্রণের উপাদান কয়টি?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        2,
        "বিপণন মিশ্রণের ধ্রুপদি কাঠামোতে উপাদান চারটি — পণ্য, মূল্য, স্থান ও প্রসার। সেবা বিপণনে অতিরিক্ত উপাদান যোগ হলেও মূল 4P-ই এই প্রশ্নের ভিত্তি।",
        "তত্ত্ব: বিপণন মিশ্রণ (4P) — Product (পণ্য), Price (মূল্য), Place (স্থান/বণ্টন) ও Promotion (প্রসার)। লক্ষ্য বাজারের চাহিদা মেটাতে এই চারটির সমন্বিত পরিকল্পনাই বিপণন কৌশল।",
        "model:মডেল টেস্ট — মডেল টেস্ট পেপার ২০২৪, বরিশালের কলেজ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        8,
        0,
        "মান (Quality) কী?",
        [
          "পণ্যের বাহ্যিক আবরণ",
          "পণ্যের অন্তর্নিহিত বৈশিষ্ট্য",
          "পণ্যের উৎপাদন প্রক্রিয়া",
          "পণ্যের ব্যবহৃত উপকরণ",
        ],
        1,
        "মোড়ক বা বাহ্যিক আবরণ মান নয় — তা প্যাকেজিং। পণ্য ভোক্তার প্রত্যাশা কতটা পূরণ করতে পারে, তা নির্ভর করে তার অন্তর্নিহিত বৈশিষ্ট্য ও গুণাগুণের ওপর — এটাই মান।",
        "তত্ত্ব: মান = পণ্যের অন্তর্নিহিত বৈশিষ্ট্যসমূহের সমষ্টি যা ভোক্তার চাহিদা ও প্রত্যাশা পূরণে সক্ষম। মান নিয়ন্ত্রণের লক্ষ্য এই বৈশিষ্ট্যের ধারাবাহিকতা বজায় রাখা।",
        "board:রাজশাহী বোর্ড ২০২২ — হুবহু",
      ),
      MQ(
        4,
        0,
        "‘অর্পণ লিমিটেড’ একটি উৎপাদনমুখী প্রতিষ্ঠান। প্রতিষ্ঠানটি মানসম্মত পণ্য উৎপাদনের লক্ষ্যে পরিকল্পনা প্রণয়ন করে সে অনুযায়ী উপকরণাদি ও কার্যাবলির সমন্বয় এবং এগুলোর সদ্ব্যবহার নিশ্চিত করে। অর্পণ লি.-এর উৎপাদন সংক্রান্ত কার্যের সমষ্টিকে কী বলা হয়?",
        ["উৎপাদন", "উৎপাদন ব্যবস্থাপনা", "মান নিয়ন্ত্রণ", "বিপণন"],
        1,
        "শুধু পণ্য তৈরি করাই উৎপাদন। কিন্তু পরিকল্পনা, উপকরণের সমন্বয় ও সদ্ব্যবহার নিশ্চিত করে দক্ষতার সাথে উৎপাদন করানো হলো উৎপাদন ব্যবস্থাপনা — উদ্দীপকে বর্ণিত পুরো প্রক্রিয়াটাই এটি।",
        "তত্ত্ব: উৎপাদন ব্যবস্থাপনা = পরিকল্পনা, সংগঠন, সমন্বয় ও নিয়ন্ত্রণের মাধ্যমে উপকরণকে (মানুষ, যন্ত্র, কাঁচামাল) দক্ষতার সাথে পণ্যে রূপান্তরের প্রক্রিয়া।",
        "board:রাজশাহী বোর্ড ২০২২ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        1,
        "নিচের কোনটি মূলধনের বৈশিষ্ট্য?",
        [
          "মূলধন প্রকৃতির দান",
          "মূলধন মানবসৃষ্ট সম্পদ",
          "মূলধনের যোগান অসীম",
          "মূলধন কখনো ধ্বংস হয় না",
        ],
        1,
        "ভূমি প্রকৃতির দান, মূলধন নয়। মূলধন মানুষের শ্রমে তৈরি (যন্ত্রপাতি, কারখানা ভবন), এর যোগান সীমিত এবং ব্যবহারে এটি ক্ষয়ও হয় — তাই ‘মানবসৃষ্ট সম্পদ’ বৈশিষ্ট্যটিই সঠিক।",
        "তত্ত্ব: মূলধনের বৈশিষ্ট্য — মানবসৃষ্ট, গতিশীল, ক্ষয়প্রবণ, যোগান স্থিতিস্থাপক, উৎপাদনের উৎপাদিত উপকরণ। ভূমি থেকে মূলধনের মূল পার্থক্য এখানেই।",
        "board:ঢাকা বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "উৎপাদনে কোন উপকরণটির যোগান মূল্য নেই?",
        ["সংগঠন", "মূলধন", "শ্রম", "ভূমি"],
        3,
        "শ্রমের মজুরি, মূলধনের সুদ, সংগঠনের মুনাফা — সবার যোগান মূল্য আছে। ভূমি প্রকৃতির দান, মানুষ তা তৈরি করেনি — তাই ভূমির কোনো যোগান মূল্য (উৎপাদন খরচ) নেই, এর পুরো আয়ই খাজনা।",
        "তত্ত্ব: যোগান মূল্য = উপকরণটি উৎপাদন/সরবরাহ করতে যে ব্যয় হয়। ভূমির যোগান প্রকৃতিনির্ভর ও স্থির বলে এর স্থানান্তর আয় শূন্য — পুরোটাই অর্থনৈতিক খাজনা।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        5,
        0,
        "অমি কসমেটিকস লি. ২০২২ সালের প্রথম প্রান্তিকে মোট ১০,০০০ একক পণ্য উৎপাদন করে, যার বিক্রয়মূল্য ছিল ৩০,০০,০০০ টাকা। উক্ত পণ্য উৎপাদনে মোট শ্রম ব্যয় ছিল ৪,০০,০০০ টাকা। কোম্পানিটির ওই প্রান্তিকে শ্রমের উৎপাদনশীলতা কত?",
        ["৭.৫", "৯", "১০.৫", "১২"],
        0,
        "শ্রমের উৎপাদনশীলতা = উৎপাদনের মূল্য ÷ শ্রম ব্যয় = ৩০,০০,০০০ ÷ ৪,০০,০০০ = ৭.৫। একক সংখ্যা দিয়ে ভাগ করলে ভুল হবে — মূল্যভিত্তিক উৎপাদনশীলতায় বিক্রয়মূল্যই ধরতে হয়।",
        "তত্ত্ব: উৎপাদনশীলতা = আউটপুট ÷ ইনপুট। শ্রম উৎপাদনশীলতা মাপা যায় একক হিসাবে (মোট একক ÷ শ্রম ঘণ্টা) বা মূল্য হিসাবে (উৎপাদনের মূল্য ÷ শ্রম ব্যয়)।",
        "board:চট্টগ্রাম বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        1,
        "নিচের কোন বৈশিষ্ট্যটি সংগঠনের বৈশিষ্ট্যের সাথে সামঞ্জস্যহীন?",
        [
          "উপকরণ সংগ্রহকরণ",
          "উৎপাদন পরিকল্পনা প্রণয়ন",
          "দায়-দায়িত্ব বণ্টন",
          "পারস্পরিক সম্পর্ক নির্ধারণ",
        ],
        1,
        "উপকরণ সংগ্রহ, দায়িত্ব বণ্টন ও সম্পর্ক নির্ধারণ — সবই সংগঠনের (উদ্যোক্তার) কাজ। কিন্তু উৎপাদন পরিকল্পনা প্রণয়ন হলো পরিকল্পনা/ব্যবস্থাপনার কাজ — এটি সংগঠনের বৈশিষ্ট্য নয়।",
        "তত্ত্ব: সংগঠন (উদ্যোক্তা) ভূমি, শ্রম ও মূলধনকে একত্রিত করে, ঝুঁকি বহন করে ও সিদ্ধান্ত নেয়। পরিকল্পনা প্রণয়ন ব্যবস্থাপনার পৃথক কার্যাবলির অন্তর্গত।",
        "board:ময়মনসিংহ বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        2,
        0,
        "শ্রম বিভাগ বলতে বোঝায়—",
        [
          "শ্রমিকদের কয়েকটি দলে ভাগ করা",
          "উৎপাদন প্রক্রিয়াকে ধাপে ধাপে ভাগ করে প্রতিটি ধাপে আলাদা শ্রমিক নিয়োগ করা",
          "অদক্ষ শ্রমিকদের ছাঁটাই করা",
          "কাজের সময়কে পালায় ভাগ করা",
        ],
        1,
        "শুধু শ্রমিকদের দলে ভাগ করলেই শ্রম বিভাগ হয় না। পুরো উৎপাদন কাজকে ছোট ছোট ধাপে ভাগ করে প্রতিটি শ্রমিককে একটি নির্দিষ্ট ধাপে বিশেষজ্ঞ করে তোলাই শ্রম বিভাগ — এতে দক্ষতা ও উৎপাদন বাড়ে।",
        "তত্ত্ব: শ্রম বিভাগের ফলে বিশেষায়ন ঘটে — সময় সাশ্রয়, দক্ষতা বৃদ্ধি, যন্ত্র ব্যবহারের সুবিধা ও উৎপাদন ব্যয় হ্রাস পায়। অ্যাডাম স্মিথ পিন কারখানার উদাহরণে এটি ব্যাখ্যা করেন।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        11,
        0,
        "নিচের কোনটি বিপণনের সামষ্টিক (বৃহৎ) পরিবেশের উপাদান?",
        ["সরবরাহকারী", "প্রতিযোগী", "অর্থনৈতিক অবস্থা", "মধ্যস্থ ব্যবসায়ী"],
        2,
        "সরবরাহকারী, প্রতিযোগী ও মধ্যস্থ ব্যবসায়ী প্রতিষ্ঠানের কাছাকাছি পক্ষ — এগুলো সূক্ষ্ম (micro) পরিবেশের উপাদান। দেশের অর্থনৈতিক অবস্থা, জনসংখ্যা, প্রযুক্তি ইত্যাদি বৃহৎ শক্তি সামষ্টিক (macro) পরিবেশ গঠন করে, যা প্রতিষ্ঠান নিয়ন্ত্রণ করতে পারে না।",
        "তত্ত্ব: বিপণন পরিবেশ — সূক্ষ্ম পরিবেশ (কোম্পানি, সরবরাহকারী, মধ্যস্থকারী, প্রতিযোগী, ক্রেতা) ও সামষ্টিক পরিবেশ (জনসংখ্যাগত, অর্থনৈতিক, প্রাকৃতিক, প্রযুক্তিগত, রাজনৈতিক, সাংস্কৃতিক)।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        16,
        1,
        "বণ্টন প্রণালীতে মধ্যস্থ ব্যবসায়ী হিসেবে কাজ করে—",
        ["উৎপাদক নিজে", "পাইকার ও খুচরা ব্যবসায়ী", "চূড়ান্ত ভোক্তা", "সরকার"],
        1,
        "উৎপাদক ও ভোক্তা হলো প্রণালীর দুই প্রান্ত। মাঝখানে থেকে পণ্যের মালিকানা ও প্রবাহ এগিয়ে নেয় পাইকার ও খুচরা ব্যবসায়ী — তারাই মধ্যস্থ ব্যবসায়ী।",
        "তত্ত্ব: মধ্যস্থ ব্যবসায়ী পণ্যের মালিকানা গ্রহণ করে (পাইকার, খুচরা) বা মালিকানা ছাড়াই সেবা দেয় (এজেন্ট, দালাল)। এদের কারণে স্থানগত, সময়গত ও মালিকানাগত উপযোগ সৃষ্টি হয়।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        18,
        0,
        "খুচরা ব্যবসায়ী পণ্য বিক্রয় করেন—",
        [
          "পাইকারের কাছে",
          "উৎপাদকের কাছে",
          "চূড়ান্ত ভোক্তার কাছে",
          "রপ্তানিকারকের কাছে",
        ],
        2,
        "পাইকার বিক্রি করেন খুচরা ব্যবসায়ীর কাছে। খুচরা ব্যবসায়ী ছোট ছোট লটে পণ্য কিনে সরাসরি চূড়ান্ত ভোক্তার কাছে বিক্রি করেন — তিনিই বণ্টন প্রণালীর শেষ ধাপ।",
        "তত্ত্ব: বণ্টন ধারা: উৎপাদক → পাইকার → খুচরা ব্যবসায়ী → ভোক্তা। খুচরা ব্যবসায়ের বৈশিষ্ট্য — কম পরিমাণে বিক্রয়, ভোক্তার সাথে সরাসরি যোগাযোগ, নগদ ও বাকি উভয় বিক্রয়।",
        "model:মডেল টেস্ট — SATT Academy অনলাইন প্রশ্নব্যাংক — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        3,
        0,
        "ক্ষুদ্র ও মাঝারি এন্টারপ্রাইজের সুবিধা কোনটি?",
        [
          "সহজ পরিচালনা",
          "দক্ষ ব্যবস্থাপনা",
          "প্রশিক্ষণের সুবিধা",
          "সরকারি সহায়তা",
        ],
        0,
        "তুমি যদি দক্ষ ব্যবস্থাপনা বা প্রশিক্ষণের সুবিধা বাছো, ভুল করবে — বড় প্রতিষ্ঠানেই সাধারণত দক্ষ ব্যবস্থাপনা ও প্রশিক্ষণের সুবিধা বেশি থাকে; আর সরকারি সহায়তা পাওয়া গেলেও তা ক্ষুদ্র ও মাঝারি এন্টারপ্রাইজের প্রধান সুবিধা নয়, এর প্রধান সুবিধা হলো ছোট আকারের কারণে সহজে পরিচালনা করা যায়।",
        "তত্ত্ব: ক্ষুদ্র ও মাঝারি এন্টারপ্রাইজ ছোট আকারের হওয়ায় সিদ্ধান্ত গ্রহণ ও তদারকি সহজ হয়, তাই এর প্রধান সুবিধা সহজ পরিচালনা।",
        "board:ঢাকা বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        3,
        1,
        "বৃহৎ মাত্রায় উৎপাদনের ফলে প্রতিষ্ঠানের নিজের ভেতরে শ্রমবিভাগ, যন্ত্রের সদ্ব্যবহার প্রভৃতি কারণে যে ব্যয় সাশ্রয় হয়, তাকে কী বলে?",
        [
          "অভ্যন্তরীণ মিতব্যয়িতা",
          "বাহ্যিক মিতব্যয়িতা",
          "অমিতব্যয়িতা",
          "কাম্য মাত্রা",
        ],
        0,
        "তুমি যদি বাহ্যিক মিতব্যয়িতা বাছো, ভুল করবে — বাহ্যিক মিতব্যয়িতা শিল্পের সামগ্রিক বিকাশের ফলে সব প্রতিষ্ঠানের হয়, প্রতিষ্ঠানের নিজের ভেতরের কারণে নয়; অমিতব্যয়িতায় ব্যয় বাড়ে, কমে না; আর কাম্য মাত্রা হলো সর্বনিম্ন গড় ব্যয়ের স্তর, সাশ্রয়ের ধরন নয়।",
        "তত্ত্ব: প্রতিষ্ঠানের অভ্যন্তরীণ কারণে (শ্রমবিভাগ, যন্ত্রের সদ্ব্যবহার, ব্যবস্থাপনার দক্ষতা) উৎপাদন বাড়লে একক প্রতি ব্যয় কমাকে অভ্যন্তরীণ মিতব্যয়িতা বলে।",
        "model:StudyClub — মিতব্যয়ী উৎপাদন মাত্রা প্রশ্নব্যাংক, পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        6,
        0,
        "ব্যবসায় অবস্থান বলতে কী বোঝায়?",
        [
          "ব্যবসায়ের আয়তন নির্ধারণ",
          "ব্যবসায় কর্তৃক বাজার দখল",
          "ব্যবসায় পরিচালনায় স্থান নির্ধারণ",
          "ব্যবসায়ের সম্প্রসারণ",
        ],
        2,
        "তুমি যদি আয়তন নির্ধারণ বা বাজার দখল বাছো, ভুল করবে — এগুলো অবস্থানের ফল বা অন্য সিদ্ধান্ত হতে পারে, কিন্তু অবস্থান বলতে বোঝায় ব্যবসায় বা কারখানা পরিচালনার জন্য উপযুক্ত স্থানটি বেছে নেওয়া; সম্প্রসারণও অবস্থান নয়, তা ব্যবসায় বাড়ানোর সিদ্ধান্ত।",
        "তত্ত্ব: ব্যবসায় অবস্থান হলো কাঁচামাল, শ্রম, বাজার ও পরিবহন সুবিধা বিবেচনায় ব্যবসায় পরিচালনার জন্য উপযুক্ত স্থান নির্ধারণ করা।",
        "board:কুমিল্লা বোর্ড ২০১৭ — হুবহু",
      ),
      MQ(
        7,
        0,
        "মজুদ মাল নিয়ন্ত্রণ অর্থ কী?",
        [
          "মালামালের দাম নির্ধারণ করা",
          "অতিরিক্ত মালামাল সংরক্ষণ করা",
          "মালামাল দ্রুত বিক্রয় করা",
          "পর্যাপ্ত মালামাল সংরক্ষণ করা",
        ],
        3,
        "তুমি যদি অতিরিক্ত মালামাল সংরক্ষণ করা বাছো, ভুল করবে — অতিরিক্ত মজুদে বহন ব্যয় বাড়ে ও মূলধন আটকে যায়; দাম নির্ধারণ বা দ্রুত বিক্রয় মজুদ নিয়ন্ত্রণের কাজ নয়, মজুদ নিয়ন্ত্রণ মানে উৎপাদন যাতে না থামে সেজন্য প্রয়োজনমতো পর্যাপ্ত মালামাল সংরক্ষণ করা।",
        "তত্ত্ব: মজুদ নিয়ন্ত্রণ হলো উৎপাদন নিরবচ্ছিন্ন রাখতে প্রয়োজনীয় কাঁচামাল ও দ্রব্যাদি পর্যাপ্ত পরিমাণে মজুদ রাখার ব্যবস্থা।",
        "board:যশোর বোর্ড ২০২৩ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        7,
        2,
        "একটি প্রতিষ্ঠানের বার্ষিক ব্যবহার ৬,০০০ একক, প্রতি এককের মূল্য ২০ টাকা, প্রতি ফরমায়েশের ব্যয় ৬০ টাকা এবং বার্ষিক বহন ব্যয় একক মূল্যের ১০% হলে মিতব্যয়ী ফরমায়েশ পরিমাণ (EOQ) কত একক?",
        ["৬০০ একক", "৭৫০ একক", "১,২০০ একক", "১,২৫০ একক"],
        0,
        "তুমি যদি ১,২০০ বা ১,২৫০ বাছো, ভুল করবে — তুমি হয়তো বহন ব্যয় হিসাব না করে বা সূত্রে ২ গুণ করতে ভুলে হিসাব করেছ; সঠিক হিসাবে বহন ব্যয় প্রতি এককে ২ টাকা (২০ টাকার ১০%) ধরে EOQ = √(২×৬,০০০×৬০÷২) = √৩,৬০,০০০ = ৬০০ একক হয়।",
        "তত্ত্ব: EOQ = √(২DS÷H), যেখানে D = বার্ষিক চাহিদা, S = প্রতি ফরমায়েশের ব্যয়, H = প্রতি এককের বার্ষিক বহন ব্যয়; এ পরিমাণে ফরমায়েশ দিলে মোট মজুদ ব্যয় সর্বনিম্ন হয়।",
        "model:Examveda — EOQ উদাহরণ, পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        9,
        0,
        "কোনটি উৎপাদন ব্যবস্থাপনার কাজ?",
        [
          "বাজার ডিজাইন",
          "উৎপাদন পরিকল্পনা",
          "বাজার গবেষণা",
          "বিক্রয় পরিকল্পনা",
        ],
        1,
        "তুমি যদি বাজার গবেষণা বা বিক্রয় পরিকল্পনা বাছো, ভুল করবে — এগুলো বিপণন ব্যবস্থাপনার কাজ, উৎপাদন ব্যবস্থাপনার নয়; বাজার ডিজাইনও উৎপাদনের কাজ নয়, উৎপাদন ব্যবস্থাপনার মূল কাজ হলো কী, কখন ও কীভাবে উৎপাদন হবে তা ঠিক করা, অর্থাৎ উৎপাদন পরিকল্পনা।",
        "তত্ত্ব: উৎপাদন পরিকল্পনা হলো উৎপাদন ব্যবস্থাপনার কাজ, যেখানে কী উৎপাদন করা হবে, কখন, কোথায় ও কীভাবে করা হবে তা আগেই নির্ধারণ করা হয়।",
        "board:সকল বোর্ড ২০১৮ — হুবহু",
      ),
      MQ(
        9,
        1,
        "উৎপাদন প্রক্রিয়া সঠিকভাবে চলছে কি না তা পর্যবেক্ষণ করা এবং বিচ্যুতি হলে সংশোধনমূলক ব্যবস্থা গ্রহণকে কী বলে?",
        [
          "উৎপাদন পরিকল্পনা",
          "মান নিয়ন্ত্রণ",
          "উৎপাদন নিয়ন্ত্রণ",
          "মজুদ নিয়ন্ত্রণ",
        ],
        2,
        "তুমি যদি উৎপাদন পরিকল্পনা বাছো, ভুল করবে — পরিকল্পনা কাজ শুরুর আগের সিদ্ধান্ত, চলমান কাজ পর্যবেক্ষণ ও সংশোধন নয়; মান নিয়ন্ত্রণ শুধু মান যাচাই করে, মজুদ নিয়ন্ত্রণ শুধু মজুদ দেখে, আর পুরো উৎপাদন প্রক্রিয়া পর্যবেক্ষণ করে বিচ্যুতি সংশোধন করাই উৎপাদন নিয়ন্ত্রণ।",
        "তত্ত্ব: উৎপাদন নিয়ন্ত্রণ হলো পরিকল্পনা অনুযায়ী উৎপাদন চলছে কি না তা পর্যবেক্ষণ করা এবং বিচ্যুতি দেখা দিলে সংশোধনমূলক ব্যবস্থা নেওয়া।",
        "board:ঢাকা বোর্ড ২০২৫ — হুবহু",
      ),
      MQ(
        12,
        1,
        "ভোক্তার ক্রয় সিদ্ধান্ত প্রক্রিয়ার প্রথম ধাপ কোনটি?",
        [
          "তথ্য অনুসন্ধান",
          "বিকল্প মূল্যায়ন",
          "প্রয়োজন চিহ্নিতকরণ",
          "ক্রয়োত্তর আচরণ",
        ],
        2,
        "তুমি যদি তথ্য অনুসন্ধান বা বিকল্প মূল্যায়ন বাছো, ভুল করবে — প্রয়োজন অনুভব না হলে ভোক্তা তথ্য খুঁজবেই না বা বিকল্প তুলনাও করবে না; ক্রয়োত্তর আচরণ তো প্রক্রিয়ার শেষ ধাপ, প্রথম ধাপ হলো নিজের প্রয়োজন বা সমস্যাটি চিহ্নিত করা।",
        "তত্ত্ব: ক্রয় সিদ্ধান্ত প্রক্রিয়ার ৫টি ধাপ হলো প্রয়োজন চিহ্নিতকরণ, তথ্য অনুসন্ধান, বিকল্প মূল্যায়ন, ক্রয় সিদ্ধান্ত ও ক্রয়োত্তর আচরণ; প্রথম ধাপ প্রয়োজন চিহ্নিতকরণ।",
        "model:বাংলা নিউজ এক্সপ্রেস — ক্রেতার ক্রয় সিদ্ধান্ত প্রক্রিয়ার ধাপসমূহ, পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        15,
        1,
        "নতুন পণ্য বাজারে ছাড়ার সময় প্রথমে উচ্চ মূল্য নির্ধারণ করে পরে ধীরে ধীরে মূল্য কমানোকে কোন মূল্য কৌশল বলে?",
        [
          "অনুপ্রবেশমূলক মূল্য কৌশল",
          "স্কিমিং মূল্য কৌশল",
          "ব্যয়ভিত্তিক মূল্য কৌশল",
          "প্রতিযোগিতাভিত্তিক মূল্য কৌশল",
        ],
        1,
        "তুমি যদি অনুপ্রবেশমূলক মূল্য কৌশল বাছো, ভুল করবে — অনুপ্রবেশমূলক কৌশলে বাজার দখলের জন্য প্রথমে কম মূল্য ধরা হয়, বেশি নয়; ব্যয়ভিত্তিক ও প্রতিযোগিতাভিত্তিক কৌশল মূল্য নির্ধারণের ভিত্তি মাত্র, আর শুরুতে উচ্চ মূল্য ধরে পরে কমানোই স্কিমিং কৌশল।",
        "তত্ত্ব: স্কিমিং মূল্য কৌশলে নতুন পণ্যের জন্য প্রথমে উচ্চ মূল্য নির্ধারণ করে বেশি দিতে ইচ্ছুক ক্রেতাদের কাছ থেকে মুনাফা নেওয়া হয়, পরে মূল্য কমিয়ে বৃহত্তর বাজারে প্রবেশ করা হয়।",
        "model:SATT Academy — পণ্যের মূল্য নির্ধারণ পদ্ধতি প্রশ্নব্যাংক, পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        1,
        0,
        "ভূমির ক্ষেত্রে নিচের কোন বিধিটি প্রযোজ্য?",
        [
          "প্রান্তিক উৎপাদন বিধি",
          "ক্রমহ্রাসমান প্রান্তিক উৎপাদন বিধি",
          "ক্রমবর্ধমান প্রান্তিক উৎপাদন বিধি",
          "চাহিদা-যোগানের সমতা বিধি",
        ],
        1,
        "ভূমি একটি স্থির উপকরণ — এর পরিমাণ বাড়ানো যায় না। নির্দিষ্ট ভূমিতে শ্রম ও মূলধন বাড়াতে থাকলে এক পর্যায়ে প্রতি অতিরিক্ত একক উপকরণ থেকে প্রাপ্ত উৎপাদন কমতে থাকে — এটিই ক্রমহ্রাসমান প্রান্তিক উৎপাদন বিধি, যা ভূমির ক্ষেত্রে সবচেয়ে স্পষ্টভাবে প্রযোজ্য।",
        "তত্ত্ব: একটি উপকরণ স্থির রেখে অন্য উপকরণ বাড়ালে প্রান্তিক উৎপাদন প্রথমে বাড়লেও পরে ক্রমশ কমে — এই বিধি স্বল্পকালে সব স্থির উপকরণের ক্ষেত্রেই প্রযোজ্য।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        3,
        0,
        "উৎপাদনের কাম্যমাত্রা বলতে কী বোঝায়?",
        [
          "সর্বোচ্চ গড় ব্যয়ে সর্বোচ্চ উৎপাদন",
          "সর্বনিম্ন গড় ব্যয়ে সর্বোচ্চ উৎপাদন",
          "সর্বোচ্চ কাঁচামালে সর্বোচ্চ উৎপাদন",
          "সর্বনিম্ন কাঁচামালে সর্বোচ্চ উৎপাদন",
        ],
        1,
        "কাম্যমাত্রা মানে শুধু বেশি উৎপাদন নয় — যে মাত্রায় গড় ব্যয় সবচেয়ে কম থাকে, সেই মাত্রায় উৎপাদন করাই কাম্য। গড় ব্যয় সর্বনিম্ন রেখে সর্বোচ্চ উৎপাদন করলে প্রতিষ্ঠানের মুনাফা সর্বাধিক হয়।",
        "তত্ত্ব: কাম্য উৎপাদন মাত্রায় গড় ব্যয় (AC) সর্বনিম্ন হয়। এর কম উৎপাদনে ক্ষমতার অপচয়, বেশি উৎপাদনে ক্রমহ্রাসমান বিধির কারণে ব্যয় বেড়ে যায়।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        1,
        0,
        "উৎপাদনের কোন উপাদানটি অক্ষয়?",
        ["ভূমি", "শ্রম", "মূলধন", "সংগঠন"],
        0,
        "শ্রম, মূলধন ও সংগঠন ব্যবহারে ক্ষয় হয় বা পরিবর্তন ঘটে। ভূমি প্রকৃতির দান — ব্যবহার করলেও এর পরিমাণ কমে না, সৃষ্টিও করা যায় না, ধ্বংসও হয় না। তাই ভূমিই অক্ষয় উপাদান।",
        "তত্ত্ব: ভূমির বৈশিষ্ট্য — প্রকৃতির দান, অক্ষয়, অবিনশ্বর, যোগান স্থির ও অবস্থানগতভাবে স্থির। অন্য সব উপাদান মানুষের সৃষ্টি ও ক্ষয়িষ্ণু।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        0,
        0,
        "উৎপাদনের মাধ্যমে কী সৃষ্টি হয়?",
        ["উপযোগ", "মালিকানা", "চাহিদা", "প্রয়োজন"],
        0,
        "উৎপাদনে নতুন বস্তু সৃষ্টি হয় না — বস্তুর রূপ, স্থান বা সময় বদলে তার অভাব মেটানোর ক্ষমতা অর্থাৎ উপযোগ সৃষ্টি করা হয়। মালিকানা বদল বা চাহিদা তৈরি উৎপাদনের কাজ নয়।",
        "তত্ত্ব: উৎপাদন = উপযোগ সৃষ্টি। রূপগত, স্থানগত, সময়গত ও স্বত্বগত — চারভাবে উপযোগ সৃষ্টি হয়।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        8,
        0,
        "উদ্দীপকটি পড়ো: জনাব সেলিম একটি ট্রাক কেনেন। বিক্রির সময় প্রতিষ্ঠানটি চুক্তি করে যে দুই বছরের মধ্যে কোনো ত্রুটি দেখা দিলে তাদের দায়িত্বে ও খরচে ঠিক করে দেওয়া হবে। ছয় মাস পর যান্ত্রিক ত্রুটি দেখা দিলে কোম্পানিটি ঠিক করে দেয়। উদ্দীপকে উল্লিখিত প্রতিষ্ঠান কর্তৃক বহনকৃত ব্যয় নিচের কোনটির অন্তর্ভুক্ত?",
        [
          "প্রতিরোধ ব্যয়",
          "মূল্যায়ন ব্যয়",
          "অভ্যন্তরীণ ব্যর্থতার ব্যয়",
          "বাহ্যিক ব্যর্থতার ব্যয়",
        ],
        3,
        "ত্রুটিটি গ্রাহকের কাছে পণ্য পৌঁছানোর আগেই ধরা পড়লে তা অভ্যন্তরীণ ব্যর্থতা হতো। এখানে ট্রাক বিক্রির পর, গ্রাহকের ব্যবহারের সময় ত্রুটি ধরা পড়েছে এবং ওয়ারেন্টি অনুযায়ী কোম্পানি নিজ খরচে মেরামত করেছে — পণ্য গ্রাহকের হাতে যাওয়ার পরের এই ব্যয়ই বাহ্যিক ব্যর্থতার ব্যয়।",
        "তত্ত্ব: মানের ব্যয়ের শ্রেণিবিভাগ — প্রতিরোধ ব্যয়, মূল্যায়ন ব্যয়, অভ্যন্তরীণ ব্যর্থতার ব্যয় (সরবরাহের আগে) ও বাহ্যিক ব্যর্থতার ব্যয় (সরবরাহের পরে, যেমন ওয়ারেন্টি ও মামলা)।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        3,
        0,
        "উৎপাদিত পণ্যের পরিমাণকে বলা হয়—",
        [
          "উৎপাদন মাত্রা",
          "কাম্য উৎপাদন মাত্রা",
          "মিতব্যয়ী উৎপাদন মাত্রা",
          "অমিতব্যয়ী উৎপাদন মাত্রা",
        ],
        0,
        "কাম্য বা মিতব্যয়ী মাত্রা হলো বিশেষ অবস্থার উৎপাদন স্তর। সাধারণভাবে কোনো প্রতিষ্ঠান নির্দিষ্ট সময়ে যে পরিমাণ পণ্য উৎপাদন করে, সেই পরিমাণকেই উৎপাদন মাত্রা বলে।",
        "তত্ত্ব: উৎপাদন মাত্রা নির্ধারিত হয় উৎপাদন ক্ষমতা, চাহিদা ও ব্যয়ের বিবেচনায়। মাত্রা বাড়লে প্রথমে মিতব্যয়িতা পাওয়া যায়, কাম্য মাত্রা পেরোলে অমিতব্যয়িতা শুরু হয়।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        1,
        1,
        "ব্যবসায়ে বিনিয়োগকৃত অর্থকে কী বলে?",
        ["সঞ্চয়", "শেয়ার", "মূলধন", "ঋণ"],
        2,
        "সঞ্চয় হলো আয়ের অব্যয়িত অংশ, আর শেয়ার হলো মালিকানার দলিল। আয় উপার্জনের উদ্দেশ্যে ব্যবসায়ে যে অর্থ বিনিয়োগ করা হয়, তাকেই মূলধন বলে — তা নিজের হোক বা ধার করা।",
        "তত্ত্ব: মূলধন উৎপাদনের মানবসৃষ্ট উপকরণ — যন্ত্রপাতি, দালান ও কাঁচামাল কেনায় ব্যবহৃত অর্থই মূলধন, যা দিয়ে আরও সম্পদ উৎপাদন করা হয়।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        3,
        1,
        "নিচের কোনটি বৃহদায়তন এন্টারপ্রাইজের গুরুত্ব বহন করে?",
        [
          "দ্রুত সিদ্ধান্ত গ্রহণ",
          "নমনীয়তা",
          "গবেষণা ও উন্নয়ন",
          "গোপনীয়তা রক্ষা",
        ],
        2,
        "দ্রুত সিদ্ধান্ত, নমনীয়তা ও গোপনীয়তা ক্ষুদ্র প্রতিষ্ঠানের সুবিধা। বৃহদায়তন প্রতিষ্ঠানের আর্থিক সামর্থ্য বেশি বলে তারা গবেষণা ও উন্নয়নে বড় অঙ্কের বিনিয়োগ করতে পারে — নতুন পণ্য ও প্রযুক্তি উদ্ভাবনেই তাদের মূল গুরুত্ব।",
        "তত্ত্ব: বৃহদায়তন উৎপাদনের সুবিধা — অভ্যন্তরীণ ও বাহ্যিক মিতব্যয়িতা, গবেষণা-উন্নয়ন, দক্ষ শ্রম বিভাগ ও বৃহৎ বাজার দখলের ক্ষমতা।",
        "board:দিনাজপুর বোর্ড ২০২১ — হুবহু",
      ),
      MQ(
        0,
        1,
        "উৎপাদনের উপকরণ কয়টি?",
        ["২টি", "৩টি", "৪টি", "৫টি"],
        2,
        "অনেকে কাঁচামাল বা অর্থকেও আলাদা উপকরণ ভেবে ৫টি বলে, কিন্তু অর্থনীতিতে কাঁচামাল ভূমি বা মূলধনের অন্তর্ভুক্ত এবং অর্থ মূলধনেরই একটি রূপ, তাই আলাদা উপকরণ নয়।",
        "তত্ত্ব: উৎপাদনের উপকরণ ৪টি — ভূমি, শ্রম, মূলধন ও সংগঠন; ভূমি ও শ্রম মৌলিক উপকরণ এবং মূলধন ও সংগঠন উৎপাদিত উপকরণ।",
        "board:দিনাজপুর বোর্ড ২০২৫ — হুবহু",
      ),
      MQ(
        0,
        2,
        "উৎপাদনের উপকরণের প্রধান গুরুত্ব কোনটি?",
        [
          "উৎপাদন ব্যয় বাড়ানো",
          "উপকরণ ছাড়া কোনো উৎপাদনই সম্ভব নয়",
          "শুধু মুনাফা বাড়ানো",
          "শুধু শ্রমিকের সংখ্যা বাড়ানো",
        ],
        1,
        "শুধু মুনাফা বা শ্রমিক বাড়ানোকে গুরুত্ব ভাবলে ভুল হবে, কারণ উপকরণের মূল কাজ মুনাফা নয় — উপকরণ না থাকলে উৎপাদন প্রক্রিয়াই শুরু করা যায় না।",
        "তত্ত্ব: ভূমি, শ্রম, মূলধন ও সংগঠন — এই চার উপকরণের সঠিক ব্যবহারেই পণ্য ও সেবা উৎপাদিত হয়, ভোক্তার চাহিদা পূরণ হয় এবং কর্মসংস্থান সৃষ্টি হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        1,
        2,
        "উৎপাদনের উপকরণগুলোর মধ্যে সমন্বয় সাধন করে কোন উপকরণ?",
        ["ভূমি", "শ্রম", "মূলধন", "সংগঠন"],
        3,
        "শ্রমকে সমন্বয়কারী ভাবলে ভুল হবে, কারণ শ্রম নিজে একটি উপকরণ হিসেবে কাজ করে; সমন্বয়, পরিকল্পনা ও পরিচালনার দায়িত্ব সংগঠকের, তাই সংগঠনই সমন্বয় সাধন করে।",
        "তত্ত্ব: সংগঠন ভূমি, শ্রম ও মূলধনকে একত্র করে উৎপাদন পরিচালনা করে বলে একে উৎপাদনের চালিকাশক্তি ও সমন্বয়কারী উপকরণ বলা হয়।",
        "board:ঢাকা বোর্ড ২০২১ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        2,
        1,
        "শ্রমের গতিশীলতা বলতে কী বোঝায়?",
        [
          "শ্রমিকের মজুরি বৃদ্ধি",
          "শ্রমিকের এক স্থান বা পেশা থেকে অন্য স্থান বা পেশায় যাওয়ার ক্ষমতা",
          "শ্রমিকের কাজের সময় বৃদ্ধি",
          "শ্রমিকের সংখ্যা বৃদ্ধি",
        ],
        1,
        "মজুরি বৃদ্ধিকে গতিশীলতা ভাবলে ভুল হবে, কারণ মজুরি শ্রমের পারিশ্রমিক; গতিশীলতা হলো শ্রমিকের স্থান বা পেশা পরিবর্তনের ক্ষমতা, যা ভৌগোলিক ও পেশাগত — এই দুই ধরনের হয়।",
        "তত্ত্ব: শ্রমের গতিশীলতা দুই প্রকার — ভৌগোলিক গতিশীলতা (এক অঞ্চল থেকে অন্য অঞ্চলে যাওয়া) ও পেশাগত গতিশীলতা (এক পেশা থেকে অন্য পেশায় যাওয়া)।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        2,
        2,
        "বিশেষায়নের প্রধান সুবিধা কোনটি?",
        [
          "উৎপাদন ব্যয় বৃদ্ধি",
          "শ্রমিকের দক্ষতা ও উৎপাদনশীলতা বৃদ্ধি",
          "পণ্যের বৈচিত্র্য কমে যাওয়া",
          "বেকারত্ব বৃদ্ধি",
        ],
        1,
        "বিশেষায়নে পণ্যের বৈচিত্র্য কমাকে অসুবিধা ভাবা যায়, কিন্তু সুবিধা হিসেবে ধরা ভুল; একই কাজ বারবার করায় শ্রমিক দক্ষ হয়, সময় বাঁচে ও উৎপাদনশীলতা বাড়ে — এটাই প্রধান সুবিধা।",
        "তত্ত্ব: বিশেষায়ন বা শ্রমবিভাজনে প্রত্যেকে নিজের দক্ষতার কাজটি করে বলে দক্ষতা বাড়ে, উৎপাদন ব্যয় কমে এবং পণ্যের মান উন্নত হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        3,
        2,
        "বাহ্যিক মিতব্যয়িতা কখন সৃষ্টি হয়?",
        [
          "একটি প্রতিষ্ঠান বড় হলে শুধু তার ব্যয় কমলে",
          "কোনো শিল্পের প্রসারের ফলে ওই শিল্পের সব প্রতিষ্ঠানের ব্যয় কমলে",
          "উৎপাদন কমলে",
          "কাঁচামালের দাম বাড়লে",
        ],
        1,
        "একটি প্রতিষ্ঠানের নিজের আকার বাড়ায় ব্যয় কমাকে বাহ্যিক মিতব্যয়িতা ভাবলে ভুল হবে, সেটি অভ্যন্তরীণ মিতব্যয়িতা; বাহ্যিক মিতব্যয়িতা আসে পুরো শিল্পের উন্নয়ন থেকে, যেমন দক্ষ শ্রমিক ও সহায়ক শিল্পের সহজলভ্যতা।",
        "তত্ত্ব: বাহ্যিক মিতব্যয়িতা হলো শিল্পের সামগ্রিক প্রসারের ফলে সৃষ্ট সুবিধা, যা ওই শিল্পের প্রতিটি প্রতিষ্ঠানই ভোগ করে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        4,
        1,
        "উৎপাদন ব্যবস্থাপকের প্রধান কাজ কোনটি?",
        [
          "শুধু পণ্য বিক্রয় করা",
          "উৎপাদন পরিকল্পনা, সংগঠন, নির্দেশনা ও নিয়ন্ত্রণ করা",
          "শুধু হিসাব রাখা",
          "শুধু বিজ্ঞাপন দেওয়া",
        ],
        1,
        "বিক্রয় বা বিজ্ঞাপনকে ব্যবস্থাপকের প্রধান কাজ ভাবলে ভুল হবে, সেগুলো বিপণন বিভাগের কাজ; উৎপাদন ব্যবস্থাপক উৎপাদনের পরিকল্পনা থেকে নিয়ন্ত্রণ পর্যন্ত পুরো প্রক্রিয়ার দায়িত্বে থাকেন।",
        "তত্ত্ব: উৎপাদন ব্যবস্থাপকের কাজ হলো কী উৎপাদন হবে, কতটুকু হবে, কীভাবে হবে তা পরিকল্পনা করা এবং উৎপাদন প্রক্রিয়া পরিচালনা ও নিয়ন্ত্রণ করা।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        4,
        2,
        "ক্রেতার ফরমায়েশ অনুযায়ী একক বা অল্প সংখ্যক পণ্য তৈরি করা হয় কোন উৎপাদন প্রক্রিয়ায়?",
        [
          "ধারাবাহিক উৎপাদন",
          "ব্যাচ উৎপাদন",
          "জব বা ফরমায়েশি উৎপাদন",
          "প্রকল্প উৎপাদন",
        ],
        2,
        "ধারাবাহিক উৎপাদনকে ফরমায়েশি ভাবলে ভুল হবে, কারণ ধারাবাহিক উৎপাদনে একই পণ্য বিরতিহীনভাবে বিপুল পরিমাণে তৈরি হয়; ফরমায়েশি উৎপাদনে প্রতিটি পণ্য ক্রেতার নির্দিষ্ট চাহিদা অনুযায়ী আলাদাভাবে তৈরি হয়।",
        "তত্ত্ব: উৎপাদন প্রক্রিয়া চার প্রকার — ধারাবাহিক, ব্যাচ, জব বা ফরমায়েশি ও প্রকল্প উৎপাদন; জব উৎপাদনে পণ্য তৈরি হয় ক্রেতার অর্ডার অনুযায়ী।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        5,
        1,
        "উৎপাদনশীলতা বাড়ানোর কার্যকর উপায় কোনটি?",
        [
          "অপচয় বাড়ানো",
          "আধুনিক যন্ত্রপাতি ব্যবহার ও শ্রমিকদের প্রশিক্ষণ দেওয়া",
          "কাঁচামাল নষ্ট করা",
          "কাজের সময় অযথা বাড়ানো",
        ],
        1,
        "কাজের সময় বাড়ালেই উৎপাদনশীলতা বাড়ে ভাবলে ভুল হবে, কারণ উৎপাদনশীলতা হলো উপকরণের তুলনায় উৎপাদনের অনুপাত; আধুনিক যন্ত্র, প্রশিক্ষণ ও অপচয় রোধেই একই উপকরণে বেশি উৎপাদন হয়।",
        "তত্ত্ব: উৎপাদনশীলতা = মোট উৎপাদন ÷ মোট উপকরণ; প্রশিক্ষণ, আধুনিক প্রযুক্তি, উত্তম পরিকল্পনা ও অপচয় রোধে উৎপাদনশীলতা বাড়ে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        5,
        2,
        "দক্ষতা পরিমাপের সঠিক সূত্র কোনটি?",
        [
          "মোট ব্যয় ÷ মোট আয়",
          "মোট উৎপাদন ÷ ব্যবহৃত উপকরণ",
          "মোট শ্রমিক ÷ মোট যন্ত্র",
          "মোট বিক্রয় ÷ মোট ক্রয়",
        ],
        1,
        "মোট বিক্রয়কে দক্ষতার মাপকাঠি ভাবলে ভুল হবে, কারণ বিক্রয় বাড়লেও অপচয় বেশি হলে দক্ষতা কম থাকতে পারে; দক্ষতা মাপা হয় কতটুকু উপকরণ দিয়ে কতটুকু উৎপাদন হলো, সেই অনুপাতে।",
        "তত্ত্ব: দক্ষতা বা উৎপাদনশীলতা পরিমাপ করা হয় উৎপাদন ও উপকরণের অনুপাত দিয়ে; অনুপাত বেশি হলে দক্ষতা বেশি ধরা হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        6,
        1,
        "প্ল্যান্ট লে-আউট বলতে কী বোঝায়?",
        [
          "কারখানার নামকরণ",
          "কারখানার ভেতরে যন্ত্রপাতি, সরঞ্জাম ও কাজের স্থান সুশৃঙ্খলভাবে সাজানো",
          "কারখানার মালিক নির্বাচন",
          "কারখানার পণ্যের দাম নির্ধারণ",
        ],
        1,
        "কারখানার নামকরণ বা দাম নির্ধারণকে লে-আউট ভাবলে ভুল হবে; লে-আউট হলো উৎপাদন প্রক্রিয়া সহজ ও সাশ্রয়ী করতে যন্ত্রপাতি ও কাজের জায়গার সঠিক বিন্যাস।",
        "তত্ত্ব: উত্তম প্ল্যান্ট লে-আউটে উপকরণের চলাচল কমে, সময় ও ব্যয় বাঁচে এবং শ্রমিকেরা নিরাপদে কাজ করতে পারে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        6,
        2,
        "শিল্প কেন্দ্রীকরণ বলতে কী বোঝায়?",
        [
          "সারা দেশে শিল্প ছড়িয়ে থাকা",
          "একই ধরনের শিল্প একটি নির্দিষ্ট অঞ্চলে গড়ে ওঠা",
          "একটি শিল্প বন্ধ হয়ে যাওয়া",
          "শিল্পে সরকারি নিয়ন্ত্রণ বাড়ানো",
        ],
        1,
        "শিল্প সারা দেশে ছড়িয়ে থাকাকে কেন্দ্রীকরণ ভাবলে ভুল হবে, সেটি বিকেন্দ্রীকরণ; কেন্দ্রীকরণ হলো কাঁচামাল, শ্রমিক বা বাজারের সুবিধার কারণে একই শিল্প এক জায়গায় জমায়েত হওয়া।",
        "তত্ত্ব: শিল্প কেন্দ্রীকরণে প্রতিষ্ঠানগুলো কাঁচামাল, দক্ষ শ্রমিক, পরিবহন ও বাজারের সুবিধা একসঙ্গে পায় বলে ব্যয় কমে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        7,
        1,
        "উপকরণ ক্রয় ও সংরক্ষণের ক্ষেত্রে মজুত নিয়ন্ত্রণের উদ্দেশ্য কী?",
        [
          "যত বেশি সম্ভব মজুত রাখা",
          "প্রয়োজনের সময় কাঁচামালের যোগান নিশ্চিত রেখে মজুত ব্যয় কমানো",
          "গুদাম খালি রাখা",
          "ক্রয় সম্পূর্ণ বন্ধ রাখা",
        ],
        1,
        "যত বেশি মজুত রাখাকেই নিরাপদ ভাবলে ভুল হবে, কারণ অতিরিক্ত মজুতে মূলধন আটকে যায় ও নষ্ট হওয়ার ঝুঁকি বাড়ে; সঠিক মজুত নিয়ন্ত্রণে উৎপাদন থামে না আবার অযথা ব্যয়ও হয় না।",
        "তত্ত্ব: মজুত নিয়ন্ত্রণের উদ্দেশ্য হলো উৎপাদনের জন্য প্রয়োজনীয় কাঁচামাল সঠিক সময়ে, সঠিক পরিমাণে ও সঠিক মূল্যে সংরক্ষণ করা।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        8,
        1,
        "মান পরিদর্শনের কাজ কী?",
        [
          "পণ্যের দাম নির্ধারণ করা",
          "উৎপাদিত পণ্য নির্দিষ্ট মান অনুযায়ী হয়েছে কিনা যাচাই করা",
          "পণ্য বিক্রয় করা",
          "পণ্যের বিজ্ঞাপন দেওয়া",
        ],
        1,
        "মান পরিদর্শনকে দাম নির্ধারণ ভাবলে ভুল হবে; পরিদর্শনে ত্রুটিপূর্ণ পণ্য শনাক্ত করে মান নিশ্চিত করা হয়, দাম নির্ধারণ করা হয় বিপণন সিদ্ধান্তে।",
        "তত্ত্ব: মান পরিদর্শন হলো উৎপাদনের বিভিন্ন পর্যায়ে পণ্যের গুণগত মান নির্ধারিত মানের সঙ্গে মিলিয়ে দেখা, যাতে ত্রুটিপূর্ণ পণ্য ক্রেতার কাছে না যায়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        9,
        2,
        "উৎপাদনে সময়সূচি ও রুটিং-এর কাজ কী?",
        [
          "শুধু শ্রমিক নিয়োগ দেওয়া",
          "কোন কাজ কখন, কোন ক্রমে ও কোন যন্ত্রে হবে তা নির্ধারণ করা",
          "শুধু পণ্যের দাম ঠিক করা",
          "শুধু কাঁচামাল কেনা",
        ],
        1,
        "সময়সূচিকে শুধু শ্রমিক নিয়োগ ভাবলে ভুল হবে; রুটিং নির্ধারণ করে কাজের পথ ও ক্রম, আর সময়সূচি নির্ধারণ করে প্রতিটি কাজ কখন শুরু ও শেষ হবে।",
        "তত্ত্ব: রুটিং হলো উৎপাদন প্রক্রিয়ার কাজগুলোর ক্রম ও পথ নির্ধারণ, আর সময়সূচি হলো প্রতিটি কাজের সময় নির্ধারণ; দুটো মিলে উৎপাদন সুশৃঙ্খল হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        10,
        2,
        "বিপণন ও বিক্রয়ের মধ্যে মূল পার্থক্য কোনটি?",
        [
          "দুটোই একই বিষয়",
          "বিপণন ক্রেতার সন্তুষ্টিকে কেন্দ্র করে ব্যাপক, বিক্রয় শুধু পণ্য বিক্রি করে মুনাফা অর্জনে কেন্দ্রীভূত",
          "বিক্রয় বিপণনের চেয়ে ব্যাপক",
          "বিপণনে কোনো বিক্রয় থাকে না",
        ],
        1,
        "বিপণন ও বিক্রয়কে একই ভাবলে ভুল হবে; বিক্রয় বিপণনের একটি অংশ মাত্র, আর বিপণন শুরু হয় ক্রেতার প্রয়োজন শনাক্ত করা থেকে এবং শেষ হয় ক্রেতার সন্তুষ্টিতে।",
        "তত্ত্ব: বিপণন একটি ব্যাপক ধারণা — প্রয়োজন শনাক্তকরণ, পণ্য উন্নয়ন, মূল্য নির্ধারণ, বণ্টন ও প্রসার সবই এর অন্তর্ভুক্ত; বিক্রয় শুধু পণ্যের মালিকানা হস্তান্তর।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        11,
        1,
        "নিচের কোনটি বিপণনের সূক্ষ্ম পরিবেশের উপাদান?",
        [
          "অর্থনৈতিক অবস্থা",
          "সরবরাহকারী",
          "রাজনৈতিক অবস্থা",
          "সাংস্কৃতিক মূল্যবোধ",
        ],
        1,
        "অর্থনৈতিক বা রাজনৈতিক অবস্থাকে সূক্ষ্ম পরিবেশ ভাবলে ভুল হবে, সেগুলো সামষ্টিক পরিবেশের উপাদান; সরবরাহকারী, মধ্যস্থ ব্যবসায়ী ও প্রতিযোগী প্রতিষ্ঠানের সঙ্গে সরাসরি কাজ করে বলে তারা সূক্ষ্ম পরিবেশের অংশ।",
        "তত্ত্ব: সূক্ষ্ম পরিবেশ হলো প্রতিষ্ঠানের নিকটবর্তী পরিবেশ — সরবরাহকারী, মধ্যস্থ ব্যবসায়ী, প্রতিযোগী ও ক্রেতা; সামষ্টিক পরিবেশ হলো দূরবর্তী বৃহৎ শক্তি — অর্থনৈতিক, রাজনৈতিক, সামাজিক ও প্রযুক্তিগত।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        11,
        2,
        "বিপণন পরিবেশ বিশ্লেষণের প্রধান উদ্দেশ্য কী?",
        [
          "প্রতিযোগীকে অনুকরণ করা",
          "পরিবেশের সুযোগ ও হুমকি শনাক্ত করে সঠিক সিদ্ধান্ত নেওয়া",
          "বিজ্ঞাপন ব্যয় বাড়ানো",
          "পণ্যের দাম কমানো",
        ],
        1,
        "পরিবেশ বিশ্লেষণকে শুধু প্রতিযোগীকে অনুকরণ করা ভাবলে ভুল হবে; এর উদ্দেশ্য বাজারের সুযোগ কাজে লাগানো ও হুমকি থেকে প্রতিষ্ঠানকে রক্ষা করার কৌশল ঠিক করা।",
        "তত্ত্ব: পরিবেশ বিশ্লেষণে প্রতিষ্ঠান তার অভ্যন্তরীণ শক্তি-দুর্বলতা ও বাহ্যিক সুযোগ-হুমকি মূল্যায়ন করে, যা SWOT বিশ্লেষণ নামে পরিচিত।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        12,
        2,
        "ক্রেতার ক্রয় সিদ্ধান্তে মনস্তাত্ত্বিক প্রভাবক কোনটি?",
        ["পরিবার", "আয়", "প্রেরণা", "সামাজিক শ্রেণি"],
        2,
        "আয় বা পরিবারকে মনস্তাত্ত্বিক প্রভাবক ভাবলে ভুল হবে; আয় অর্থনৈতিক ও পরিবার সামাজিক প্রভাবক, আর প্রেরণা, ধারণা, মনোভাব ও শিক্ষা হলো মনের ভেতরের মনস্তাত্ত্বিক প্রভাবক।",
        "তত্ত্ব: ক্রেতার আচরণে সামাজিক প্রভাবক হলো পরিবার, রেফারেন্স গ্রুপ ও সামাজিক শ্রেণি; মনস্তাত্ত্বিক প্রভাবক হলো প্রেরণা, ধারণা, শিক্ষা ও মনোভাব।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        13,
        1,
        "লক্ষ্য বাজার নির্বাচন বলতে কী বোঝায়?",
        [
          "সব ক্রেতার কাছে পণ্য বিক্রি করা",
          "বাজার বিভক্তিকরণের পর যে নির্দিষ্ট ক্রেতা গোষ্ঠীকে সেবা দেওয়া হবে তা বেছে নেওয়া",
          "পণ্যের দাম নির্ধারণ করা",
          "বিজ্ঞাপন মাধ্যম বেছে নেওয়া",
        ],
        1,
        "সব ক্রেতার কাছে পণ্য বিক্রি করাকে লক্ষ্য বাজার ভাবলে ভুল হবে, কারণ কোনো প্রতিষ্ঠানই সবাইকে সমানভাবে সেবা দিতে পারে না; লক্ষ্য বাজার হলো বিভক্ত বাজারের সেই অংশ, যাদের চাহিদা পূরণে প্রতিষ্ঠান সবচেয়ে সক্ষম।",
        "তত্ত্ব: লক্ষ্য বাজার নির্বাচনের আগে বাজারকে ভাগ করা হয় (বাজার বিভক্তিকরণ), তারপর আকর্ষণীয় এক বা একাধিক অংশকে লক্ষ্য বাজার হিসেবে বেছে নেওয়া হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        13,
        2,
        "পণ্যের অবস্থান নির্ধারণ বলতে কী বোঝায়?",
        [
          "পণ্য গুদামে রাখা",
          "ক্রেতার মনে প্রতিযোগী পণ্যের তুলনায় পণ্যের একটি স্বতন্ত্র ও আকর্ষণীয় স্থান তৈরি করা",
          "পণ্যের দাম কমানো",
          "পণ্য দোকানে সাজানো",
        ],
        1,
        "পণ্য গুদামে বা দোকানে রাখাকে অবস্থান নির্ধারণ ভাবলে ভুল হবে, সেটি বণ্টন বা প্রদর্শন; অবস্থান নির্ধারণ হলো ক্রেতার মনে পণ্য সম্পর্কে একটি নির্দিষ্ট ধারণা গড়ে তোলা।",
        "তত্ত্ব: অবস্থান নির্ধারণে পণ্যের গুণ, দাম বা বিশেষ সুবিধাকে এমনভাবে তুলে ধরা হয়, যাতে ক্রেতার মনে প্রতিযোগী পণ্য থেকে এটি আলাদা ও শ্রেষ্ঠ মনে হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        14,
        1,
        "পণ্যের জীবনচক্রের কোন স্তরে বিক্রয় শূন্য থাকে?",
        ["পণ্য উন্নয়ন", "সূচনা", "বৃদ্ধি", "পরিপক্বতা"],
        0,
        "সূচনা স্তরে বিক্রয় শূন্য ভাবলে ভুল হবে; সূচনা স্তরে পণ্য বাজারে এসে অল্প বিক্রয় শুরু হয়, আর উন্নয়ন স্তরে পণ্য তখনো বাজারে আসেনি বলে বিক্রয় একেবারেই শূন্য থাকে।",
        "তত্ত্ব: পণ্যের জীবনচক্রের স্তরগুলো হলো উন্নয়ন, সূচনা, বৃদ্ধি, পরিপক্বতা ও পতন; উন্নয়ন স্তরে শুধু ব্যয় হয়, কোনো বিক্রয় বা আয় থাকে না।",
        "board:ঢাকা বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        14,
        2,
        "পণ্যের গুণগত মান ও ক্ষয়-ক্ষতির হাত থেকে রক্ষা করাকে কী বলে?",
        ["বিজ্ঞাপন", "বিমা", "মোড়কীকরণ", "ঝুঁকি গ্রহণ"],
        2,
        "বিমাকে মোড়কীকরণ ভাবলে ভুল হবে, কারণ বিমা ক্ষতির আর্থিক ক্ষতিপূরণ দেয়, পণ্যকে ভৌতভাবে রক্ষা করে না; মোড়কীকরণ হলো পণ্যকে আবরণ দিয়ে সুরক্ষা দেওয়া, যা পরিবহন ও সংরক্ষণে ক্ষতি রোধ করে।",
        "তত্ত্ব: মোড়কীকরণ পণ্যকে সুরক্ষা দেয়, সংরক্ষণ ও পরিবহন সহজ করে এবং ক্রেতাকে আকৃষ্ট করে; লেবেলিং মোড়কের ওপর পণ্য সম্পর্কে তথ্য দেয়।",
        "board:ময়মনসিংহ বোর্ড ২০২৩ — হুবহু",
      ),
      MQ(
        15,
        2,
        "তালিকা মূল্য থেকে ক্রেতাকে যে হ্রাস দেওয়া হয় তাকে কী বলে?",
        ["নগদ বাট্টা", "বাণিজ্যিক বাট্টা", "সুদ", "কমিশন"],
        1,
        "নগদ বাট্টাকে তালিকা মূল্যের হ্রাস ভাবলে ভুল হবে; নগদ বাট্টা দেওয়া হয় দ্রুত অর্থ পরিশোধের জন্য, আর বাণিজ্যিক বাট্টা দেওয়া হয় তালিকা মূল্য থেকে মধ্যস্থ ব্যবসায়ী বা বেশি পরিমাণে ক্রয়ের ক্ষেত্রে।",
        "তত্ত্ব: বাট্টা দুই ধরনের — বাণিজ্যিক বাট্টা (তালিকা মূল্য থেকে হ্রাস) ও নগদ বাট্টা (নির্দিষ্ট সময়ের মধ্যে পরিশোধ করলে হ্রাস); ছাড় সাধারণত বিক্রয় বাড়াতে সাময়িক মূল্য হ্রাস।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        16,
        0,
        "উৎপাদক সরাসরি ভোক্তার কাছে পণ্য বিক্রি করলে তাকে কোন ধরনের বণ্টনপ্রণালি বলে?",
        [
          "পরোক্ষ বণ্টনপ্রণালি",
          "প্রত্যক্ষ বণ্টনপ্রণালি",
          "দ্বি-স্তরবিশিষ্ট বণ্টনপ্রণালি",
          "ত্রি-স্তরবিশিষ্ট বণ্টনপ্রণালি",
        ],
        1,
        "মধ্যস্থ ব্যবসায়ী থাকলেও তাকে প্রত্যক্ষ ভাবলে ভুল হবে; প্রত্যক্ষ বণ্টনে উৎপাদক ও ভোক্তার মাঝে কোনো মধ্যস্থ ব্যবসায়ী থাকে না, আর পরোক্ষ বণ্টনে পাইকার ও খুচরা বিক্রেতা থাকে।",
        "তত্ত্ব: বণ্টনপ্রণালি দুই ধরনের — প্রত্যক্ষ (উৎপাদক থেকে সরাসরি ভোক্তা) ও পরোক্ষ (মধ্যস্থ ব্যবসায়ীর মাধ্যমে); স্তর সংখ্যা অনুযায়ী এক, দুই বা তিন স্তরবিশিষ্ট হয়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        16,
        2,
        "লজিস্টিকসের প্রধান উদ্দেশ্য কী?",
        [
          "শুধু পণ্য উৎপাদন করা",
          "সঠিক পণ্য সঠিক সময়ে সঠিক স্থানে সঠিক ক্রেতার কাছে পৌঁছে দেওয়া",
          "শুধু বিজ্ঞাপন দেওয়া",
          "শুধু পণ্যের দাম নির্ধারণ করা",
        ],
        1,
        "লজিস্টিকসকে শুধু পরিবহন ভাবলে ভুল হবে; পরিবহন লজিস্টিকসের একটি অংশ মাত্র, লজিস্টিকসে পরিবহন ছাড়াও গুদামজাতকরণ, মজুত ব্যবস্থাপনা ও অর্ডার প্রক্রিয়াকরণ অন্তর্ভুক্ত।",
        "তত্ত্ব: লজিস্টিকস হলো কাঁচামাল ও তৈরি পণ্যের সংরক্ষণ, পরিবহন ও বণ্টনের সমন্বিত ব্যবস্থাপনা, যার লক্ষ্য কম ব্যয়ে দ্রুত ও নির্ভরযোগ্য সরবরাহ।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        17,
        1,
        "বিপণন প্রসারের যে কৌশলে ক্রেতা ও প্রতিষ্ঠানের মধ্যে দ্বিমুখী সম্পর্ক গড়ে ওঠে তাকে কী বলে?",
        ["প্রচার", "বিজ্ঞাপন", "ব্যক্তিক বিক্রয়", "জনসংযোগ"],
        2,
        "বিজ্ঞাপনকে দ্বিমুখী যোগাযোগ ভাবলে ভুল হবে, কারণ বিজ্ঞাপন একমুখী — প্রতিষ্ঠান বার্তা দেয়, ক্রেতা সরাসরি উত্তর দিতে পারে না; ব্যক্তিক বিক্রয়ে বিক্রয়কর্মী ও ক্রেতা মুখোমুখি কথা বলে বলে এটি দ্বিমুখী।",
        "তত্ত্ব: ব্যক্তিক বিক্রয় হলো বিক্রয়কর্মীর সঙ্গে ক্রেতার সরাসরি মুখোমুখি যোগাযোগ, যেখানে ক্রেতার প্রশ্নের উত্তর দেওয়া ও আপত্তি দূর করা যায়।",
        "board:ঢাকা বোর্ড ২০২৬ — হুবহু",
      ),
      MQ(
        17,
        2,
        "জনসংযোগের প্রধান উদ্দেশ্য কী?",
        [
          "পণ্যের দাম কমানো",
          "জনগণের মধ্যে প্রতিষ্ঠান সম্পর্কে অনুকূল ধারণা ও সুনাম গড়ে তোলা",
          "পণ্য সরাসরি বিক্রি করা",
          "বিজ্ঞাপনের খরচ বাড়ানো",
        ],
        1,
        "জনসংযোগকে সরাসরি বিক্রি ভাবলে ভুল হবে; জনসংযোগ পণ্য বিক্রি করে না, এটি সংবাদ, অনুষ্ঠান ও সামাজিক কাজের মাধ্যমে প্রতিষ্ঠানের ভাবমূর্তি গড়ে তোলে, আর প্রচার হলো সংবাদ মাধ্যমে বিনামূল্যে পণ্য বা প্রতিষ্ঠান সম্পর্কে তথ্য প্রকাশ।",
        "তত্ত্ব: জনসংযোগ হলো প্রতিষ্ঠানের সঙ্গে জনগণের সুসম্পর্ক গড়ে তোলার পরিকল্পিত প্রচেষ্টা; প্রচার এর একটি উপায়, যেখানে অর্থ না দিয়ে সংবাদ মাধ্যমে ইতিবাচক তথ্য প্রকাশ পায়।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        18,
        1,
        "পাইকারি ব্যবসায়ী কাদের কাছে পণ্য বিক্রি করে?",
        [
          "সরাসরি ভোক্তার কাছে",
          "খুচরা বিক্রেতা ও শিল্প ব্যবহারকারীর কাছে",
          "শুধু উৎপাদকের কাছে",
          "শুধু সরকারের কাছে",
        ],
        1,
        "পাইকারকে সরাসরি ভোক্তার কাছে বিক্রেতা ভাবলে ভুল হবে, সেটি খুচরা ব্যবসায়ীর কাজ; পাইকার উৎপাদকের কাছ থেকে বেশি পরিমাণে কিনে খুচরা বিক্রেতা বা শিল্প প্রতিষ্ঠানের কাছে বিক্রি করে।",
        "তত্ত্ব: পাইকারি ব্যবসায় হলো পুনঃবিক্রয় বা শিল্পে ব্যবহারের জন্য বেশি পরিমাণে পণ্য ক্রয়-বিক্রয়; পাইকার বণ্টনপ্রণালিতে উৎপাদক ও খুচরা বিক্রেতার মাঝে থাকে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        18,
        2,
        "ফ্র্যাঞ্চাইজিং বলতে কী বোঝায়?",
        [
          "নিজের নামে নতুন কোম্পানি খোলা",
          "অন্য প্রতিষ্ঠানের নাম, ট্রেডমার্ক ও ব্যবসায় পদ্ধতি ব্যবহারের অধিকার নিয়ে ব্যবসা করা",
          "পণ্য বিনামূল্যে বিতরণ করা",
          "সরকারি লাইসেন্স ছাড়া ব্যবসা করা",
        ],
        1,
        "নিজের নামে নতুন কোম্পানি খোলাকে ফ্র্যাঞ্চাইজিং ভাবলে ভুল হবে; ফ্র্যাঞ্চাইজিংয়ে ফ্র্যাঞ্চাইজার তার সুনামধন্য নাম ও পদ্ধতি ব্যবহারের অনুমতি দেয় এবং ফ্র্যাঞ্চাইজি ফি ও রয়্যালটির বিনিময়ে সেই নামে ব্যবসা চালায়।",
        "তত্ত্ব: ফ্র্যাঞ্চাইজিং হলো একটি চুক্তিভিত্তিক ব্যবসায় সম্প্রসারণ পদ্ধতি, যেখানে ফ্র্যাঞ্চাইজি প্রতিষ্ঠিত ব্র্যান্ডের নাম ও পরিচালনা পদ্ধতি ব্যবহার করে।",
        "model:মডেল টেস্ট — পাঠ্যবই ভিত্তিক মডেল প্রশ্ন",
      ),
      MQ(
        19,
        1,
        "একটি প্রতিষ্ঠান কাগজের ব্যাগ ব্যবহার করে ও কারখানার বর্জ্য পরিশোধন করে পরিবেশের ক্ষতি রোধ করছে — এতে কোন ধরনের বিপণন প্রতিফলিত হয়েছে?",
        ["প্রত্যক্ষ বিপণন", "সামাজিক বিপণন", "সবুজ বিপণন", "উৎপাদন বিপণন"],
        2,
        "সামাজিক বিপণনকে সবুজ বিপণন ভাবলে ভুল হবে, যদিও দুটোই কল্যাণমুখী; সবুজ বিপণন বিশেষভাবে পরিবেশ রক্ষায় জোর দেয়, আর সামাজিক বিপণন সমাজের সামগ্রিক কল্যাণ, যেমন স্বাস্থ্য ও শিক্ষা সচেতনতা নিয়ে কাজ করে।",
        "তত্ত্ব: সবুজ বিপণন হলো পরিবেশবান্ধব পণ্য উৎপাদন ও বিপণন, যাতে পরিবেশের ক্ষতি না হয়; সামাজিক বিপণন হলো ভোক্তা ও সমাজের দীর্ঘমেয়াদি কল্যাণকে গুরুত্ব দিয়ে বিপণন করা।",
        "board:ঢাকা বোর্ড ২০২৬ — পাঠ্যবইয়ের ভাষায় সাজানো",
      ),
      MQ(
        19,
        2,
        "ই-মার্কেটিংয়ের প্রধান সুবিধা কোনটি?",
        [
          "শুধু স্থানীয় ক্রেতার কাছে পৌঁছানো যায়",
          "কম খরচে দ্রুত বিশ্বব্যাপী বহু ক্রেতার কাছে পৌঁছানো যায়",
          "পণ্যের মান যাচাই করা যায় না বলে বিক্রয় কমে",
          "ক্রেতার সঙ্গে কোনো যোগাযোগ থাকে না",
        ],
        1,
        "ই-মার্কেটিং শুধু স্থানীয় ক্রেতার জন্য ভাবলে ভুল হবে; ইন্টারনেট, ওয়েবসাইট ও সামাজিক মাধ্যম ব্যবহার করে কম খরচে দেশ-বিদেশের বহু ক্রেতার কাছে পণ্যের তথ্য পৌঁছে দেওয়া যায় এবং ক্রেতা যেকোনো সময় অর্ডার করতে পারে।",
        "তত্ত্ব: ই-মার্কেটিং হলো ইন্টারনেটভিত্তিক বিপণন — ওয়েবসাইট, সামাজিক মাধ্যম ও ই-মেইলের মাধ্যমে পণ্যের প্রচার ও বিক্রয়; এর সুবিধা কম ব্যয়, দ্রুত যোগাযোগ ও ব্যাপক পৌঁছানো।",
        "model:মডেল টেস্ট — স্যাট একাডেমি প্রশ্নব্যাংক",
      ),
    ],
  },
];
var mcqState = {
  step: 1,
  subj: -1,
  ch: -1,
  part: -1,
  set: [],
  idx: 0,
  right: 0,
  wrong: 0,
  answered: false,
};
/* যেসব প্রশ্ন প্র্যাকটিস হয়ে গেছে, সেগুলো ব্রাউজারের localStorage-এ সংরক্ষণ করা হয় —
   পার্ট অনুযায়ী আলাদা করে (কী: "বিষয়আইডি|অধ্যায়|পার্ট" → করা প্রশ্নের নম্বরের তালিকা)।
   তাই পেজ রিলোড বা বন্ধ করে আবার এলেও করা প্রশ্নগুলো সবার শেষে থাকে, নতুন প্রশ্ন আগে আসে।
   সব পাঠ/লেখা try/catch-এ মোড়া — স্টোরেজ বন্ধ বা পূর্ণ থাকলে শুধু এই সেশনেই হিসাব থাকে, পেজ ভাঙে না। */
var MCQ_SEEN_KEY = "cl-mcq-seen-v1";
var mcqSeen = {};
function mcqLoadSeen() {
  mcqSeen = {};
  try {
    var raw = localStorage.getItem(MCQ_SEEN_KEY);
    if (!raw) return;
    var data = JSON.parse(raw);
    if (!data || typeof data !== "object") return;
    Object.keys(data).forEach(function (k) {
      if (Object.prototype.toString.call(data[k]) === "[object Array]") {
        var m = {};
        data[k].forEach(function (qi) {
          if (typeof qi === "number") m[qi] = true;
        });
        if (Object.keys(m).length) mcqSeen[k] = m;
      }
    });
  } catch (e) {
    mcqSeen = {};
  }
}
function mcqSaveSeen() {
  try {
    var out = {};
    Object.keys(mcqSeen).forEach(function (k) {
      out[k] = Object.keys(mcqSeen[k]).map(function (x) {
        return parseInt(x, 10);
      });
    });
    localStorage.setItem(MCQ_SEEN_KEY, JSON.stringify(out));
  } catch (e) {
    /* স্টোরেজ পাওয়া না গেলে এই সেশনের হিসাবই চলবে */
  }
}
mcqLoadSeen();
var MCQ_LETTERS = ["ক", "খ", "গ", "ঘ"];
function mcqSubject() {
  return MCQ_SUBJECTS[mcqState.subj];
}
function mcqPartKey(subjId, ch, part) {
  return subjId + "|" + ch + "|" + part;
}
function mcqIsSeen(qi) {
  var s = mcqSubject();
  if (!s) return false;
  var q = s.questions[qi];
  if (!q) return false;
  var m = mcqSeen[mcqPartKey(s.id, q.ch, q.part)];
  return !!(m && m[qi]);
}
function mcqMarkSeen(qi) {
  var s = mcqSubject();
  if (!s) return;
  var q = s.questions[qi];
  if (!q) return;
  var k = mcqPartKey(s.id, q.ch, q.part);
  if (!mcqSeen[k]) mcqSeen[k] = {};
  if (!mcqSeen[k][qi]) {
    mcqSeen[k][qi] = true;
    mcqSaveSeen();
  }
}
function mcqSeenCount(ch, part) {
  var s = mcqSubject();
  if (!s) return 0;
  var n = 0;
  s.questions.forEach(function (q, qi) {
    if (
      (ch === -1 || q.ch === ch) &&
      (part === -1 || q.part === part) &&
      mcqIsSeen(qi)
    )
      n++;
  });
  return n;
}
function mcqSeenCountInScope() {
  return mcqSeenCount(mcqState.ch, mcqState.part);
}
/* বর্তমান স্কোপের (একটি পার্ট, অথবা part=-1 হলে পুরো অধ্যায়ের সব পার্ট) সংরক্ষিত হিসাব মোছা */
function mcqResetScope() {
  var s = mcqSubject();
  if (!s) return;
  if (mcqState.part === -1) {
    var prefix = s.id + "|" + mcqState.ch + "|";
    Object.keys(mcqSeen).forEach(function (k) {
      if (k.indexOf(prefix) === 0) delete mcqSeen[k];
    });
  } else {
    delete mcqSeen[mcqPartKey(s.id, mcqState.ch, mcqState.part)];
  }
  mcqSaveSeen();
}
function mcqShowStep(step, noScroll) {
  mcqState.step = step;
  var views = {
    1: "mcqViewBook",
    2: "mcqViewChapter",
    3: "mcqViewPart",
    5: "mcqViewDone",
  };
  Object.keys(views).forEach(function (k) {
    var el = byId(views[k]);
    if (el) el.classList.toggle("show", parseInt(k, 10) === step);
  });
  var prac = byId("mcqViewPractice");
  if (prac) prac.style.display = step === 4 ? "" : "none";
  var steps = byId("mcqSteps");
  if (steps) {
    steps.querySelectorAll(".mcq-step").forEach(function (el) {
      var n = parseInt(el.getAttribute("data-step"), 10);
      el.classList.toggle("on", n === Math.min(step, 4));
      el.classList.toggle("done", n < Math.min(step, 4) || step === 5);
    });
  }
  if (!noScroll) {
    var wiz = byId("mcqWizard");
    if (wiz) wiz.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function renderMcqSubjects() {
  var box = byId("mcqSubjects");
  if (!box) return;
  box.innerHTML = "";
  MCQ_SUBJECTS.forEach(function (s, i) {
    var parts = 0;
    s.chapters.forEach(function (c) {
      parts += c.topics.length;
    });
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mcq-subj";
    var nb = 0,
      nm = 0;
    s.questions.forEach(function (q) {
      var inf = mcqSrcInfo(q);
      if (inf) {
        if (inf.type === "board") nb++;
        else nm++;
      }
    });
    var segs = [];
    if (nb) segs.push("🏛️ " + bn(nb) + "টি বোর্ড প্রশ্ন");
    if (nm) segs.push("📝 " + bn(nm) + "টি মডেল প্রশ্ন");
    var srcNote = segs.length
      ? '<p class="srcnote">' +
        segs.join(" • ") +
        "সহ মোট " +
        bn(s.questions.length) +
        "টি প্রশ্ন এখন প্র্যাকটিসে আছে</p>"
      : "<p>মোট " +
        bn(s.questions.length) +
        "টি প্রশ্ন এখন প্র্যাকটিসে আছে</p>";
    b.innerHTML =
      '<span class="top"><h3>' +
      s.title +
      '</h3><span class="count"><b>' +
      bn(s.total) +
      "</b> MCQ</span></span><p>" +
      bn(s.chapters.length) +
      "টি অধ্যায় • মোট " +
      bn(parts) +
      "টি পার্ট/টপিক</p>" +
      srcNote +
      '<span class="go">এই বইটি বেছে নিন →</span>';
    b.addEventListener("click", function () {
      mcqPickSubject(i);
    });
    box.appendChild(b);
  });
}
function mcqCount(ch, part) {
  var s = mcqSubject();
  var n = 0;
  s.questions.forEach(function (q) {
    if ((ch === -1 || q.ch === ch) && (part === -1 || q.part === part)) n++;
  });
  return n;
}
function mcqScopeLabel() {
  var s = mcqSubject();
  if (mcqState.ch === -1) return "সব অধ্যায় • সব পার্ট মিলিয়ে";
  var c = s.chapters[mcqState.ch];
  if (mcqState.part === -1) return c.name + " • সব পার্ট মিলিয়ে";
  return (
    c.name +
    " • পার্ট " +
    bn(mcqState.part + 1) +
    ": " +
    c.topics[mcqState.part]
  );
}
function mcqPickSubject(i) {
  mcqState.subj = i;
  mcqState.ch = -1;
  mcqState.part = -1;
  var s = mcqSubject();
  var picked = byId("mcqPickedBook");
  if (picked) picked.innerHTML = "বই: <b>" + s.title + "</b>";
  var bh = byId("mcqChapterBrowserHead");
  if (bh) bh.textContent = s.title + " — কোন অধ্যায়ের প্র্যাকটিস করবেন?";
  var cg = byId("mcqChapterGrid");
  if (cg) {
    var h = "";
    s.chapters.forEach(function (c, ci) {
      h +=
        '<button type="button" class="mcq-chap-card" data-mcq-ch="' +
        ci +
        '"><span class="cc-num">' +
        bn(ci + 1) +
        '</span><span class="cc-body"><b>' +
        c.name +
        "</b><small>" +
        bn(c.topics.length) +
        "টি পার্ট/টপিক • " +
        bn(mcqCount(ci, -1)) +
        "টি প্রশ্ন</small></span></button>";
    });
    cg.innerHTML = h;
    cg.querySelectorAll("[data-mcq-ch]").forEach(function (b) {
      b.addEventListener("click", function () {
        mcqPickChapter(parseInt(this.getAttribute("data-mcq-ch"), 10));
      });
    });
  }
  mcqShowStep(2);
}
function renderMcqTopicGrid() {
  var s = mcqSubject();
  if (!s || mcqState.ch < 0) return;
  var c = s.chapters[mcqState.ch];
  var ch = mcqState.ch;
  var tg = byId("mcqTopicGrid");
  if (!tg) return;
  function card(part, label, sub) {
    var total = mcqCount(ch, part),
      doneN = mcqSeenCount(ch, part);
    var h =
      '<div class="mcq-topic-card"><button type="button" class="mcq-topic-main" data-mcq-part="' +
      part +
      '">' +
      label +
      "<small>" +
      sub +
      "</small></button>";
    if (total > 0) {
      if (doneN >= total)
        h +=
          '<span class="mcq-topic-prog all">✓ সব ' +
          bn(total) +
          "টি প্রশ্নই করা হয়েছে</span>";
      else if (doneN > 0)
        h +=
          '<span class="mcq-topic-prog">✓ ' +
          bn(doneN) +
          "/" +
          bn(total) +
          "টি করা হয়েছে — বাকিগুলো আগে আসবে</span>";
      else
        h +=
          '<span class="mcq-topic-prog fresh">এখনো শুরু হয়নি — ' +
          bn(total) +
          "টি প্রশ্ন</span>";
      if (doneN > 0)
        h +=
          '<button type="button" class="mcq-reset-btn" data-mcq-reset="' +
          part +
          '">↺ নতুন করে শুরু করুন</button>';
    }
    return h + "</div>";
  }
  var h = card(
    -1,
    "<b>পুরো অধ্যায় একসাথে</b>",
    "সব পার্ট মিলিয়ে প্র্যাকটিস • " +
      bn(mcqCount(ch, -1)) +
      "টি প্রশ্ন — চাপ দিলেই শুরু",
  );
  c.topics.forEach(function (t, i) {
    var n = mcqCount(ch, i);
    h += card(
      i,
      '<span class="tp-num">পার্ট ' + bn(i + 1) + "</span><b>" + t + "</b>",
      n
        ? "শুধু এই পার্টের " + bn(n) + "টি প্রশ্ন — চাপ দিলেই শুরু"
        : "এই পার্টে এখনো প্রশ্ন যোগ হয়নি",
    );
  });
  tg.innerHTML = h;
  tg.querySelectorAll("[data-mcq-part]").forEach(function (b) {
    b.addEventListener("click", function () {
      mcqPickPart(parseInt(this.getAttribute("data-mcq-part"), 10));
    });
  });
  tg.querySelectorAll("[data-mcq-reset]").forEach(function (b) {
    b.addEventListener("click", function () {
      var keepCh = mcqState.ch,
        keepPart = mcqState.part;
      mcqState.part = parseInt(this.getAttribute("data-mcq-reset"), 10);
      mcqResetScope();
      mcqState.ch = keepCh;
      mcqState.part = keepPart;
      renderMcqTopicGrid();
      toast(
        "এই অংশের আগের হিসাব মোছা হয়েছে — এখন সব প্রশ্ন আবার প্রথম থেকে আসবে ✓",
      );
    });
  });
}
function mcqPickChapter(ch) {
  mcqState.ch = ch;
  mcqState.part = -1;
  var s = mcqSubject();
  var c = s.chapters[ch];
  var picked = byId("mcqPickedChapter");
  if (picked)
    picked.innerHTML =
      "বই: <b>" + s.title + "</b> › অধ্যায়: <b>" + c.name + "</b>";
  var th = byId("mcqTopicBrowserHead");
  if (th) th.textContent = c.name + " — কোন পার্ট / টপিকটি পড়েছেন?";
  var det = byId("mcqChapterDetail");
  if (det)
    det.innerHTML =
      '<div class="chap-detail" style="margin:0"><h4>' +
      c.name +
      "</h4><p>" +
      c.detail +
      "</p></div>";
  renderMcqTopicGrid();
  mcqShowStep(3);
}
function mcqPickPart(p) {
  mcqState.part = p;
  mcqStartPractice();
}
function mcqShuffle(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = arr[i];
    arr[i] = arr[j];
    arr[j] = t;
  }
  return arr;
}
function buildMcqSet() {
  var s = mcqSubject();
  var fresh = [],
    done = [];
  s.questions.forEach(function (q, qi) {
    if (
      (mcqState.ch === -1 || q.ch === mcqState.ch) &&
      (mcqState.part === -1 || q.part === mcqState.part)
    ) {
      if (mcqIsSeen(qi)) done.push(qi);
      else fresh.push(qi);
    }
  });
  /* আগে না-করা প্রশ্ন সবার আগে, প্র্যাকটিস করা প্রশ্ন সবার শেষে */
  mcqState.set = mcqShuffle(fresh).concat(mcqShuffle(done));
  mcqState.idx = 0;
  mcqState.right = 0;
  mcqState.wrong = 0;
  mcqState.answered = false;
}
function mcqStartPractice() {
  buildMcqSet();
  var s = mcqSubject();
  byId("mcqSubjectTitle").textContent = s.title + " — MCQ প্র্যাকটিস";
  byId("mcqSubjectMeta").textContent = mcqScopeLabel();
  var wt = byId("mcqWhereTitle");
  if (wt) wt.textContent = "প্র্যাকটিস চলছে — " + s.title;
  var ws = byId("mcqWhereSub");
  if (ws) ws.textContent = mcqScopeLabel();
  if (!mcqState.set.length) {
    mcqShowDone(true);
    return;
  }
  mcqShowStep(4);
  renderMcqQuestion();
}
function mcqExitPractice(finished) {
  mcqShowDone(!!finished);
}
function mcqShowDone(finished) {
  var body = byId("mcqDoneBody");
  if (!body) return;
  var s = mcqState.subj >= 0 ? mcqSubject() : null;
  var total = mcqState.right + mcqState.wrong;
  var scopeTxt = s ? mcqScopeLabel() : "";
  var html = "";
  if (!s || (!mcqState.set.length && total === 0)) {
    html =
      '<p class="bigscore" style="font-size:1.7rem">এই পার্টে এখনো প্রশ্ন যোগ হয়নি</p><p style="color:var(--ink2);max-width:30rem;margin:6px auto 16px">অন্য পার্ট বা পুরো অধ্যায় বেছে প্র্যাকটিস করুন — সেখানে প্রশ্ন পাওয়া যাবে।</p>';
  } else if (finished) {
    var pct = total ? Math.round((mcqState.right / total) * 100) : 0;
    var msg =
      pct >= 80
        ? "দারুণ! এই অংশে তোমার প্রস্তুতি খুব ভালো। এবার পরের পার্টে এগিয়ে যাও।"
        : pct >= 50
          ? "ভালো হচ্ছে — ভুল হওয়া প্রশ্নগুলোর পার্টটি আবার রিভিশন দিয়ে আবার চেষ্টা করো।"
          : "ভুলগুলোই এখন সবচেয়ে বড় শিক্ষক — এই পার্টের টপিকটি ক্লাসরুমে আবার পড়ে/দেখে তারপর আবার প্র্যাকটিস করো।";
    html =
      '<p style="color:var(--ink2);margin:0">' +
      (finished ? "সব প্রশ্ন শেষ!" : "") +
      " • " +
      scopeTxt +
      '</p><p class="bigscore">' +
      bn(mcqState.right) +
      "/" +
      bn(total) +
      " — " +
      bn(pct) +
      '%</p><p style="color:var(--ink2);max-width:30rem;margin:6px auto 4px">' +
      msg +
      "</p>";
  } else {
    html =
      '<p style="color:var(--ink2);margin:0">প্র্যাকটিস থেকে বের হয়েছেন • ' +
      scopeTxt +
      '</p><p class="bigscore">' +
      bn(total) +
      'টি প্রশ্ন করা হয়েছে</p><p style="color:var(--ink2);max-width:30rem;margin:6px auto 4px">সঠিক ' +
      bn(mcqState.right) +
      "টি, ভুল " +
      bn(mcqState.wrong) +
      "টি।</p>";
  }
  if (s && mcqState.set.length) {
    html +=
      '<div class="mcq-seen-note">✓ তুমি যেগুলো প্র্যাকটিস করলে, সেগুলো এই ব্রাউজারে <b>সংরক্ষণ করে রাখা হয়েছে</b> আর তালিকার <b>সবার শেষে</b> পাঠিয়ে দেওয়া হয়েছে — পেজ বন্ধ করে বা রিলোড করে আবার এলেও এই পার্টে <b>আগে না-করা নতুন প্রশ্নগুলোই প্রথমে</b> আসবে, আগের করা প্রশ্ন প্রথমে আসবে না।</div>';
  }
  html +=
    '<div class="mcq-actions" style="max-width:34rem;margin:18px auto 0">' +
    '<button class="btn btn-amber" type="button" id="mcqDoneAgain">↺ এই পার্টই আবার করুন (নতুন প্রশ্ন আগে)</button>' +
    '<button class="btn btn-teal" type="button" id="mcqDonePart">অন্য পার্ট বেছে নিন</button>' +
    '<button class="btn btn-ghost" type="button" id="mcqDoneBook">অন্য বই বেছে নিন</button>' +
    (s && mcqState.set.length && mcqSeenCountInScope() > 0
      ? '<button class="btn btn-ghost" type="button" id="mcqDoneReset" style="border-color:var(--red);color:var(--red)">↺ এই পার্টের হিসাব মুছে একদম নতুন করে শুরু করুন</button>'
      : "") +
    "</div>";
  body.innerHTML = html;
  var again = byId("mcqDoneAgain");
  if (again)
    again.addEventListener("click", function () {
      mcqStartPractice();
    });
  var rst = byId("mcqDoneReset");
  if (rst)
    rst.addEventListener("click", function () {
      mcqResetScope();
      mcqStartPractice();
      toast("এই পার্টের হিসাব মোছা হয়েছে — সব প্রশ্ন আবার প্রথম থেকে আসবে ✓");
    });
  var part = byId("mcqDonePart");
  if (part)
    part.addEventListener("click", function () {
      if (mcqState.ch >= 0) mcqPickChapter(mcqState.ch);
      else mcqShowStep(2);
    });
  var book = byId("mcqDoneBook");
  if (book)
    book.addEventListener("click", function () {
      mcqShowStep(1);
    });
  mcqShowStep(5);
}

function updateMcqScore() {
  byId("mcqQCount").textContent =
    "প্রশ্ন " +
    bn(Math.min(mcqState.idx + 1, mcqState.set.length)) +
    "/" +
    bn(mcqState.set.length);
  byId("mcqRight").textContent = "✓ সঠিক " + bn(mcqState.right);
  byId("mcqWrong").textContent = "✕ ভুল " + bn(mcqState.wrong);
  var doneCount = mcqState.right + mcqState.wrong;
  byId("mcqProgressFill").style.width =
    (mcqState.set.length ? (doneCount / mcqState.set.length) * 100 : 0) + "%";
}
function renderMcqQuestion() {
  var s = mcqSubject();
  if (!mcqState.set.length) {
    mcqShowDone(false);
    return;
  }
  if (mcqState.idx >= mcqState.set.length) {
    mcqExitPractice(true);
    return;
  }
  var q = s.questions[mcqState.set[mcqState.idx]];
  var chap = s.chapters[q.ch];
  mcqState.answered = false;
  byId("mcqChapterTag").textContent =
    "📖 " +
    chap.name +
    " • পার্ট " +
    bn(q.part + 1) +
    ": " +
    chap.topics[q.part];
  var srcTag = byId("mcqSrcTag");
  var si0 = mcqSrcInfo(q);
  if (srcTag) {
    if (si0) {
      srcTag.style.display = "";
      srcTag.className = "mcq-srcbadge " + si0.type;
      srcTag.textContent =
        si0.type === "board"
          ? "🏛️ বোর্ড প্রশ্ন • " + si0.label
          : "📝 " + si0.label;
    } else {
      srcTag.style.display = "none";
      srcTag.textContent = "";
    }
  }
  byId("mcqQuestion").textContent =
    "প্রশ্ন " + bn(mcqState.idx + 1) + ": " + q.q;
  var opts = byId("mcqOptions");
  opts.innerHTML = "";
  q.opts.forEach(function (opt, oi) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mcq-opt";
    b.innerHTML =
      '<span class="letter">' +
      MCQ_LETTERS[oi] +
      "</span><span>" +
      opt +
      '</span><span class="mark" aria-hidden="true"></span>';
    b.addEventListener("click", function () {
      answerMcq(oi);
    });
    opts.appendChild(b);
  });
  var fb = byId("mcqFeedback");
  fb.className = "mcq-feedback";
  fb.innerHTML = "";
  var next = byId("mcqNextBtn");
  next.disabled = true;
  next.textContent =
    mcqState.idx === mcqState.set.length - 1
      ? "ফলাফল দেখুন →"
      : "পরের প্রশ্ন →";
  updateMcqScore();
}

function answerMcq(chosen) {
  if (mcqState.answered) return;
  mcqState.answered = true;
  var s = mcqSubject();
  var q = s.questions[mcqState.set[mcqState.idx]];
  var chap = s.chapters[q.ch];
  var correct = chosen === q.ans;
  if (correct) mcqState.right++;
  else mcqState.wrong++;
  mcqMarkSeen(mcqState.set[mcqState.idx]);
  var btns = byId("mcqOptions").querySelectorAll(".mcq-opt");
  btns.forEach(function (b, oi) {
    b.disabled = true;
    if (oi === q.ans) {
      b.classList.add("correct");
      b.querySelector(".mark").textContent = "✓";
    } else if (oi === chosen) {
      b.classList.add("wrong");
      b.querySelector(".mark").textContent = "✕";
    }
  });
  var fb = byId("mcqFeedback");
  var verdict = correct
    ? '<div class="verdict good"><span class="xicon" style="background:var(--green)">✓</span><span>সঠিক উত্তর! খুব ভালো।</span></div>'
    : '<div class="verdict bad"><span class="xicon" style="background:var(--red)">✕</span><span>ভুল উত্তর — তুমি বেছে নিয়েছিলে “' +
      MCQ_LETTERS[chosen] +
      ") " +
      q.opts[chosen] +
      "”</span></div>";
  var partList = chap.topics
    .map(function (t, ti) {
      return (ti === q.part ? "★ " : "") + "পার্ট " + bn(ti + 1) + " — " + t;
    })
    .join(" • ");
  var si = mcqSrcInfo(q);
  var srcHtml = si
    ? '<div class="fb-sec"><h4>📌 প্রশ্নের উৎস</h4><p>এই প্রশ্নটি <b>' +
      (si.type === "board"
        ? "বিগত সালের বোর্ড প্রশ্ন — " + si.label
        : si.label) +
      "</b> থেকে নেওয়া হয়েছে। মূল প্রশ্নটি মিলিয়ে দেখতে চাইলে MCQ অংশের একদম নিচে “বোর্ড ও মডেল প্রশ্নের উৎস” তালিকায় দেওয়া লিংকে যান।</p></div>"
    : "";
  fb.innerHTML =
    verdict +
    '<div class="fb-sec"><h4>সঠিক উত্তর</h4><p><b>' +
    MCQ_LETTERS[q.ans] +
    ") " +
    q.opts[q.ans] +
    "</b></p></div>" +
    (correct
      ? ""
      : '<div class="fb-sec"><h4>কেন তোমার উত্তরটি ভুল হলো?</h4><p>' +
        q.why +
        "</p></div>") +
    '<div class="fb-sec theory"><h4>📚 তত্ত্বসহ ব্যাখ্যা</h4><p>' +
    q.theory +
    "</p></div>" +
    '<div class="fb-sec"><h4>এই প্রশ্নটি যেখান থেকে এসেছে — অধ্যায় ও পার্টের বিস্তারিত</h4><p><b>' +
    chap.name +
    "</b> • <b>পার্ট " +
    bn(q.part + 1) +
    ": " +
    chap.topics[q.part] +
    '</b></p><p style="margin-top:6px">' +
    chap.detail +
    '</p><p style="margin-top:6px"><b>এই অধ্যায়ের সব পার্ট:</b> ' +
    partList +
    ' (★ চিহ্নিতটাই এই প্রশ্নের পার্ট)</p><p style="margin-top:6px">ভুল হলে ঠিক এই পার্টটি — “' +
    chap.topics[q.part] +
    "” — “আমার ক্লাসরুমে” আবার পড়ে/দেখে নাও, তারপর ওপরে গিয়ে শুধু এই পার্টের প্র্যাকটিস আবার করো।</p></div>" +
    srcHtml;
  fb.classList.add("show");
  byId("mcqNextBtn").disabled = false;
  updateMcqScore();
}

/* ---------------- Wire up ---------------- */
document.addEventListener("DOMContentLoaded", function () {
  renderTabs();
  renderCourses();
  updateCart();
  selectCourse("acc1");
  /* MCQ Practice init — ধাপে ধাপে: বই → অধ্যায় → পার্ট → প্র্যাকটিস */
  if (byId("mcqSubjects")) {
    renderMcqSubjects();
    mcqShowStep(1, true);
    byId("mcqNextBtn").addEventListener("click", function () {
      mcqState.idx++;
      renderMcqQuestion();
      var qb = byId("mcqViewPractice");
      if (qb) qb.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    var exit1 = byId("mcqExitBtn");
    if (exit1)
      exit1.addEventListener("click", function () {
        mcqExitPractice(false);
      });
    var exit2 = byId("mcqExitBtn2");
    if (exit2)
      exit2.addEventListener("click", function () {
        mcqExitPractice(false);
      });
    var backB = byId("mcqBackToBook");
    if (backB)
      backB.addEventListener("click", function () {
        mcqShowStep(1);
      });
    var backC = byId("mcqBackToChapter");
    if (backC)
      backC.addEventListener("click", function () {
        mcqShowStep(2);
      });
  }
  /* নিচের মেনু বার — স্ক্রল অনুযায়ী বর্তমান অংশটি হাইলাইট থাকে */
  var bnav = byId("bottomNav");
  if (bnav) {
    var navLinks = bnav.querySelectorAll("a[data-nav]");
    var navOrder = ["top", "courses", "classroom", "mcq", "helpcenter"];
    var setActiveNav = function () {
      var y = window.scrollY + window.innerHeight * 0.35,
        cur = "top";
      navOrder.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y)
          cur = id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("on", a.getAttribute("data-nav") === cur);
      });
    };
    window.addEventListener("scroll", setActiveNav, { passive: true });
    setActiveNav();
  }
  byId("searchInput").addEventListener("input", renderCourses);
  byId("cartOpen").addEventListener("click", openCart);
  byId("cartClose").addEventListener("click", closeCart);
  byId("scrim").addEventListener("click", closeCart);
  byId("continueBtn").addEventListener("click", function () {
    closeCart();
    document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
  });
  byId("checkoutBtn").addEventListener("click", openCheckout);
  byId("bundleBtn").addEventListener("click", function () {
    if (isOwned(courseById("bundle"))) {
      toast("ফুল প্যাকেজটি ইতিমধ্যে কেনা আছে");
      return;
    }
    if (cart.indexOf("bundle") === -1) cart.push("bundle");
    updateCart();
    openCheckout();
  });
  document.querySelectorAll("[data-close-detail]").forEach(function (el) {
    el.addEventListener("click", closeDetail);
  });
  document.querySelectorAll("[data-close-pay]").forEach(function (el) {
    el.addEventListener("click", closePay);
  });
  bindCardButtons(document);
  byId("unlockBtn").addEventListener("click", function () {
    openDetail(cur.course);
  });

  var toggle = function () {
    if (cur.course == null) {
      toast("আগে একটি লেসন বেছে নিন");
      return;
    }
    cur.playing ? pausePlay() : startPlay();
  };
  byId("bigPlay").addEventListener("click", toggle);
  byId("playBtn").addEventListener("click", toggle);
  byId("speedBtn").addEventListener("click", function () {
    cur.speed = cur.speed >= 2 ? 0.5 : cur.speed * 2;
    if (cur.speed === 0.5 && arguments) {
    }
    this.textContent = (cur.speed + "x")
      .replace("0.5", "০.৫")
      .replace("1x", "1x");
    this.textContent = cur.speed + "x";
  });
  byId("fsBtn").addEventListener("click", function () {
    var p = byId("player");
    if (p.requestFullscreen) p.requestFullscreen();
  });
  byId("progressBar").addEventListener("click", function (e) {
    var r = this.getBoundingClientRect();
    var p = (e.clientX - r.left) / r.width;
    cur.t = Math.floor(cur.dur * Math.min(1, Math.max(0, p)));
    updateProgress();
  });
  byId("doneBtn").addEventListener("click", function () {
    if (cur.course == null) return;
    markDone();
    toast("“দেখা শেষ” হিসেবে রাখা হয়েছে ✓");
  });
  byId("nextBtn").addEventListener("click", function () {
    var c = courseById(cur.course);
    var flat = flatLessons(c);
    var n = cur.flatIndex + 1;
    if (n >= flat.length) {
      toast("এটি এই কোর্সের শেষ লেসন");
      return;
    }
    if (!canPlay(c, flat[n].lesson)) {
      toast("পরের লেসনটি লক করা — কোর্সটি কিনলে দেখা যাবে");
      return;
    }
    loadLesson(n, true);
  });
  byId("noteBtn").addEventListener("click", function () {
    if (cur.course == null) {
      toast("আগে একটি লেসন বেছে নিন");
      return;
    }
    var c = courseById(cur.course);
    var flat = flatLessons(c);
    var f = flat[cur.flatIndex];
    var text =
      c.title +
      "\n" +
      f.chap +
      "\nলেসন: " +
      f.lesson.title +
      "\nশিক্ষক: Commerce Library শিক্ষক টিম\n\nএই লেসনের মূল পয়েন্ট:\n১. অধ্যায়ের মৌল ধারণা ও সংজ্ঞা ভালো করে বুঝে নিন।\n২. ভিডিওতে করা প্রতিটি অঙ্ক/উদাহরণ নিজে খাতায় করে মিলিয়ে দেখুন।\n৩. বোর্ড প্রশ্নের ধরন অনুযায়ী সৃজনশীল অনুশীলন করুন।\n৪. বুঝতে অসুবিধা হলে লেসনটি আবার দেখুন — যতবার খুশি দেখা যাবে।\n";
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lesson-note.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
    }, 2000);
    toast("নোট ডাউনলোড হচ্ছে…");
  });
  /* ---------- Help Center ---------- */
  var HELP_ANSWERS = {
    buy: "<b>কোর্স কেনার নিয়ম:</b> কোর্সের তালিকা থেকে পছন্দের কোর্সে “কিনুন” চাপ দিন → 01884525717 নম্বরে বিকাশ / নগদ / রকেটে Send Money করুন → চেকআউটে নাম, মোবাইল ও TrxID দিন। নিশ্চিত করলেই কোর্সটি “আমার ক্লাসরুমে” আনলক হয়ে যাবে।",
    pay: "<b>পেমেন্টের পর আনলক না হলে:</b> TrxID ঠিকমতো দিয়েছেন কিনা দেখুন। তারপরও সমস্যা হলে আপনার নাম, মোবাইল নম্বর ও TrxID লিখে WhatsApp-এ পাঠান অথবা 01867685695 নম্বরে কল করুন — যাচাই করে আনলক করে দেওয়া হবে।",
    video:
      "<b>ভিডিও না চললে:</b> পেজটি একবার রিফ্রেশ করুন, অন্য ব্রাউজার (Chrome) দিয়ে চেষ্টা করুন এবং ইন্টারনেট সংযোগ পরীক্ষা করুন। কেনা কোর্সের লেসন ক্লাসরুমে আনলক থাকে; ফ্রি প্রিভিউ ছাড়া বাকি লেসন দেখতে কোর্সটি কিনতে হবে। তবু না চললে WhatsApp-এ স্ক্রিনশট পাঠান।",
    price:
      "<b>ফুল প্যাকেজ:</b> সব বিষয় আলাদা কিনলে মোট ফি ৳১৫,২০০ — ডিসকাউন্ট দিয়ে ফুল প্যাকেজের এককালীন ফি ৳১২,২০০ (সাশ্রয় ৳৩,০০০, ২০% ছাড়)। সব বিষয় (হিসাববিজ্ঞান, ফিন্যান্স, ব্যবসায় সংগঠন, অর্থনীতি ও বিপণন — ১ম ও ২য় পত্র) একসাথে পাবেন। একবার কিনলেই HSC পরীক্ষা পর্যন্ত সব লেসন দেখা যাবে।",
  };
  var topicAnswer = byId("topicAnswer");
  document.querySelectorAll("[data-topic]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = this.getAttribute("data-topic");
      if (topicAnswer) {
        topicAnswer.innerHTML = HELP_ANSWERS[key] || "";
        topicAnswer.classList.add("show");
      }
    });
  });
  function waLink(text) {
    return "https://wa.me/8801867685695?text=" + encodeURIComponent(text);
  }
  var helpForm = byId("helpForm");
  if (helpForm)
    helpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = byId("hName").value.trim();
      var phone = byId("hPhone").value.replace(/[\s-]/g, "");
      var topic = byId("hTopic").value;
      var msg = byId("hMsg").value.trim();
      var ok = true;
      byId("ehName").style.display = name.length >= 3 ? "none" : "block";
      if (name.length < 3) ok = false;
      var phoneOk = /^01[3-9]\d{8}$/.test(phone);
      byId("ehPhone").style.display = phoneOk ? "none" : "block";
      if (!phoneOk) ok = false;
      byId("ehMsg").style.display = msg.length >= 8 ? "none" : "block";
      if (msg.length < 8) ok = false;
      if (!ok) return;
      var text =
        "আসসালামু আলাইকুম স্যার, আমি " +
        name +
        "।\nবিষয়: " +
        topic +
        "\nমোবাইল: " +
        phone +
        "\nমেসেজ: " +
        msg;
      window.open(waLink(text), "_blank");
      toast("WhatsApp খুলছে — সেখানে Send চাপলেই মেসেজ পৌঁছে যাবে");
    });

  /* ---------- Floating chat ---------- */
  var chatPanel = byId("chatPanel"),
    chatMsgs = byId("chatMsgs"),
    chatFab = byId("helpFab");
  var chatOpened = false;
  function addMsg(text, who, waText) {
    if (!chatMsgs) return;
    var d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    if (waText) {
      var a = document.createElement("a");
      a.className = "wa-link";
      a.target = "_blank";
      a.rel = "noopener";
      a.href = waLink(waText);
      a.textContent = "WhatsApp-এ এই মেসেজটি পাঠান";
      d.appendChild(document.createElement("br"));
      d.appendChild(a);
    }
    chatMsgs.appendChild(d);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  }
  function botAnswer(keyOrText) {
    var map = {
      buy: "কোর্স কিনতে: তালিকা থেকে কোর্স বেছে “কিনুন” চাপ দিন, 01884525717 নম্বরে বিকাশ/নগদ/রকেটে Send Money করে TrxID দিন। তাহলেই ক্লাসরুমে আনলক হবে। কোন ধাপে আটকে গেছেন, লিখে জানান।",
      pay: "পেমেন্টের পর আনলক না হলে আপনার নাম, মোবাইল নম্বর ও TrxID পাঠান — যাচাই করে ঠিক করে দেওয়া হবে। দ্রুত সমাধানের জন্য WhatsApp-এ TrxID-র স্ক্রিনশট পাঠাতে পারেন।",
      video:
        "ভিডিও না চললে পেজ রিফ্রেশ করে Chrome ব্রাউজারে আবার চেষ্টা করুন। কেনা কোর্স ছাড়া শুধু প্রথম লেসন ফ্রি প্রিভিউ দেখা যায়। তবু সমস্যা থাকলে কোন কোর্সের কোন লেসন, তা লিখুন।",
      price:
        "ফুল প্যাকেজে ডিসকাউন্ট চলছে — আলাদা কিনলে মোট ৳১৫,২০০, ডিসকাউন্ট দিয়ে ফুল প্যাকেজ মাত্র ৳১২,২০০ (৳৩,০০০ সাশ্রয়)। সব বিষয় একসাথে, HSC পরীক্ষা পর্যন্ত অ্যাক্সেস। আলাদা বিষয়ের কোর্সের ফি কোর্স কার্ডেই দেওয়া আছে।",
    };
    return map[keyOrText] || null;
  }
  function openChat() {
    if (!chatPanel) return;
    chatPanel.classList.add("show");
    if (chatFab) chatFab.setAttribute("aria-expanded", "true");
    if (!chatOpened) {
      chatOpened = true;
      addMsg(
        "আসসালামু আলাইকুম! Commerce Library হেল্প সেন্টারে স্বাগতম। আমি আপনাকে সাধারণ প্রশ্নের উত্তর দিতে পারি। সরাসরি স্যারের সাথে কথা বলতে চাইলে নিচের WhatsApp বা কল বোতাম ব্যবহার করুন — অথবা আপনার প্রশ্নটি এখানে লিখুন।",
        "bot",
      );
    }
    var inp = byId("chatText");
    if (inp)
      setTimeout(function () {
        inp.focus();
      }, 80);
  }
  function closeChat() {
    if (!chatPanel) return;
    chatPanel.classList.remove("show");
    if (chatFab) chatFab.setAttribute("aria-expanded", "false");
  }
  if (chatFab)
    chatFab.addEventListener("click", function () {
      chatPanel.classList.contains("show") ? closeChat() : openChat();
    });
  var chatCloseBtn = byId("chatClose");
  if (chatCloseBtn) chatCloseBtn.addEventListener("click", closeChat);
  document.querySelectorAll("[data-open-chat]").forEach(function (b) {
    b.addEventListener("click", openChat);
  });
  document.querySelectorAll("[data-chip]").forEach(function (b) {
    b.addEventListener("click", function () {
      var key = this.getAttribute("data-chip");
      addMsg(this.textContent, "user");
      var ans = botAnswer(key);
      setTimeout(function () {
        addMsg(
          ans,
          "bot",
          "আসসালামু আলাইকুম স্যার, আমার সাহায্য দরকার। বিষয়: " + b.textContent,
        );
      }, 250);
    });
  });
  var chatForm = byId("chatForm");
  if (chatForm)
    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = byId("chatText");
      var text = inp.value.trim();
      if (!text) return;
      addMsg(text, "user");
      inp.value = "";
      var lower = text.toLowerCase();
      var key = null;
      if (
        text.indexOf("কিন") > -1 ||
        lower.indexOf("buy") > -1 ||
        text.indexOf("ভর্তি") > -1
      )
        key = "buy";
      else if (
        text.indexOf("পেমেন্ট") > -1 ||
        text.indexOf("Trx") > -1 ||
        text.indexOf("বিকাশ") > -1 ||
        text.indexOf("টাকা") > -1
      )
        key = "pay";
      else if (
        text.indexOf("ভিডিও") > -1 ||
        text.indexOf("চলছে না") > -1 ||
        lower.indexOf("video") > -1
      )
        key = "video";
      else if (
        text.indexOf("ফি") > -1 ||
        text.indexOf("দাম") > -1 ||
        text.indexOf("প্যাকেজ") > -1
      )
        key = "price";
      setTimeout(function () {
        if (key)
          addMsg(botAnswer(key), "bot", "আসসালামু আলাইকুম স্যার, " + text);
        else
          addMsg(
            "ধন্যবাদ, আপনার মেসেজটি পেয়েছি। এই প্রশ্নের সঠিক উত্তরের জন্য সরাসরি স্যারের সাথে কথা বলাই ভালো হবে — নিচের বোতামে চাপ দিলে আপনার লেখা মেসেজটি WhatsApp-এ পাঠাতে পারবেন, অথবা 01867685695 নম্বরে কল করুন।",
            "bot",
            "আসসালামু আলাইকুম স্যার, " + text,
          );
      }, 300);
    });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeCart();
      closeDetail();
      closePay();
      closeChat();
    }
  });
});
