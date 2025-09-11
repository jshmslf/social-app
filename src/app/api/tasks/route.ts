interface Task {
    id: number;
    title: string;
    completed: boolean;
}

let tasks: Task[] = [
    { id: 1, title: "Learn Next.js", completed: false },
    { id: 2, title: "Build a project", completed: false },
];

export async function GET() {
    return Response.json(tasks);
}