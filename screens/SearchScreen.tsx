import { useState } from 'react'
import { StyleSheet, Text, View, FlatList } from 'react-native'
import Search from '../components/Search'
import Row from '../components/Row'
import { useDeals } from '../hooks/useDeals'
import type { Deal } from '../types/dealTypes'


type Props = {
    onAddToWishlist: (deal: Deal) => void
    wishlistDealIds: string[]
}

export default function SearchScreen({ onAddToWishlist, wishlistDealIds }: Props) {
    const [query, setQuery] = useState<string>('')
    const { deals } = useDeals(query)

    return (
        <View style={styles.container}>
            <Search value={query} setValue={setQuery} />

            {deals && deals.length > 0 ? (
                <FlatList
                    data={deals}
                    keyExtractor={(d, index) =>
                        (d?.dealID ? String(d.dealID) : String(index))}
                    renderItem={({ item }) => {
                        const isSaved = wishlistDealIds.includes(item.dealID)
                        return (
                            <Row
                                item={item}
                                onAction={() => onAddToWishlist(item)}
                                actionLabel={isSaved ? 'Saved' : '+ Wishlist'}
                                disabled={isSaved}
                            />
                        )
                    }}
                    contentContainerStyle={styles.list}
                />
            ) : (
                <View style={styles.centered}>
                    <Text>No games found.</Text>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        paddingTop: 8,
    },
    list: {
        flexGrow: 1,
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    centered: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
    },
})