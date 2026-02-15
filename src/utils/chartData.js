// Convert backend plot data to chart-compatible format
// This generates sample candlestick data based on the current price
export const generateChartData = (currentPrice, daysBack = 30) => {
  if (!currentPrice || currentPrice <= 0) {
    console.error('Invalid current price:', currentPrice)
    return []
  }

  const data = []
  const now = new Date()
  
  let price = currentPrice * 0.95 // Start 5% lower
  
  for (let i = daysBack; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    // Generate realistic OHLC data
    const open = price
    const close = price + (Math.random() - 0.5) * price * 0.02
    const high = Math.max(open, close) + Math.random() * price * 0.01
    const low = Math.min(open, close) - Math.random() * price * 0.01
    
    data.push({
      time: Math.floor(date.getTime() / 1000),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
    })
    
    price = close
  }
  
  return data
}

// Format moving average data for line chart
export const generateMovingAverageData = (currentPrice, period = 100) => {
  if (!currentPrice || currentPrice <= 0) {
    console.error('Invalid current price:', currentPrice)
    return []
  }

  const data = []
  const now = new Date()
  
  let price = currentPrice * 0.95
  let sum = 0
  
  for (let i = period + 30; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    price += (Math.random() - 0.5) * price * 0.02
    sum += price
    
    if (i <= 30) {
      const ma = sum / period
      data.push({
        time: Math.floor(date.getTime() / 1000),
        value: parseFloat(ma.toFixed(2)),
      })
    }
  }
  
  return data
}

// Format prediction data
export const generatePredictionData = (currentPrice, daysAhead = 30) => {
  if (!currentPrice || currentPrice <= 0) {
    console.error('Invalid current price:', currentPrice)
    return []
  }

  const data = []
  const now = new Date()
  
  let price = currentPrice
  const trend = (Math.random() - 0.5) * 0.02 // Random trend
  
  for (let i = 0; i <= daysAhead; i++) {
    const date = new Date(now)
    date.setDate(date.getDate() + i)
    
    price += trend * price + (Math.random() - 0.5) * price * 0.01
    
    data.push({
      time: Math.floor(date.getTime() / 1000),
      value: parseFloat(price.toFixed(2)),
    })
  }
  
  return data
}
