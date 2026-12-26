import {
  Day1Explorer,
  Day1Portal,
  Day1StudentImage,
} from "../missions/day1/Day1Components";
import { Day2Interactive, Day2Original } from "../missions/day2/Day2Props";
import {
  Day3ActionButtons,
  Day3ChildrenCard,
  Day3Notes,
} from "../missions/day3/Day3ChildrenButtons";
import { Day4RouterDemo } from "../missions/day4/Day4Navigation";
import {
  Day5NavigateDemo,
  Day5Placeholders,
} from "../missions/day5/Day5Navigate";
import { Day6Counter, Day6HideShow } from "../missions/day6/Day6UseState";
import {
  Day7ArrayPractice,
  Day7FruitManagement,
  Day7NumberManagement,
  Day7RoutesMap,
} from "../missions/day7/Day7Arrays";
import { Day8FormFruit } from "../missions/day8/Day8FormFruit";
import { Day9GridCrud } from "../missions/day9/Day9GridCrud";
import {
  Day10OriginalCrud,
  Day10SearchFilter,
} from "../missions/day10/Day10TaskCrud";
import {
  Day11AuthConsole,
  Day11OriginalLogin,
} from "../missions/day11/Day11LoginAuth";

export const CATEGORIES = [
  "All",
  "Components",
  "Props",
  "Routing",
  "State & Hooks",
  "State & Arrays",
  "Forms & CRUD",
  "Auth & Forms",
];

