import { ReactNode } from "react";



export default function layout({ children, posts }: { children: ReactNode, posts: ReactNode }) {
    return (
        <div className="">
            <h1>Parallel Route </h1>
            {children}
            {posts}
        </div>
    )
}

