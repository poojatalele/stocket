import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import api from '../services/api';

const HomeScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [stocks, setStocks] = useState([]);

    // Hardcoded list of top stocks
    const topStocksList = [
        { symbol: 'AAPL', instrument_name: 'Apple Inc', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'MSFT', instrument_name: 'Microsoft Corporation', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'GOOGL', instrument_name: 'Alphabet Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'AMZN', instrument_name: 'Amazon.com Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'TSLA', instrument_name: 'Tesla Inc', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'NVDA', instrument_name: 'NVIDIA Corporation', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'META', instrument_name: 'Meta Platforms Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'BRK.B', instrument_name: 'Berkshire Hathaway Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'TSM', instrument_name: 'Taiwan Semiconductor Manufacturing', exchange: 'NYSE', country: 'Taiwan' },
        { symbol: 'V', instrument_name: 'Visa Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'JNJ', instrument_name: 'Johnson & Johnson', exchange: 'NYSE', country: 'United States' },
        { symbol: 'WMT', instrument_name: 'Walmart Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'JPM', instrument_name: 'JPMorgan Chase & Co.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'MA', instrument_name: 'Mastercard Incorporated', exchange: 'NYSE', country: 'United States' },
        { symbol: 'PG', instrument_name: 'Procter & Gamble Co.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'UNH', instrument_name: 'UnitedHealth Group Incorporated', exchange: 'NYSE', country: 'United States' },
        { symbol: 'HD', instrument_name: 'Home Depot Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'BAC', instrument_name: 'Bank of America Corp', exchange: 'NYSE', country: 'United States' },
        { symbol: 'XOM', instrument_name: 'Exxon Mobil Corporation', exchange: 'NYSE', country: 'United States' },
        { symbol: 'KO', instrument_name: 'Coca-Cola Company', exchange: 'NYSE', country: 'United States' },
    ];

    const [topStocks, setTopStocks] = useState(topStocksList);
    const [loading, setLoading] = useState(false);

    /*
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
    */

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
                        placeholderTextColor="#999"
                        value={searchQuery}
                        onChangeText={(text) => {
                            setSearchQuery(text);
                            if (!text) setStocks([]);
                        }}
                    />
                    <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
                        <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.searchButtonGradient}
                        >
                            <Text style={styles.searchButtonText}>Search</Text>
                        </LinearGradient>
                    </TouchableOpacity>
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
        backgroundColor: '#f8f9fa',
        alignItems: 'center',
        padding: 12
    },
    contentContainer: {
        width: '100%',
        maxWidth: 600,
    },
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 16,
        elevation: 4,
        shadowColor: "#667eea",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },
    input: {
        flex: 1,
        borderWidth: 2,
        borderColor: '#e8e8e8',
        padding: 12,
        marginRight: 10,
        borderRadius: 12,
        backgroundColor: '#f9f9f9',
        fontSize: 16,
        color: '#333'
    },
    searchButton: {
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: "#667eea",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3
    },
    searchButtonGradient: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },
    searchButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    item: {
        padding: 18,
        backgroundColor: '#fff',
        marginBottom: 12,
        borderRadius: 16,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#667eea'
    },
    symbol: { fontSize: 20, fontWeight: 'bold', color: '#667eea' },
    subtitle: { fontSize: 13, color: '#666', marginTop: 4 },
    sectionHeader: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#333', paddingHorizontal: 5 }
});

export default HomeScreen;
