import { useEffect, useState } from "react"
import { Deal } from "../types/dealTypes"


export function useDeals(query: string) {
    const [deals, setDeals] = useState<Deal[] | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        const url = `https://www.cheapshark.com/api/1.0/deals?storeID=1&title=${encodeURIComponent(query)}`
        const controller = new AbortController()

        async function fetchGames(): Promise<void> {
            setLoading(true)
            try {
                const res = await fetch(url,
                    {
                        signal: controller.signal,
                        headers: {
                            'User-Agent': 'SteamDeals/1.0',
                        },
                    })
                if (!res.ok) {
                    console.error(
                        `Network response was not ok: ${res.status} ${res.statusText}`)
                    return
                }
                const data: Deal[] = await res.json()
                setDeals(Array.isArray(data) ? data : [])
            } catch (err) {
                console.error('Failed to fetch games:', err)
            }
            finally {
                setLoading(false)
            }
        }

        const timer = setTimeout(() => {
            fetchGames()
        }, 300)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }

    }, [query])

    return { deals, loading }
}