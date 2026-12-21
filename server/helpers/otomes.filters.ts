export default function sortFilterConstructor(value: unknown): Record<string, 1 | -1> {

    if (typeof value !== 'string') return { votecount: -1 };

    const [path, order] = value.split(' ');
    
    const direction = order === 'asc' ? 1 : order === 'desc' ? -1 : undefined;

    if (!path || direction === undefined) return { votecount: -1 };

    return { [path]: direction };
}