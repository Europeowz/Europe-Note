export interface Course {
  id: string;
  name: string;
  teacher?: string;
  location: string;
  dayOfWeek: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  startPeriod: number;
  endPeriod: number;
  weeks: string;
  color?: string;
}

export const semesterInfo = {
  year: "2025-2026",
  semester: "第二学期",
  school: "天津理工大学",
  department: "计算机科学与技术",
};

// Colors for course type differentiation
export const courseColors = [
  "bg-blue-100 text-blue-800 border-blue-200",
  "bg-green-100 text-green-800 border-green-200",
  "bg-purple-100 text-purple-800 border-purple-200",
  "bg-orange-100 text-orange-800 border-orange-200",
  "bg-pink-100 text-pink-800 border-pink-200",
  "bg-teal-100 text-teal-800 border-teal-200",
  "bg-red-100 text-red-800 border-red-200",
  "bg-indigo-100 text-indigo-800 border-indigo-200",
];

// Placeholder schedule - user can edit these with their actual courses
export const courses: Course[] = [
  {
    id: "c1",
    name: "数据结构",
    teacher: "---",
    location: "教学楼A-101",
    dayOfWeek: 1,
    startPeriod: 1,
    endPeriod: 2,
    weeks: "1-16",
  },
  {
    id: "c2",
    name: "操作系统",
    teacher: "---",
    location: "教学楼B-203",
    dayOfWeek: 1,
    startPeriod: 3,
    endPeriod: 4,
    weeks: "1-16",
  },
  {
    id: "c3",
    name: "计算机网络",
    teacher: "---",
    location: "实验楼C-305",
    dayOfWeek: 2,
    startPeriod: 1,
    endPeriod: 2,
    weeks: "1-16",
  },
  {
    id: "c4",
    name: "概率论与数理统计",
    teacher: "---",
    location: "教学楼A-205",
    dayOfWeek: 2,
    startPeriod: 5,
    endPeriod: 6,
    weeks: "1-16",
  },
  {
    id: "c5",
    name: "数据库原理",
    teacher: "---",
    location: "教学楼B-101",
    dayOfWeek: 3,
    startPeriod: 1,
    endPeriod: 2,
    weeks: "1-16",
  },
  {
    id: "c6",
    name: "软件工程",
    teacher: "---",
    location: "教学楼A-303",
    dayOfWeek: 3,
    startPeriod: 3,
    endPeriod: 4,
    weeks: "1-16",
  },
  {
    id: "c7",
    name: "大学英语",
    teacher: "---",
    location: "外语楼-201",
    dayOfWeek: 4,
    startPeriod: 1,
    endPeriod: 2,
    weeks: "1-16",
  },
  {
    id: "c8",
    name: "体育",
    teacher: "---",
    location: "体育馆",
    dayOfWeek: 4,
    startPeriod: 5,
    endPeriod: 6,
    weeks: "1-16",
  },
  {
    id: "c9",
    name: "线性代数",
    teacher: "---",
    location: "教学楼B-102",
    dayOfWeek: 5,
    startPeriod: 1,
    endPeriod: 2,
    weeks: "1-16",
  },
  {
    id: "c10",
    name: "Python程序设计",
    teacher: "---",
    location: "实验楼D-405",
    dayOfWeek: 5,
    startPeriod: 3,
    endPeriod: 4,
    weeks: "1-16",
  },
];

export const dayLabels = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

export const periodLabels = [
  "第1节\n08:00-08:45",
  "第2节\n08:55-09:40",
  "第3节\n10:00-10:45",
  "第4节\n10:55-11:40",
  "第5节\n14:00-14:45",
  "第6节\n14:55-15:40",
  "第7节\n16:00-16:45",
  "第8节\n16:55-17:40",
  "第9节\n18:30-19:15",
  "第10节\n19:25-20:10",
  "第11节\n20:20-21:05",
  "第12节\n21:15-22:00",
];
