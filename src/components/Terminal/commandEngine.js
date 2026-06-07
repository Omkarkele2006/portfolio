import { VFS } from "./vfs";
import { projects } from "../../data/projects";
/**
 * Traverses the VFS based on the current path array.
 * Skips the virtual drive prefix (C:\om-karkele\portfolio)
 */
export function resolvePath(pathArray) {
    let current = VFS;
    const relativePath = pathArray.slice(3);
    for (const segment of relativePath) {
        if (current[segment]) {
            current = current[segment];
        }
    }
    return current;
}

/**
 * Generates a visual tree structure of the current directory.
 */
function buildTree(obj, indent = "") {
    let tree = "";
    const keys = Object.keys(obj);

    keys.forEach((key, index) => {
        const isLast = index === keys.length - 1;
        const connector = isLast ? "└── " : "├── ";

        if (typeof obj[key] === "object") {
            tree += `${indent}${connector}${key}/\n`;
            const newIndent = indent + (isLast ? "    " : "│   ");
            tree += buildTree(obj[key], newIndent);
        } else {
            tree += `${indent}${connector}${key}\n`;
        }
    });
    return tree;
}

export function runCommand(input, path, setPath) {
    const parts = input.trim().split(/\s+/); // Handles multiple spaces
    let cmd = parts[0].toLowerCase();
    const aliases = {
        proj: "projects",
        pat: "patents",
        res: "research",
        ach: "achievements",
        clear: "cls"
    };

    cmd = aliases[cmd] || cmd;
    const arg = parts[1];
    let currentDir = resolvePath(path);

    switch (cmd) {
        case "whoami":
    return {
        output: `
USER PROFILE
------------

Name      : Om Karkele
Role      : Computer Engineering Student
Institute : VIT Pune

Focus Areas
-----------
• Full-Stack Development
• Artificial Intelligence
• Systems Engineering
• Research & Innovation

Highlights
----------
• 7 Patent Applications
• 2 Published Indian Patents
• 2+ Research Papers
• 8+ Engineering Projects

Mission
-------
Building software, intelligent systems,
and research-driven solutions.
`
    };
        case "help":
            return {
                output: `
OM OS TERMINAL

FILE SYSTEM
------------
ls              List files and directories
cd <dir>        Change directory
cat <file>      Read file content
tree            Display directory structure

PORTFOLIO
---------
whoami          View developer profile
resume          Open resume
proj            View featured projects
open <project>  Open project case study
pat             View patent portfolio
res             View research work
ach             View achievements
stack           View technology stack

SYSTEM
------
cls             Clear terminal screen
contact         Open mail client
exit            Return to Lite Mode
`
            };

        case "cls":
            return { action: "CLEAR" };
        case "resume":
    return {
        action: "OPEN_RESUME",
        output: `
Opening Resume...

Loading professional profile...
Preparing document...
`
    };
        case "ls":
            const items = Object.keys(currentDir).map(key => {
                return typeof currentDir[key] === "object" ? `[DIR]  ${key}` : `[FILE] ${key}`;
            });
            return { output: items.length > 0 ? items.join("\n") : "Directory is empty." };

        case "cd":
            if (!arg || arg === ".") return { output: "" };
            if (arg === "..") {
                if (path.length > 3) {
                    setPath(path.slice(0, -1));
                    return { output: "" };
                }
                return { output: "Access Denied: System root reached." };
            }
            if (currentDir[arg]) {
                if (typeof currentDir[arg] === "object") {
                    setPath([...path, arg]);
                    return { output: "" };
                }
                return { output: `bash: cd: ${arg}: Not a directory` };
            }
            return { output: `bash: cd: ${arg}: No such directory` };

        case "cat":
            if (!arg) return { output: "Usage: cat <filename>" };
            if (currentDir[arg]) {
                if (typeof currentDir[arg] === "string") {
                    // We return the text with a special 'TYPEWRITER' action flag 
                    // if you want to implement the slow-print effect later.
                    return { output: currentDir[arg], action: "TYPEWRITER" };
                }
                return { output: `cat: ${arg}: Is a directory` };
            }
            return { output: `cat: ${arg}: No such file` };

        case "tree":
            return { output: `.\n${buildTree(currentDir)}` };
        case "projects":
    const projectList = projects
        .map(
            (project, index) =>
                `[${index + 1}] ${project.title}\n    ${project.shortDescription}`
        )
        .join("\n\n");

    return {
        output: `
FEATURED PROJECTS
----------------

${projectList}
`
    };

        case "patents":
            return {
                output: `
PATENT PORTFOLIO
----------------

Applications : 7
Published    : 2

Domains
- Artificial Intelligence
- Education Technology
- Governance Systems
- Engineering Innovation
`
            };

        case "research":
            return {
                output: `
RESEARCH WORK
-------------

1. Fuzzy Logic Driven Adaptive Peer-to-Peer Learning System

2. AI-Powered Educational Systems

Focus Areas
- Artificial Intelligence
- Fuzzy Logic
- Education Technology
- Human-Centered Computing
`
            };
        case "achievements":
            return {
                output: `
ACHIEVEMENTS
------------

• 7 Patent Applications

• 2 Published Indian Patents

• 2+ Research Papers

• 10+ Engineering Projects

• AI Research & Innovation Initiatives
`
            };

        case "stack":
            return {
                output: `
TECHNOLOGY STACK
----------------

FRONTEND
- React
- Next.js
- TypeScript
- Tailwind CSS

BACKEND
- Node.js

DATABASE
- PostgreSQL
- MongoDB
- Supabase

AI
- Gemini
- Prompt Engineering

DEPLOYMENT
- Vercel
`
            };
        case "open":
            if (!arg) {
                return {
                    output: "Usage: open <project>"
                };
            }

            const validProjects = [
                "scisleuth",
                "anujna",
                "niyam-ai",
                "bughawk"
            ];

            if (validProjects.includes(arg.toLowerCase())) {
                return {
                    action: "OPEN_PROJECT",
                    projectId: arg.toLowerCase()
                };
            }

            return {
                output: `Project not found: ${arg}`
            };
        case "contact":
            setTimeout(() => {
                window.location.href = "https://mail.google.com/mail/?view=cm&fs=1&to=omavkarkele@gmail.com";
            }, 1200);

            return {
                output: `
Initializing SMTP protocol...
Resolving mail.omkarkele.dev...
Connection secured.
Redirecting to mail client...
`
            };

        case "exit":
            // This is a placeholder. In App.jsx, you would handle this to switch modes.
            return { action: "EXIT_TO_LITE" };

        default:
            return { output: `Command not found: ${cmd}. Type 'help' for options.` };
    }
}