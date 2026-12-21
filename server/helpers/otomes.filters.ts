export function titleFilterConstructor(title: string): Record<string, unknown> {
    
    if (!title) return {};

    const regex = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return {
        $or: [
            {
                title: {
                    $regex: regex,
                    $options: 'i'
                }
            },
            {
                'alternative_titles.title': {
                    $regex: regex,
                    $options: 'i'
                }
            }
        ]
    };
}