export const MISSIONS = [
  {
    id: "day-1",
    number: "M-01",
    day: "DAY 1",
    folder: "DAY1/componantsprocess",
    title: "Components Architecture",
    category: "Components",
    difficulty: "Beginner",
    xp: 100,
    question:
      "Split a Student Portal UI into modular React functional components (Navbar, Welcome, Studentprofile, Footer) and display a local image asset.",
    description:
      "Covers building reusable JSX components, composing them inside App.jsx, and importing local assets from src/assets/images/.",
    subTasks: [
      {
        id: "portal",
        label: "Student Portal",
        subtitle: "Navbar + Welcome + Studentprofile + Footer",
        Component: Day1Portal,
      },
      {
        id: "student-img",
        label: "Student Image Asset",
        subtitle: "Local image import (image1.jpg)",
        Component: Day1StudentImage,
      },
      {
        id: "explorer",
        label: "Component Explorer",
        subtitle: "Inspect each component individually",
        Component: Day1Explorer,
      },
    ],
  },
  {
    id: "day-2",
    number: "M-02",
    day: "DAY 2",
    folder: "DAY2/propsprocessing",
    title: "Props Processing",
    category: "Props",
    difficulty: "Beginner",
    xp: 120,
    question:
      "Pass custom props into <Home work=... /> and <Fooder process=... /> nested inside a reusable <Box> container using children.",
    description:
      "Demonstrates unidirectional data flow via React props alongside wrapper composition with {children}.",
    subTasks: [
      {
        id: "interactive",
        label: "Live Props Playground",
        subtitle: "Edit work & process props in real time",
        Component: Day2Interactive,
      },
      {
        id: "original",
        label: "Original Output",
        subtitle: "Exact DAY2 rendered layout",
        Component: Day2Original,
      },
    ],
  },
  {
    id: "day-3",
    number: "M-03",
    day: "DAY 3",
    folder: "DAY3/Task1 + Task2 + REACTQUES.pdf",
    title: "Children Props & Buttons",
    category: "Props",
    difficulty: "Intermediate",
    xp: 160,
    question:
      "Build a <Card> wrapper for student details & timing (Task 1), variant-styled <Actionbutton> controls (Task 2), and review core React theory notes.",
    description:
      "Combines both DAY3 sub-tasks plus interactive flashcards digitized directly from your handwritten REACTQUES.pdf notes.",
    subTasks: [
      {
        id: "task-1",
        label: "Task 1: Card Children",
        subtitle: "childrenpropsprocess — Studentdetail & Timing",
        Component: Day3ChildrenCard,
      },
      {
        id: "task-2",
        label: "Task 2: Action Buttons",
        subtitle: "buttonprocess — primary Save & danger Delete",
        Component: Day3ActionButtons,
      },
      {
        id: "notes",
        label: "React Notes (PDF)",
        subtitle: "History, JSX, Virtual DOM & Components",
        Component: Day3Notes,
      },
    ],
  },
  {
    id: "day-4",
    number: "M-04",
    day: "DAY 4",
    folder: "DAY4/navigationprocess",
    title: "React Router Navigation",
    category: "Routing",
    difficulty: "Intermediate",
    xp: 180,
    question:
      "Create a multi-page navigation bar linking Home, About, Contact, and Student views using react-router-dom <Link>, <Routes>, and <Route>.",
    description:
      "Runs inside an isolated MemoryRouter so you can click real React Router links without disrupting the main Mission Control route.",
    subTasks: [
      {
        id: "router-portal",
        label: "Multi-Page Portal",
        subtitle: "Home, About, Contact & Student routes",
        Component: Day4RouterDemo,
      },
    ],
  },
  {
    id: "day-5",
    number: "M-05",
    day: "DAY 5",
    folder: "DAY5/navigateprocess",
    title: "Programmatic Navigation",
    category: "Routing",
    difficulty: "Intermediate",
    xp: 180,
    question:
      "Navigate between Home and Products pages programmatically with useNavigate(), including going back one history step via navigate(-1).",
    description:
      "Includes live route call logging plus an inventory of the placeholder Datas and Productlist files in DAY5.",
    subTasks: [
      {
        id: "use-navigate",
        label: "useNavigate Flow",
        subtitle: "Forward to /Products and back (-1)",
        Component: Day5NavigateDemo,
      },
      {
        id: "placeholders",
        label: "Scaffold Files",
        subtitle: "Datas.jsx & empty Productlist.jsx",
        Component: Day5Placeholders,
      },
    ],
  },
  {
    id: "day-6",
    number: "M-06",
    day: "DAY 6",
    folder: "DAY6/Task1 + Task2",
    title: "useState Counter & Password",
    category: "State & Hooks",
    difficulty: "Beginner",
    xp: 150,
    question:
      "Manage numeric counter state (Increment, Decrement, Reset) in Task 1 and boolean visibility state for a Show/Hide password control in Task 2.",
    description:
      "Fundamental React state hook practice with live state transition history and dual password preview modes.",
    subTasks: [
      {
        id: "task-1-counter",
        label: "Task 1: Counter",
        subtitle: "usestateprocess — Increment, Decrement & Reset",
        Component: Day6Counter,
      },
      {
        id: "task-2-password",
        label: "Task 2: Hide / Show",
        subtitle: "hideshowprocess — Boolean password toggle",
        Component: Day6HideShow,
      },
    ],
  },
  {
    id: "day-7",
    number: "M-07",
    day: "DAY 7",
    folder: "DAY7/PRACTICE + TASK",
    title: "Array & Fruit/Number Mgmt",
    category: "State & Arrays",
    difficulty: "Intermediate",
    xp: 220,
    question:
      "Perform immutable array operations (spread add, .map update, .filter delete, .reduce sum) across Tech Stack Practice, Fruit Management, and Number Management.",
    description:
      "Includes both DAY7/PRACTICE and DAY7/TASK working apps with original typos fixed, plus a status map of all 9 routes referenced in DAY7's Navbar.",
    subTasks: [
      {
        id: "fruit-mgmt",
        label: "Fruit Management",
        subtitle: "Add Orange, Update index 1, Delete index 1",
        Component: Day7FruitManagement,
      },
      {
        id: "number-mgmt",
        label: "Number Management",
        subtitle: "Add 60, +10, 20→100, Delete Even & Sum",
        Component: Day7NumberManagement,
      },
      {
        id: "array-practice",
        label: "Array Practice",
        subtitle: "Tech stack ['React','Node','Js'] ops",
        Component: Day7ArrayPractice,
      },
      {
        id: "routes-map",
        label: "Navbar Route Status",
        subtitle: "All 9 routes listed in DAY7",
        Component: Day7RoutesMap,
      },
    ],
  },
  {
    id: "day-8",
    number: "M-08",
    day: "DAY 8",
    folder: "DAY8/formhandlingprocess",
    title: "Form Handling (Fruit CRUD)",
    category: "Forms & CRUD",
    difficulty: "Intermediate",
    xp: 200,
    question:
      "Build a controlled text input that adds fruits to state, loads any row back into the input for editing, updates in place, or deletes it.",
    description:
      "Switches dynamically between Add Fruit and Update Fruit modes based on whether editID is null.",
    subTasks: [
      {
        id: "fruit-crud",
        label: "Controlled Fruit CRUD",
        subtitle: "Add, Edit, Update & Delete workflow",
        Component: Day8FormFruit,
      },
    ],
  },
  {
    id: "day-9",
    number: "M-09",
    day: "DAY 9",
    folder: "DAY9/gridoperationprocess",
    title: "User Grid CRUD Operations",
    category: "Forms & CRUD",
    difficulty: "Advanced",
    xp: 240,
    question:
      "Manage a multi-field object form (username, userage, useremail) using computed property names [e.target.name] with full card grid Add, Edit, Update, and Delete.",
    description:
      "Shows 'Data Not Found' when empty and updates cards seamlessly with inline feedback instead of blocking alert dialogs.",
    subTasks: [
      {
        id: "grid-crud",
        label: "User List Grid CRUD",
        subtitle: "Multi-field form + dynamic card grid",
        Component: Day9GridCrud,
      },
    ],
  },
  {
    id: "day-10",
    number: "M-10",
    day: "DAY 10",
    folder: "DAY10/crudprocess",
    title: "Task CRUD & Search Filter",
    category: "Forms & CRUD",
    difficulty: "Advanced",
    xp: 240,
    question:
      "Create user tasks tagged with unique Date.now() IDs and explore real-time search & age-group filtering across stored records.",
    description:
      "Pairs the original DAY10 Add Task form with an interactive Search & Filter console.",
    subTasks: [
      {
        id: "original-crud",
        label: "Add Task (Date.now ID)",
        subtitle: "Exact DAY10 form submission flow",
        Component: Day10OriginalCrud,
      },
      {
        id: "search-filter",
        label: "Search & Filter",
        subtitle: "Live query + age filter pills",
        Component: Day10SearchFilter,
      },
    ],
  },
  {
    id: "day-11",
    number: "M-11",
    day: "DAY 11",
    folder: "DAY11/loginprocess",
    title: "Login Authentication Flow",
    category: "Auth & Forms",
    difficulty: "Advanced",
    xp: 260,
    question:
      "Capture Name, Email, and Password inputs with controlled state, reveal submitted credentials on demand, and test a complete client-side Login/Logout session console.",
    description:
      "Includes both the original DAY11 credential reveal form and a simulated futuristic Security Gate login flow.",
    subTasks: [
      {
        id: "auth-console",
        label: "Auth Mission Console",
        subtitle: "Validation, password mask & session state",
        Component: Day11AuthConsole,
      },
      {
        id: "original-login",
        label: "Original Form Reveal",
        subtitle: "Exact DAY11 Show Data behavior",
        Component: Day11OriginalLogin,
      },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: "first-launch",
    title: "First Launch",
    desc: "Complete your very first React mission.",
    icon: "rocket",
    check: (completedIds) => completedIds.length >= 1,
  },
  {
    id: "props-pilot",
    title: "Props Pilot",
    desc: "Master Components & Props (DAY 1–3).",
    icon: "layers",
    check: (completedIds) =>
      ["day-1", "day-2", "day-3"].every((id) => completedIds.includes(id)),
  },
  {
    id: "router-navigator",
    title: "Router Navigator",
    desc: "Complete both React Router missions (DAY 4–5).",
    icon: "route",
    check: (completedIds) =>
      ["day-4", "day-5"].every((id) => completedIds.includes(id)),
  },
  {
    id: "hooks-commander",
    title: "Hook Commander",
    desc: "Complete useState & Array missions (DAY 6–7).",
    icon: "zap",
    check: (completedIds) =>
      ["day-6", "day-7"].every((id) => completedIds.includes(id)),
  },
  {
    id: "crud-architect",
    title: "CRUD Architect",
    desc: "Complete Forms, Grid & Task CRUD (DAY 8–10).",
    icon: "code",
    check: (completedIds) =>
      ["day-8", "day-9", "day-10"].every((id) => completedIds.includes(id)),
  },
  {
    id: "security-chief",
    title: "Security Chief",
    desc: "Conquer Login Authentication (DAY 11).",
    icon: "shield",
    check: (completedIds) => completedIds.includes("day-11"),
  },
  {
    id: "halfway-orbit",
    title: "Halfway Orbit",
    desc: "Complete at least 6 out of 11 missions.",
    icon: "planet",
    check: (completedIds) => completedIds.length >= 6,
  },
  {
    id: "devverse-legend",
    title: "DevVerse Legend",
    desc: "Complete all 11 React missions!",
    icon: "trophy",
    check: (completedIds) => completedIds.length === MISSIONS.length,
  },
];

export const getDeveloperRank = (xp) => {
  if (xp >= 1800) return { level: 5, name: "DevVerse Master", nextXp: 2050 };
  if (xp >= 1300) return { level: 4, name: "React Architect", nextXp: 1800 };
  if (xp >= 800) return { level: 3, name: "Orbital Commander", nextXp: 1300 };
  if (xp >= 350) return { level: 2, name: "Frontend Pilot", nextXp: 800 };
  return { level: 1, name: "Space Cadet", nextXp: 350 };
};
