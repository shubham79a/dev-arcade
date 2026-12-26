import { seedCourseWithChapters } from "@/lib/seed";

const COURSE = {
    title: "JavaScript Beginner",
    desc: "Learn JavaScript from scratch — variables, functions, DOM manipulation, arrays, objects, and modern ES6+ features through interactive browser-based exercises.",
    bannerImage: "https://th.bing.com/th/id/OIP.PexdlozZK0aGx048CaYCQwHaER?w=353&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    level: "Beginner",
    tags: "JavaScript,Web Development,Frontend",
    editorType: "static"
};

const CHAPTERS = [
    {
        id: 1,
        name: "Hello JavaScript",
        desc: "Your first steps — writing scripts, using console.log, and understanding how JS runs in the browser."
    },
    {
        id: 2,
        name: "Variables & Constants",
        desc: "Store and manage data with let, const, and understand the difference from var."
    },
    {
        id: 3,
        name: "Data Types & Type Coercion",
        desc: "Explore JavaScript's primitive types, typeof operator, and how JS converts between types."
    },
    {
        id: 4,
        name: "Operators & Expressions",
        desc: "Master arithmetic, comparison, logical, and assignment operators."
    },
    {
        id: 5,
        name: "Conditionals",
        desc: "Make decisions with if-else, switch statements, and the ternary operator."
    },
    {
        id: 6,
        name: "Loops",
        desc: "Repeat actions with for, while, do-while loops, and control flow with break and continue."
    },
    {
        id: 7,
        name: "Functions",
        desc: "Write reusable code with function declarations, expressions, arrow functions, and default parameters."
    },
    {
        id: 8,
        name: "Arrays",
        desc: "Work with ordered collections — creating, accessing, and modifying arrays with built-in methods."
    },
    {
        id: 9,
        name: "Objects",
        desc: "Create structured data with key-value pairs, access properties, and use object methods."
    },
    {
        id: 10,
        name: "DOM Manipulation",
        desc: "Select HTML elements, change content and styles, and respond to user events with JavaScript."
    },
    {
        id: 11,
        name: "Array Higher-Order Methods",
        desc: "Transform and filter data with map, filter, reduce, and forEach — the functional programming toolkit."
    },
    {
        id: 12,
        name: "Error Handling & Debugging",
        desc: "Handle runtime errors gracefully with try-catch, throw custom errors, and debug like a pro."
    },
];

export async function GET() {
    return seedCourseWithChapters(COURSE, CHAPTERS, "JavaScript");
}
