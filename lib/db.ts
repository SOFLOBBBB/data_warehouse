// IndexedDB utilities for data persistence
const DB_NAME = "InditexAnalyticsDB"
const DB_VERSION = 1
const FINANCIALS_STORE = "financials"
const DIVIDENDS_STORE = "dividends"

export interface FinancialRecord {
  id?: number
  company_name: string
  ticker: string
  sector: string
  country: string
  market: string
  currency: string
  fiscal_period_end: string
  revenue: number
  net_income: number
  eps: number
  fiscal_year: number
  fiscal_quarter: string
}

export interface DividendRecord {
  id?: number
  company_name: string
  ticker: string
  sector: string
  country: string
  market: string
  currency: string
  ex_dividend_date: string
  pay_date: string
  dividend_amount: number
  fiscal_year: number
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result

      if (!db.objectStoreNames.contains(FINANCIALS_STORE)) {
        const financialsStore = db.createObjectStore(FINANCIALS_STORE, {
          keyPath: "id",
          autoIncrement: true,
        })
        financialsStore.createIndex("fiscal_year", "fiscal_year", { unique: false })
        financialsStore.createIndex("ticker", "ticker", { unique: false })
      }

      if (!db.objectStoreNames.contains(DIVIDENDS_STORE)) {
        const dividendsStore = db.createObjectStore(DIVIDENDS_STORE, {
          keyPath: "id",
          autoIncrement: true,
        })
        dividendsStore.createIndex("fiscal_year", "fiscal_year", { unique: false })
        dividendsStore.createIndex("ticker", "ticker", { unique: false })
      }
    }
  })
}

export async function saveFinancials(records: FinancialRecord[]): Promise<void> {
  const db = await openDB()
  const transaction = db.transaction([FINANCIALS_STORE], "readwrite")
  const store = transaction.objectStore(FINANCIALS_STORE)

  // Clear existing data
  await new Promise((resolve, reject) => {
    const clearRequest = store.clear()
    clearRequest.onsuccess = () => resolve(undefined)
    clearRequest.onerror = () => reject(clearRequest.error)
  })

  // Add new records
  for (const record of records) {
    await new Promise((resolve, reject) => {
      const addRequest = store.add(record)
      addRequest.onsuccess = () => resolve(undefined)
      addRequest.onerror = () => reject(addRequest.error)
    })
  }

  db.close()
}

export async function saveDividends(records: DividendRecord[]): Promise<void> {
  const db = await openDB()
  const transaction = db.transaction([DIVIDENDS_STORE], "readwrite")
  const store = transaction.objectStore(DIVIDENDS_STORE)

  // Clear existing data
  await new Promise((resolve, reject) => {
    const clearRequest = store.clear()
    clearRequest.onsuccess = () => resolve(undefined)
    clearRequest.onerror = () => reject(clearRequest.error)
  })

  // Add new records
  for (const record of records) {
    await new Promise((resolve, reject) => {
      const addRequest = store.add(record)
      addRequest.onsuccess = () => resolve(undefined)
      addRequest.onerror = () => reject(addRequest.error)
    })
  }

  db.close()
}

export async function getFinancials(): Promise<FinancialRecord[]> {
  const db = await openDB()
  const transaction = db.transaction([FINANCIALS_STORE], "readonly")
  const store = transaction.objectStore(FINANCIALS_STORE)

  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function getDividends(): Promise<DividendRecord[]> {
  const db = await openDB()
  const transaction = db.transaction([DIVIDENDS_STORE], "readonly")
  const store = transaction.objectStore(DIVIDENDS_STORE)

  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function hasData(): Promise<{ financials: boolean; dividends: boolean }> {
  try {
    const financials = await getFinancials()
    const dividends = await getDividends()
    return {
      financials: financials.length > 0,
      dividends: dividends.length > 0,
    }
  } catch {
    return { financials: false, dividends: false }
  }
}
