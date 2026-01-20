import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import api from '../services/api';

const HomeScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [stocks, setStocks] = useState([]);
    const [topStocks, setTopStocks] = useState([]); 
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchTopStocks = async () => {
            try {
                const response = await api.get('/stocks/top-stocks');
                setTopStocks(response.data.data || []);
            } catch (error) {
                console.error('Error fetching top stocks:', error);
            }
        };
        fetchTopStocks();
    }, []);

    const handleSearch = async () => {
        if (!searchQuery) return;
        setLoading(true);
        try {
            const response = await api.get(`/stocks/search?symbol=${searchQuery}`);
            setStocks(response.data.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Determine which list to show
    const displayList = searchQuery ? stocks : topStocks;
    const listHeader = searchQuery ? "Search Results" : "Top Market Movers";

    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.searchContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Search Stocks (e.g. AAPL)"
                        value={searchQuery}
                        onChangeText={(text) => {
                            setSearchQuery(text);
                            if (!text) setStocks([]); 
                        }}
                    />
                    <Button title="Search" onPress={handleSearch} />
                </View>

                <Text style={styles.sectionHeader}>{listHeader}</Text>

                {loading ? <ActivityIndicator size="large" style={{ marginTop: 20 }} /> : (
                    <FlatList
                        data={displayList}
                        keyExtractor={(item) => item.symbol}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('StockDetail', { symbol: item.symbol })}>
                                <Text style={styles.symbol}>{item.symbol}</Text>
                                <Text>{item.instrument_name}</Text>
                                <Text style={styles.subtitle}>{item.exchange} - {item.country}</Text>
                            </TouchableOpacity>
                        )}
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
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 15,
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        marginRight: 10,
        borderRadius: 5,
        backgroundColor: '#fafafa',
        fontSize: 16
    },
    item: {
        padding: 15,
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 8,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    symbol: { fontSize: 18, fontWeight: 'bold', color: '#333' },
    subtitle: { fontSize: 13, color: 'gray', marginTop: 2 },
    sectionHeader: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#333', paddingHorizontal: 5 }
});

export default HomeScreen;
