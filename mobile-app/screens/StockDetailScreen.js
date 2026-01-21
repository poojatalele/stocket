import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Dimensions, Platform, TouchableOpacity, Linking, Image } from 'react-native';
import { LineChart, BarChart } from "react-native-gifted-charts";
import { LinearGradient } from 'expo-linear-gradient';
import api from '../services/api';

const StockDetailScreen = ({ route }) => {
    const { symbol } = route.params;
    const [quote, setQuote] = useState(null);
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [chartType, setChartType] = useState('line'); // 'line' or 'bar'

    const screenWidth = Dimensions.get("window").width;
    const chartWidth = screenWidth - 40;

    // Mock data for graphs (Replace with real historical data)
    const lineData = [
        { value: 150 }, { value: 152 }, { value: 151 }, { value: 153 },
        { value: 155 }, { value: 154 }, { value: 156 }, { value: 158 },
        { value: 157 }, { value: 160 }
    ];

    const barData = [
        { value: 150, label: 'M' },
        { value: 152, label: 'T' },
        { value: 151, label: 'W' },
        { value: 153, label: 'T' },
        { value: 155, label: 'F' },
        { value: 154, label: 'S' },
        { value: 156, label: 'S' },
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const quoteRes = await api.get(`/stocks/${symbol}/quote`);
                const newsRes = await api.get(`/stocks/${symbol}/news`);
                setQuote(quoteRes.data);
                setNews(newsRes.data.articles || []);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [symbol]);

    const addToWatchlist = async () => {
        try {
            await api.post('/stocks/watchlist', { symbol });
            alert('Added to Watchlist');
        } catch (error) {
            alert(error.response?.data?.message || 'Error adding to watchlist');
        }
    };

    const openLink = (url) => {
        Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
    };

    if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.contentContainer}>
                {quote && (
                    <View style={styles.header}>
                        <Text style={styles.title}>{quote.name} ({quote.symbol})</Text>
                        <Text style={styles.price}>${quote.close}</Text>
                        <Text style={[styles.change, { color: Number(quote.change) >= 0 ? '#4CAF50' : '#F44336' }]}>
                            {quote.change} ({quote.percent_change}%)
                        </Text>
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.watchlistButton} onPress={addToWatchlist}>
                                <LinearGradient
                                    colors={['#667eea', '#764ba2']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.watchlistButtonGradient}
                                >
                                    <Text style={styles.watchlistButtonText}>+ Add to Watchlist</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                <View style={styles.chartControlContainer}>
                    <Text style={styles.sectionTitle}>Price Trend</Text>
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleButton, chartType === 'line' && styles.activeToggle]}
                            onPress={() => setChartType('line')}
                        >
                            <Text style={[styles.toggleText, chartType === 'line' && styles.activeToggleText]}>Line</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleButton, chartType === 'bar' && styles.activeToggle]}
                            onPress={() => setChartType('bar')}
                        >
                            <Text style={[styles.toggleText, chartType === 'bar' && styles.activeToggleText]}>Bar</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.chartContainer}>
                    {chartType === 'line' ? (
                        <LineChart
                            data={lineData}
                            width={chartWidth}
                            height={250}
                            color="#007AFF"
                            thickness={2}
                            curved
                            isAnimated
                            areaChart
                            startFillColor="rgba(0, 122, 255, 0.2)"
                            endFillColor="rgba(0, 122, 255, 0.01)"
                            startOpacity={0.9}
                            endOpacity={0.2}
                            initialSpacing={0}
                            noOfSections={4}
                            yAxisTextStyle={{ color: 'gray' }}
                            pointerConfig={{
                                pointerStripHeight: 160,
                                pointerStripColor: 'lightgray',
                                pointerStripWidth: 2,
                                pointerColor: 'lightgray',
                                radius: 6,
                                pointerLabelWidth: 100,
                                pointerLabelHeight: 90,
                                activatePointersOnLongPress: true,
                                autoAdjustPointerLabelPosition: false,
                                pointerLabelComponent: items => {
                                    return (
                                        <View style={{ height: 90, width: 100, justifyContent: 'center', marginTop: -30, marginLeft: -40 }}>
                                            <Text style={{ color: 'gray', fontSize: 14, marginBottom: 6, textAlign: 'center' }}>
                                                Price
                                            </Text>
                                            <View style={{ paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: 'white' }}>
                                                <Text style={{ fontWeight: 'bold', textAlign: 'center' }}>
                                                    {'$' + items[0].value}
                                                </Text>
                                            </View>
                                        </View>
                                    );
                                },
                            }}
                        />
                    ) : (
                        <BarChart
                            data={barData}
                            width={chartWidth}
                            height={250}
                            barWidth={22}
                            spacing={20}
                            frontColor="#007AFF"
                            isAnimated
                        />
                    )}
                </View>

                <Text style={styles.sectionTitle}>Latest News</Text>
                {news.map((article, index) => (
                    <TouchableOpacity key={index} style={styles.newsCard} onPress={() => openLink(article.url)}>
                        {article.urlToImage && (
                            <Image source={{ uri: article.urlToImage }} style={styles.newsImage} />
                        )}
                        <View style={styles.newsContent}>
                            <Text style={styles.newsTitle}>{article.title}</Text>
                            <View style={styles.newsFooter}>
                                <Text style={styles.newsSource}>{article.source.name}</Text>
                                <Text style={styles.newsDate}>{new Date(article.publishedAt).toLocaleDateString()}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#f8f9fa',
        alignItems: 'center',
        paddingBottom: 20
    },
    contentContainer: {
        width: '100%',
        maxWidth: 600,
        padding: 20
    },
    header: { alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#333' },
    price: { fontSize: 40, fontWeight: 'bold', marginVertical: 8, color: '#667eea' },
    change: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
    buttonContainer: { marginTop: 10, width: '100%' },
    watchlistButton: {
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: "#667eea",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5
    },
    watchlistButtonGradient: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        alignItems: 'center',
        borderRadius: 12
    },
    watchlistButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    chartControlContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 12 },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#e8e8e8',
        borderRadius: 20,
        padding: 3,
    },
    toggleButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 18,
    },
    activeToggle: {
        backgroundColor: '#667eea',
    },
    toggleText: { fontSize: 14, color: '#666', fontWeight: '500' },
    activeToggleText: { color: '#fff', fontWeight: 'bold' },

    chartContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3
    },
    newsCard: {
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3
    },
    newsImage: {
        width: '100%',
        height: 180,
        backgroundColor: '#e8e8e8'
    },
    newsContent: {
        padding: 16
    },
    newsTitle: { fontSize: 17, fontWeight: '600', lineHeight: 24, color: '#333', marginBottom: 8 },
    newsFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    newsSource: { fontSize: 13, color: '#667eea', fontWeight: '600' },
    newsDate: { fontSize: 13, color: '#999' },
});

export default StockDetailScreen;
