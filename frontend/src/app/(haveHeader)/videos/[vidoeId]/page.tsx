import Navigation from "@/components/Navigation/Navigation";
import SimilarVideos from "@/components/SimilarVideos/SimilarVideos";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";

export default function page() {
    return (
        <div className='grid grid-cols-[200px_auto] gap-x-[10px]'>
            <Navigation />
            <div className='grid grid-cols-[auto_610px] gap-x-[20px]'>
                <VideoPlayer />
                <SimilarVideos />
            </div>
        </div>
    )
}