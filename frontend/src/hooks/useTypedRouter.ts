import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

export type TypeRoutes =
    | '/'
    | '/shorts'
    | '/your-channel'
    | '/history'
    | '/playlists'
    | '/watch-later'
    | '/liked-videos'
    | '/your-videos'
    | '/downloads'
    | `/channels/@${string}`
    | `/videos/${string}`
    | `/videos?search=${string}`
    | '/signIn'
    | '/signUp'
    | '/personalDataPolicy'
    | '/obtainingAdvertising'
    | '/settings'

type TypedRouter = Omit<AppRouterInstance, 'push' | 'replace'> & {
    push: (path: TypeRoutes) => ReturnType<AppRouterInstance['push']>;
    replace: (path: TypeRoutes) => ReturnType<AppRouterInstance['replace']>;
};

export const useTypedRouter = (): TypedRouter => {
    const router = useRouter();

    return {
        ...router,
        push: (path: TypeRoutes) => router.push(path),
        replace: (path: TypeRoutes) => router.replace(path),
    };
};