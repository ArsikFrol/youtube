import { HistoryVideo } from "@/types/video";

export function formatTimeAgo(date: Date): string {
    const dateObj = date instanceof Date ? date : date ? new Date(date) : null;

    if (!dateObj || isNaN(dateObj.getTime())) {
        return '';
    }

    const now = new Date();
    const diffMs = now.getTime() - dateObj.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    const diffMonth = Math.floor(diffDay / 30);
    const diffYear = Math.floor(diffDay / 365);

    if (diffYear > 0) {
        return `${diffYear} year${diffYear > 1 ? 's' : ''} ago`;
    } else if (diffMonth > 0) {
        return `${diffMonth} month${diffMonth > 1 ? 's' : ''} ago`;
    } else if (diffDay > 0) {
        return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    } else if (diffHour > 0) {
        return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    } else if (diffMin > 0) {
        return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    } else {
        return 'Just now';
    }
}

export function formatViews(views: number): string {
    if (views >= 1_000_000_000) {
        return (views / 1_000_000_000).toFixed(1) + 'B';
    } else if (views >= 1_000_000) {
        return (views / 1_000_000).toFixed(1) + 'M';
    } else if (views >= 1_000) {
        return (views / 1_000).toFixed(1) + 'K';
    } else {
        return views.toString();
    }
}

type HistoryGroup = {
    label: string
    videos: HistoryVideo[]
}

export function groupByDate(videos: HistoryVideo[]): HistoryGroup[] {
    const now = new Date()
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const yesterday = new Date(startOfToday)
    yesterday.setDate(yesterday.getDate() - 1)

    const weekAgo = new Date(startOfToday)
    weekAgo.setDate(weekAgo.getDate() - 7)

    const monthAgo = new Date(startOfToday)
    monthAgo.setMonth(monthAgo.getMonth() - 1)

    const yearStart = new Date(now.getFullYear(), 0, 1)

    const groups: Record<string, HistoryVideo[]> = {
        'Сегодня': [],
        'Вчера': [],
        'На этой неделе': [],
        'В этом месяце': [],
        'В этом году': [],
        'Давнее время': [],
    }

    for (const item of videos) {
        const date = new Date(item.addedAt)

        if (date >= startOfToday) groups['Сегодня'].push(item)
        else if (date >= yesterday) groups['Вчера'].push(item)
        else if (date >= weekAgo) groups['На этой неделе'].push(item)
        else if (date >= monthAgo) groups['В этом месяце'].push(item)
        else if (date >= yearStart) groups['В этом году'].push(item)
        else groups['Давнее время'].push(item)
    }

    return Object.entries(groups)
        .filter(([, list]) => list.length > 0)
        .map(([label, list]) => ({ label, videos: list }))
}