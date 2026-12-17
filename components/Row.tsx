import { View, Text, Image, StyleSheet, Pressable } from 'react-native'
import type { Deal } from '../types/dealTypes'

type Props = {
    item: Deal
    onAction?: () => void
    actionLabel?: string
    actionVariant?: 'add' | 'remove'
    disabled?: boolean
}

export default function Row({ item, onAction, actionLabel, actionVariant = 'add', disabled = false }: Props) {
    const discount = Math.round(Number(item.savings))

    return (
        <View style={styles.card}>
            {item.thumb ? (
                <Image
                    source={{ uri: item.thumb }}
                    style={styles.thumb}
                    resizeMode="contain"
                />
            ) : null}

            <View style={styles.cardContent}>
                <Text style={styles.title} numberOfLines={1}>
                    {item.title}
                </Text>
                <Text style={styles.meta}>
                    ${item.salePrice} • Discount -{discount}%
                </Text>
            </View>

            {onAction && actionLabel ? (
                <Pressable
                    onPress={onAction}
                    disabled={disabled}
                    style={[
                        styles.button,
                        actionVariant === 'remove' ? styles.removeButton : styles.addButton,
                        disabled && styles.disabledButton,
                    ]}
                >
                    <Text style={styles.buttonText}>{actionLabel}</Text>
                </Pressable>
            ) : null}
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 6,
        padding: 8,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    thumb: {
        width: 110,
        height: 45,
        borderRadius: 4,
        marginRight: 12,
        backgroundColor: '#1b2838',
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
        marginRight: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
    },
    meta: {
        color: '#444',
        marginTop: 4,
    },
    button: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
    },
    addButton: {
        backgroundColor: '#1976d2',
    },
    removeButton: {
        backgroundColor: '#d32f2f',
    },
    disabledButton: {
        backgroundColor: '#aaa',
    },
    buttonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
})
