import { describe, it, expect } from 'vitest'
import calculateMonthsWorked from './calculateMonthsWorked'

describe('calculateMonthsWorked', () => {
  it('should calculate full months correctly', () => {
    const entry = new Date('2023-01-01')
    const exit = new Date('2023-03-01')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(2)
  })

  it('should apply +1 month when exit day >= 15', () => {
    const entry = new Date('2023-01-01')
    const exit = new Date('2023-03-20')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(3)
  })

  it('should subtract 1 month when entry day > 15', () => {
    const entry = new Date('2023-01-20')
    const exit = new Date('2023-03-10')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(1)
  })

  it('should apply both rules correctly (entry > 15 and exit >= 15)', () => {
    const entry = new Date('2023-01-20')
    const exit = new Date('2023-03-20')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(2)
  })

  it('should return 0 if exit date is before entry date', () => {
    const entry = new Date('2023-05-01')
    const exit = new Date('2023-03-01')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(0)
  })

  it('should return 0 when same month but less than 15 days worked', () => {
    const entry = new Date('2023-01-10')
    const exit = new Date('2023-01-14')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(0)
  })

  it('should count 1 month when same month and exit day >= 15', () => {
    const entry = new Date('2023-01-01')
    const exit = new Date('2023-01-20')

    const result = calculateMonthsWorked(entry, exit)

    expect(result).toBe(1)
  })
})