// hooks/useWishlist.ts
import { useEffect, useState } from 'react'
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
} from 'firebase/firestore'
import { firestore } from '../firebase/config'
import type { Deal } from '../types/dealTypes'

export type WishlistItem = Deal & {
    id: string
}

export function useWishlist() {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const q = query(collection(firestore, 'wishlist'), orderBy('createdAt', 'desc'))

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const items: WishlistItem[] = snapshot.docs.map((d) => ({
                    id: d.id,
                    ...(d.data() as Deal),
                }))
                setWishlist(items)
                setLoading(false)
            },
            (err) => {
                console.error('Failed to fetch wishlist:', err)
                setLoading(false)
            }
        )

        return () => unsubscribe()
    }, [])

    async function addToWishlist(deal: Deal): Promise<void> {
        try {
            await addDoc(collection(firestore, 'wishlist'), {
                dealID: deal.dealID,
                title: deal.title,
                salePrice: deal.salePrice,
                savings: deal.savings,
                thumb: deal.thumb,
                createdAt: serverTimestamp(),
            })
        } catch (err) {
            console.error('Failed to add to wishlist:', err)
        }
    }

    async function removeFromWishlist(id: string): Promise<void> {
        try {
            await deleteDoc(doc(firestore, 'wishlist', id))
        } catch (err) {
            console.error('Failed to remove from wishlist:', err)
        }
    }

    const wishlistDealIds = wishlist.map((item) => item.dealID)

    return { wishlist, wishlistDealIds, loading, addToWishlist, removeFromWishlist }
}