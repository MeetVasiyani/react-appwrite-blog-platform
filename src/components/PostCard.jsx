import appWriteService from "../appwrite/config"
import { Link } from "react-router-dom"

function PostCard({$id, title, featuredImage}) {
    
    const imagePreview = featuredImage ? appWriteService.getFilePreview(featuredImage) : null;
    
    return (
        <Link to={`/post/${$id}`}>
            <div className='w-full bg-gray-100 rounded-xl p-4'>
                <div className="w-full justify-center mb-4">
                    {imagePreview && (
                        <img
                            className="rounded-xl"
                            src={imagePreview} alt={title} />
                    )}
                </div>
                <h2
                    className="text-xl font-bold"
                >{title}</h2>
            </div>
        </Link>
    )
}

export default PostCard