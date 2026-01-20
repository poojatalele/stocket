import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import api from '../services/api';

const WatchlistScreen = ({ navigation }) => {
    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchWatchlist = async () => {
        setLoading(true);
        try {
            const response = await api.get('/stocks/watchlist');
            setWatchlist(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchWatchlist();
        }, [])
    );

    const handleRemove = async (symbol) => {
        try {
            await api.delete(`/stocks/watchlist/${symbol}`);
            setWatchlist(watchlist.filter(item => item.symbol !== symbol));
        } catch (error) {
            console.error('Error removing stock:', error);
            Alert.alert('Error', 'Failed to remove stock from watchlist');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <Text style={styles.header}>My Watchlist</Text>
                {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }} /> : (
                    <FlatList
                        data={watchlist}
                        keyExtractor={(item) => item._id || item.symbol}
                        renderItem={({ item }) => (
                            <View style={styles.itemContainer}>
                                <TouchableOpacity
                                    style={styles.item}
                                    onPress={() => navigation.navigate('StockDetail', { symbol: item.symbol })}
                                >
                                    <View>
                                        <Text style={styles.symbol}>{item.symbol}</Text>
                                        <Text style={styles.viewDetails}>View Details</Text>
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => handleRemove(item.symbol)} style={styles.deleteButton}>
                                    <Ionicons name="trash-outline" size={24} color="red" />
                                </TouchableOpacity>
                            </View>
                        )}
                        ListEmptyComponent={<Text style={styles.empty}>No stocks in watchlist</Text>}
                        style={{ width: '100%' }}
                    />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        alignItems: 'center',
        padding: 10
    },
    contentContainer: {
        width: '100%',
        maxWidth: 600,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
        paddingLeft: 5
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        paddingRight: 15,
    },
    item: {
        flex: 1,
        padding: 15,
    },
    deleteButton: {
        padding: 10,
    },
    symbol: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    viewDetails: { color: '#007AFF', fontWeight: '500' },
    empty: { textAlign: 'center', marginTop: 50, color: 'gray', fontSize: 16 },
});

export default WatchlistScreen;
