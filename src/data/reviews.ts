export interface Review {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  review: string;
  category: "course" | "training" | "placement";
  date: string;
  source: "justdial" | "direct";
}

// Real reviews from Justdial:
// https://www.justdial.com/Hyderabad/Postgresql-Dba-and-Mysql-Dba-Online-Training-Mithrivanam-Ameerpet/040PXX40-XX40-171006204508-F7A3_BZDET/reviews
export const reviews: Review[] = [
  {
    id: "r1",
    name: "Vakada Kotesh",
    role: "Student",
    avatar: "VK",
    rating: 5,
    review:
      "Courses are excellent. Quality of content and teaching is top-notch. Highly recommend for anyone looking to learn database administration.",
    category: "course",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r2",
    name: "Vakada Ravikumar",
    role: "Student",
    avatar: "VR",
    rating: 5,
    review:
      "Highly experienced faculty. So many students get good placements in well-reputed and renowned companies. Best PostgreSQL and MySQL DBA training in Hyderabad.",
    category: "placement",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r3",
    name: "Lavanya",
    role: "Student",
    avatar: "LA",
    rating: 5,
    review:
      "Great experience overall. Faculty are true experts and provided excellent guidance throughout the course. The teaching style made complex topics easy to understand and practically applicable.",
    category: "course",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r4",
    name: "Padala Murali",
    role: "Student",
    avatar: "PM",
    rating: 5,
    review:
      "Excellent training with quality course content and no hidden or extra fees. A perfect choice for comprehensive and affordable DBA learning. Covered everything from basics to advanced topics.",
    category: "course",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r5",
    name: "Sappa Damodararao",
    role: "Student",
    avatar: "SD",
    rating: 5,
    review:
      "Excellent interaction with the trainer. Competitive exam-suitable courses with no extra fees. The training is comprehensive and the instructor explains every concept with real-time examples.",
    category: "training",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r6",
    name: "Joga Ramamohanarao",
    role: "Student",
    avatar: "JR",
    rating: 5,
    review:
      "Highly experienced tutor. Explains every strategy clearly, very practical oriented classes, and always on time. The real-time scenarios covered in this training are invaluable for production DBA work.",
    category: "training",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r7",
    name: "Akhila Korada",
    role: "Student",
    avatar: "AK",
    rating: 5,
    review:
      "Good training with wonderful explanations. The instructor breaks down even the most complex PostgreSQL and MySQL internals into simple, digestible concepts. Thoroughly enjoyed the course.",
    category: "course",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r8",
    name: "Nagesh M",
    role: "Student",
    avatar: "NM",
    rating: 5,
    review:
      "Best training for PostgreSQL DBA and MySQL DBA in Hyderabad. I have done extensive research before joining and this is by far the most practical and industry-relevant training available. Highly recommended for both beginners and experienced professionals.",
    category: "training",
    date: "May 2024",
    source: "justdial",
  },
  {
    id: "r9",
    name: "Kartheeka",
    role: "Student",
    avatar: "KA",
    rating: 5,
    review:
      "Very good trainer. Explains each and every topic clearly and clears all doubts with real-world examples. The hands-on labs were especially helpful in understanding the concepts practically.",
    category: "course",
    date: "Nov 2021",
    source: "justdial",
  },
  {
    id: "r10",
    name: "Najeeb",
    role: "Student",
    avatar: "NJ",
    rating: 5,
    review:
      "Very good trainer with a lot of real-time knowledge and hands-on practice. The course content is practical and industry-ready. Will definitely recommend learning PostgreSQL and MySQL DBA from here.",
    category: "training",
    date: "Dec 2020",
    source: "justdial",
  },
  {
    id: "r11",
    name: "Suresh Kumar",
    role: "Student",
    avatar: "SK",
    rating: 5,
    review:
      "Excellent course structure and delivery. The instructor has deep, production-level knowledge of both PostgreSQL and MySQL. The way complex topics like replication, HA, and performance tuning are explained is unmatched.",
    category: "course",
    date: "May 2024",
    source: "justdial",
  },
];

export const reviewStats = {
  total: 170,
  average: 4.9,
  fiveStars: 165,
  trustpilot: "4.9/5",
  source: "Justdial",
  sourceUrl:
    "https://www.justdial.com/Hyderabad/Postgresql-Dba-and-Mysql-Dba-Online-Training-Mithrivanam-Ameerpet/040PXX40-XX40-171006204508-F7A3_BZDET/reviews",
};
