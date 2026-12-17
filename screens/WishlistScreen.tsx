import { StyleSheet, Text, View, FlatList } from 'react-native'
import Row from '../components/Row'
import { WishlistItem } from '../hooks/useWishlistScreen'

type Props = {
    wishlist: WishlistItem[]
    loading: boolean
    onRemove: (id: string) => void
}

export default function WishlistScreen({ wishlist, loading, onRemove }: Props) {
    if (loading) {
        return (
            <View style={styles.centered}>
                <Text>Loading wishlist...</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {wishlist.length > 0 ? (
                <FlatList
                    data={wishlist}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Row
                            item={item}
                            onAction={() => onRemove(item.id)}
                            actionLabel="Remove"
                            actionVariant="remove"
                        />
                    )}
                    contentContainerStyle={styles.list}
                />
            ) : (
                <View style={styles.centered}>
                    <Text>Your wishlist is empty.</Text>
                </View>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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