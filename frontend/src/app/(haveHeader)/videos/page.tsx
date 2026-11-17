import Navigation from "@/components/Navigation/Navigation"
import ListVideos from "@/components/UI/ListVideos/ListVideos"

export default function page() {
    return (
        <div className='grid grid-cols-[200px_auto] gap-x-[10px]'>
            <Navigation />
            <ListVideos />
        </div>
    )
}