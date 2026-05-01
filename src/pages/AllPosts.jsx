import { Container, PostCard } from "../components/index"
import appWriteService from "../appwrite/config";
import { useEffect, useState } from "react";

function AllPosts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        appWriteService.getPosts([]).then((result) => {
            if (result) {
                setPosts(result.rows ?? result.documents ?? []);
            }
        });
    }, []);

    return (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {posts.map((post) => (
                        <div key={post.$id} className="p-2 w-1/4">
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts