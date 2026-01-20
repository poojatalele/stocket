import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Button, ActivityIndicator, Dimensions, Platform, TouchableOpacity, Linking } from 'react-native';
import { LineChart, BarChart } from "react-native-gifted-charts";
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
                            <Button title="Add to Watchlist" onPress={addToWatchlist} />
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
                    <TouchableOpacity key={index} style={styles.newsItem} onPress={() => openLink(article.url)}>
                        <Text style={styles.newsTitle}>{article.title}</Text>
                        <View style={styles.newsFooter}>
                            <Text style={styles.newsSource}>{article.source.name}</Text>
                            <Text style={styles.newsDate}>{new Date(article.publishedAt).toLocaleDateString()}</Text>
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
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: 20
    },
    contentContainer: {
        width: '100%',
        maxWidth: 600,
        padding: 20
    },
    header: { alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#333' },
    price: { fontSize: 36, fontWeight: 'bold', marginVertical: 5, color: '#333' },
    change: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
    buttonContainer: { marginTop: 10 },

    chartControlContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#e0e0e0',
        borderRadius: 20,
        padding: 2,
    },
    toggleButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 18,
    },
    activeToggle: {
        backgroundColor: '#fff',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
    },
    toggleText: { fontSize: 14, color: '#666' },
    activeToggleText: { color: '#000', fontWeight: '600' },

    chartContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        // overflow: 'hidden' // Sometimes needed for charts
    },
    newsItem: { marginBottom: 15, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', paddingBottom: 15 },
    newsTitle: { fontSize: 16, fontWeight: '500', lineHeight: 22, color: '#333', marginBottom: 5 },
    newsFooter: { flexDirection: 'row', justifyContent: 'space-between' },
    newsSource: { fontSize: 13, color: 'gray' },
    newsDate: { fontSize: 13, color: 'gray' },
});

export default StockDetailScreen;
