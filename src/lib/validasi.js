export const emailSah = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const hpSah = (v) => /^(\+62|62|0)8\d{7,11}$/.test(v.replace(/[\s-]/g, ''))
