import { describe, it, expect } from 'vitest'
import calculateUnemploymentInsurance from './calculateUnemploymentInsurance'
import { TerminationType } from '../../../enums/TerminationType'

describe('calculateUnemploymentInsurance', () => {
  it('should not grant benefit if not no_cause', () => {
    const result = calculateUnemploymentInsurance(TerminationType.Resignation, 24, 2000)

    expect(result.hasRight).toBe(false)
    expect(result.installments).toBe(0)
  })

  it('should not grant benefit if less than 12 months', () => {
    const result = calculateUnemploymentInsurance(TerminationType.NoCause, 10, 2000)

    expect(result.hasRight).toBe(false)
  })

  it('should grant 4 installments between 12 and 23 months', () => {
    const result = calculateUnemploymentInsurance(TerminationType.NoCause, 15, 2000)

    expect(result.hasRight).toBe(true)
    expect(result.installments).toBe(4)
  })

  it('should grant 5 installments for 24+ months', () => {
    const result = calculateUnemploymentInsurance(TerminationType.NoCause, 30, 2000)

    expect(result.installments).toBe(5)
  })
})