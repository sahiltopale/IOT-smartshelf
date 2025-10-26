const THINGSPEAK_CONFIG = {
  channelId: '3094557',
  readApiKey: 'SV6HEFSFMRVB6OEB',
  baseUrl: 'https://api.thingspeak.com'
};

export const fetchThingSpeakData = async (options = {}) => {
  const { results = 100, start, end } = options;
  
  try {
    let url = `${THINGSPEAK_CONFIG.baseUrl}/channels/${THINGSPEAK_CONFIG.channelId}/feeds.json?api_key=${THINGSPEAK_CONFIG.readApiKey}&results=${results}`;
    
    if (start) url += `&start=${start}`;
    if (end) url += `&end=${end}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`ThingSpeak API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching ThingSpeak data:', error);
    throw error;
  }
};

export const parseThingSpeakEntry = (entry) => {
  return {
    id: entry.entry_id,
    timestamp: new Date(entry.created_at),
    productName: entry.field1 || 'Unknown',
    quantity: parseInt(entry.field2) || 0,
    isExpired: entry.field3 === '1',
    uid: entry.field4 || '',
    expiryDate: entry.field5 || '',
    weight: parseFloat(entry.field6) || 0
  };
};

export const getInventoryStats = (entries) => {
  const parsedEntries = entries.map(parseThingSpeakEntry);
  
  // Get latest status for each product
  const latestByProduct = {};
  parsedEntries.forEach(entry => {
    if (!latestByProduct[entry.productName] || 
        entry.timestamp > latestByProduct[entry.productName].timestamp) {
      latestByProduct[entry.productName] = entry;
    }
  });
  
  const products = Object.values(latestByProduct);
  
  return {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.quantity > 0).length,
    expiredProducts: products.filter(p => p.isExpired).length,
    lowStockProducts: products.filter(p => p.quantity > 0 && p.quantity < 3).length,
    products: products
  };
};

export const getChartData = (entries, timeRange = '7d') => {
  const parsedEntries = entries.map(parseThingSpeakEntry);
  const now = new Date();
  const startDate = new Date();
  
  switch (timeRange) {
    case '24h':
      startDate.setHours(now.getHours() - 24);
      break;
    case '7d':
      startDate.setDate(now.getDate() - 7);
      break;
    case '30d':
      startDate.setDate(now.getDate() - 30);
      break;
    default:
      startDate.setDate(now.getDate() - 7);
  }
  
  const filteredEntries = parsedEntries.filter(entry => entry.timestamp >= startDate);
  
  // Group by day for chart data
  const dailyData = {};
  filteredEntries.forEach(entry => {
    const day = entry.timestamp.toDateString();
    if (!dailyData[day]) {
      dailyData[day] = {
        date: day,
        scans: 0,
        products: new Set(),
        totalWeight: 0
      };
    }
    dailyData[day].scans++;
    dailyData[day].products.add(entry.productName);
    dailyData[day].totalWeight += entry.weight;
  });
  
  return Object.values(dailyData).map(day => ({
    ...day,
    uniqueProducts: day.products.size,
    products: undefined // Remove Set object for JSON serialization
  }));
};