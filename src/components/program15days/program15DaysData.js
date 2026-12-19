import { students, syllabusGroups } from "../program21days/program21DaysData";

export { students, syllabusGroups };
export const crashCourseRegularFee = 5500;
export const crashCourseFee = 2800;
export const crashCourseDiscountPercent = Math.round(
  ((crashCourseRegularFee - crashCourseFee) / crashCourseRegularFee) * 100,
);

export const faqs = [
  {
    q: "১৫ দিনের মধ্যে কি Duolingo English Test-এর প্রস্তুতি সম্ভব?",
    a: "হ্যাঁ, অবশ্যই। এটি একটি ইনটেনসিভ ক্র্যাশ কোর্স, যেখানে অল্প সময়ের মধ্যে সবচেয়ে গুরুত্বপূর্ণ topic এবং strategy গুলো কভার করা হয়। ৫ বছরের experience এবং ৫,০০০+ student-এর trust নিয়ে এই কোর্সে ১১০-১৪০ score target করা সম্ভব।",
  },
  {
    q: "কোর্সে কয়টি ক্লাস হবে?",
    a: "১৫ দিনের মধ্যে মোট ১০টি ক্লাস অনুষ্ঠিত হবে। 💻 Online live classes (Google Meet / Zoom) | 🕘 ক্লাস টাইম রাত ৯:০০টা | 📅 সময়সূচী WhatsApp গ্রুপে জানানো হবে।",
  },
  {
    q: "কোর্স ফি কত এবং কবে থেকে ক্লাস শুরু হবে?",
    a: `কোর্স ফি ৳${crashCourseFee.toLocaleString("bn-BD")} (নিয়মিত ফি ৳${crashCourseRegularFee.toLocaleString("bn-BD")})। প্রতি মাসের ৬, ১৩, ২১ এবং ২৯ তারিখে (রাত ৯:০০ টায়) নতুন ব্যাচ শুরু হয়। ঠিক পরবর্তী ব্যাচের তারিখ এই পেজের উপরে countdown-এ দেখতে পাবেন। Seats limited, তাই তাড়াতাড়ি enroll করার পরামর্শ দেওয়া হচ্ছে।`,
  },
  {
    q: "কোর্সে কী কী করানো হবে?",
    a: "আমাদের কোর্সটি তৈরি করা হয়েছে গত ৫ বছরের real Duolingo English Test প্রশ্ন বিশ্লেষণের ভিত্তিতে।📚 Organized preparation materials from real test।👨‍🏫 Expert & trained teacher panel দ্বারা guidance।🎯 আসল পরীক্ষার আগে ৫টি real test experience করানো হবে।💡 Score-boosting tips & tricks।",
  },
  {
    q: "এই কোর্সটি কি beginners-দের জন্য suitable?",
    a: "হ্যাঁ। যাদের হাতে সময় কম কিন্তু দ্রুত এবং organized ভাবে প্রস্তুতি নিতে চান, তাদের জন্য এই ১৫ দিনের ক্র্যাশ কোর্সটি বিশেষভাবে উপযোগী। প্রয়োজনে extra support session-এরও ব্যবস্থা আছে।",
  },
  {
    q: "স্পিকিং এবং রাইটিং practice করানো হবে কি?",
    a: "হ্যাঁ। speaking এবং writing-এর জন্য আলাদা practical guideline, answer structure, technique, real sample discussion এবং score-improving practice করানো হবে।",
  },
  {
    q: "রেগুলার (১ মাসের) ব্যাচের অপশন আছে কি?",
    a: "হ্যাঁ, যারা একটু বেশি সময় নিয়ে গুছিয়ে প্রস্তুতি নিতে চান তাদের জন্য regular ১ মাসের ব্যাচও available আছে। বিস্তারিত জানতে কল করুন: 01300 153 200",
  },
];
