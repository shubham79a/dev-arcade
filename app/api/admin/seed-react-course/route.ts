import { seedCourseWithChapters } from "@/lib/seed";

const COURSE = {
    title: "React Beginner",
    desc: "Master React from the ground up — JSX, components, props, state, hooks, event handling, forms, and the Context API through hands-on interactive exercises.",
    bannerImage: "https://ik.imagekit.io/shubham79/react-banner.png",
    level: "Beginner",
    tags: "React,JavaScript,Frontend,Web Development",
    editorType: "react"
};

const CHAPTERS = [
    {
        id: 1,
        name: "Hello React & JSX",
        desc: "Your first React component — understand JSX syntax, embedding expressions, and how React renders to the DOM."
    },
    {
        id: 2,
        name: "Components & Props",
        desc: "Build reusable UI pieces with function components and pass data down with props."
    },
    {
        id: 3,
        name: "Styling in React",
        desc: "Style components with inline styles, CSS modules, className, and dynamic styling based on props."
    },
    {
        id: 4,
        name: "State with useState",
        desc: "Make components interactive with React's useState hook — counters, toggles, and input tracking."
    },
    {
        id: 5,
        name: "Event Handling",
        desc: "Respond to user actions — onClick, onChange, onSubmit, and passing event handlers between components."
    },
    {
        id: 6,
        name: "Conditional Rendering",
        desc: "Show and hide UI with ternary operators, && short-circuit, and conditional component rendering."
    },
    {
        id: 7,
        name: "Lists & Keys",
        desc: "Render dynamic lists with .map(), understand why keys matter, and build filterable lists."
    },
    {
        id: 8,
        name: "Forms & Controlled Components",
        desc: "Build forms the React way — controlled inputs, textareas, selects, and form submission."
    },
    {
        id: 9,
        name: "useEffect & Side Effects",
        desc: "Fetch data, set up timers, and manage side effects with the useEffect hook and cleanup functions."
    },
    {
        id: 10,
        name: "Component Composition",
        desc: "Build complex UIs from simple pieces — children prop, composition vs inheritance, and layout patterns."
    },
    {
        id: 11,
        name: "Context API",
        desc: "Share state across components without prop drilling using createContext, Provider, and useContext."
    },
    {
        id: 12,
        name: "Capstone: Mini App",
        desc: "Put it all together — build a complete mini application using everything you've learned."
    },
];

export async function GET() {
    return seedCourseWithChapters(COURSE, CHAPTERS, "React");
}
