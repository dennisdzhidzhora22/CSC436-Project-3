const cache = new Map();

export function cachedFetch(url) {
    if (!cache.has(url)) {
        async function getPromise() {
            try {
                const res = await fetch(url)
                if (!res.ok) throw new Error("HTTP " + res.status)
                return await res.json()
            } catch(err) {
                cache.delete(url)
                throw err
            }
        }

        cache.set(url, getPromise())
    }

    return cache.get(url);
}
