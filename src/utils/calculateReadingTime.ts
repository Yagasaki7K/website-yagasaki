const calculateReadingTime = (text: string, wordsPerMinute = 200): number => {
    const trimmed = text.trim();
    if (!trimmed) return 0;

    const words = trimmed.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
};

export default calculateReadingTime;
