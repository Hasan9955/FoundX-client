import { ReactNode } from "react";



export default function layout({
    children,
    posts,
    profile
}: {
    children: ReactNode,
    posts: ReactNode
    profile: ReactNode
}) {
    return (
        <div className="">
            <h1>Parallel Route </h1>
            {children}
            {posts}
            {profile}
        </div>
    )
}

